// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DailyPracticeCard } from "../components/DailyPracticeCard";

const locale = vi.hoisted(() => ({ value: "en" }));
vi.mock("react-i18next", () => ({ useTranslation: () => ({
  i18n: { resolvedLanguage: locale.value },
  t: (_key: string, options: { defaultValue?: string }) => options?.defaultValue || _key,
}) }));
vi.mock("@/pages/Library", () => ({ VideoModal: ({ item, onClose }: { item: { title: string; youtubeId: string }; onClose: () => void }) => (
  <div><button onClick={onClose}>Close</button><iframe title={item.title} src={`https://www.youtube.com/embed/${item.youtubeId}`} /></div>
) }));

beforeEach(() => {
  locale.value = "en";
  localStorage.clear();
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 23, 9));
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe("daily practice card interaction", () => {
  it("opens the selected video and returns without losing ready state", () => {
    render(<DailyPracticeCard nowMs={Date.now()} />);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog.querySelector("iframe")?.src).toContain("https://www.youtube.com/embed/");
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
  });

  it("marks done without playing, restores the note, and does not rewrite doneAt", () => {
    const first = render(<DailyPracticeCard nowMs={Date.now()} userId="player" />);
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.getByRole("status").textContent).toContain("Done ·");
    const key = "eq_daily_practice_v1:player";
    const doneAt = JSON.parse(localStorage.getItem(key)!)["2026-12-23"].doneAt;
    fireEvent.change(screen.getByLabelText("What did you notice?"), { target: { value: "Breathing felt easier" } });
    first.unmount();
    render(<DailyPracticeCard nowMs={Date.now()} userId="player" />);
    expect((screen.getByLabelText("What did you notice?") as HTMLInputElement).value).toBe("Breathing felt easier");
    expect(JSON.parse(localStorage.getItem(key)!)["2026-12-23"].doneAt).toBe(doneAt);
    expect(screen.queryByRole("button", { name: "Done" })).toBeNull();
  });

  it("resets to ready at midnight without waiting for a lunar phase change", () => {
    vi.setSystemTime(new Date(2026, 11, 23, 23, 59, 59));
    render(<DailyPracticeCard nowMs={Date.now()} />);
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    act(() => { vi.advanceTimersByTime(1001); });
    expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
    expect(screen.queryByRole("status")).toBeNull();
    expect(Object.keys(JSON.parse(localStorage.getItem("eq_daily_practice_v1:guest")!))).toEqual(["2026-12-23"]);
  });

  it("keeps guest and account completions separate", () => {
    const view = render(<DailyPracticeCard nowMs={Date.now()} />);
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    view.rerender(<DailyPracticeCard nowMs={Date.now()} userId="other" />);
    expect(screen.getByRole("button", { name: "Done" })).toBeTruthy();
    expect(localStorage.getItem("eq_daily_practice_v1:other")).toBeNull();
  });

  it.each([["ru", "Начать", "Сделал", "Что заметил?"], ["es", "Empezar", "Hecho", "¿Qué notaste?"]])("supports %s ready and completed interactions", (language, start, done, note) => {
    locale.value = language;
    render(<DailyPracticeCard nowMs={Date.now()} />);
    expect(screen.getByRole("button", { name: start })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: done }));
    expect(screen.getByRole("status").textContent).toContain(`${done} ·`);
    expect(screen.getByLabelText(note)).toBeTruthy();
  });
});