// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ru from "@/locales/ru/common.json";

const backend = vi.hoisted(async () => {
  const { mockExcaliburSupabase } = await import("../../excalibur/__tests__/mockExcaliburSupabase");
  return mockExcaliburSupabase();
});
vi.mock("@/integrations/supabase/client", async () => ({ supabase: (await backend).client }));
vi.mock("react-i18next", () => ({ useTranslation: () => ({
  i18n: { language: "ru", resolvedLanguage: "ru" },
  t: (key: string, options?: { defaultValue?: string }) => {
    let value: unknown = ru;
    for (const part of key.split(".")) value = (value as Record<string, unknown> | undefined)?.[part];
    return typeof value === "string" ? value : options?.defaultValue ?? key;
  },
}) }));

import { ExcaliburHallDoor, ExcaliburHallPin } from "../ExcaliburHall";
import { useExcaliburHall } from "@/hooks/useExcaliburHall";
import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";
import { EXCALIBUR_BOOKING_HREF } from "@/data/excaliburBooking";

/** Village's real pin, door and data hook, without unrelated map art and page services. */
const HallOnMap = () => {
  const hall = useExcaliburHall(true);
  const [open, setOpen] = useState(false);
  return <MemoryRouter>
    <ul aria-label="Village map"><ExcaliburHallPin hall={hall} mobile={false} onOpen={() => setOpen(true)} /></ul>
    <ExcaliburHallDoor hall={hall} open={open} onOpenChange={setOpen} />
  </MemoryRouter>;
};

beforeEach(async () => { (await backend).reset(); });
afterEach(cleanup);

const enterHall = async (state: "closed" | "open") => {
  await waitFor(() => expect(screen.getByTestId("hall-pin").getAttribute("data-place-state")).toBe(state));
  fireEvent.click(screen.getByRole("button", { name: /Круг Экскалибура/ }));
  return within(screen.getByRole("dialog"));
};

describe("roadmap 4.5 hall reads the player's persisted signals", () => {
  it.each([{ keys: [] as string[] }, { keys: ["A", "C"] }])("starts closed with own marks $keys and opens onto booking after the player logs D", async ({ keys }) => {
    const db = await backend;
    db.state.tables.excalibur_signals = [
      ...keys.map((key) => db.signal(key, `Own signal ${key}`)),
      // Someone else's completed signals must neither open this door nor mark the player's signs.
      ...["A", "B", "C", "D"].map((key) => db.signal(key, "Other player's evidence", "other-player")),
    ];
    const map = render(<HallOnMap />);
    const closed = await enterHall("closed");
    expect(closed.getByText("Открывается, когда меч вынут", { exact: true })).toBeTruthy();
    const marks = within(closed.getByRole("list", { name: "Твои четыре сигнала" })).getAllByRole("listitem");
    expect(marks).toHaveLength(4);
    for (const [index, [key, name]] of [["A", "Моё"], ["B", "Узнали"], ["C", "Нужно"], ["D", "Обмен"]].entries()) {
      expect(within(marks[index]).getByText(name, { exact: true })).toBeTruthy();
      expect(within(marks[index]).getByText(keys.includes(key) ? "Отмечен" : "Пока нет", { exact: true })).toBeTruthy();
      expect(marks[index].getAttribute("data-logged")).toBe(String(keys.includes(key)));
    }
    expect(closed.queryByRole("link", { name: "Записаться на сессию" })).toBeNull();
    expect(closed.getByRole("link", { name: "Отметить на странице Экскалибура" }).getAttribute("href")).toBe("/zone-of-genius/excalibur");
    map.unmount();

    // Log D through the existing signal-entry UI and real save hook, not by changing the hall prop.
    const stone = render(<ExcaliburStoneSection />);
    await screen.findByRole("button", { name: "Я готов вытащить меч" });
    const exchange = screen.getAllByRole("listitem").find((row) => within(row).queryByRole("heading", { name: "Обмен" }));
    expect(exchange).toBeTruthy();
    const mark = within(exchange!).getByRole("button", { name: "Отметить" });
    await waitFor(() => expect((mark as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(mark);
    fireEvent.change(within(exchange!).getByLabelText("Какой обмен уже случился."), { target: { value: "Мы обменялись часом работы" } });
    fireEvent.click(within(exchange!).getByRole("button", { name: "Сохранить" }));
    expect(await within(exchange!).findByText("Мы обменялись часом работы", { exact: true })).toBeTruthy();
    expect(db.state.writes).toEqual([{
      table: "excalibur_signals", row: { user_id: "test-player", signal: "D", evidence: "Мы обменялись часом работы" }, onConflict: "user_id,signal",
    }]);
    stone.unmount();
    // Only calls made by the returning hall are checked below; the stone also reads DNA status.
    db.client.functions.invoke.mockClear();

    // Returning to the Village rereads the saved record, just as the real page does on mount.
    render(<HallOnMap />);
    const opened = await enterHall("open");
    expect(opened.getByText("Дверь открыта. Запишись на сессию с Сашей.", { exact: true })).toBeTruthy();
    expect(opened.queryByText("Открывается, когда меч вынут", { exact: true })).toBeNull();
    const after = within(opened.getByRole("list", { name: "Твои четыре сигнала" })).getAllByRole("listitem");
    expect(after.map((row) => row.getAttribute("data-logged"))).toEqual([String(keys.includes("A")), String(keys.includes("B")), String(keys.includes("C")), "true"]);
    const booking = opened.getByRole("link", { name: "Записаться на сессию" });
    expect(booking.getAttribute("href")).toBe(EXCALIBUR_BOOKING_HREF);
    expect(booking.getAttribute("target")).toBe("_blank");
    expect(booking.getAttribute("rel")).toContain("noopener");
    expect(db.state.tables.excalibur_readiness).toHaveLength(0);
    expect(db.client.functions.invoke).not.toHaveBeenCalled();
  });
});