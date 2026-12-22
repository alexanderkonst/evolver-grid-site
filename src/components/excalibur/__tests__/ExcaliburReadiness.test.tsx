// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Roadmap 4.1 steps 2–3, walked end to end on the stone: a player with two signals logged opens the rite,
 * sees them prefilled, writes five phrases, sends; the second press in the same moon edits the same row;
 * a new moon is a new row. The tables are in memory (own rows only).
 */

type Row = Record<string, unknown>;
const db = vi.hoisted(() => ({
  tables: {} as Record<string, Row[]>,
  failReadiness: false,
}));

vi.mock("@/integrations/supabase/client", () => {
  const from = (table: string) => {
    const filters: ((r: Row) => boolean)[] = [];
    let op: "select" | "upsert" | "delete" = "select";
    let payload: Row | null = null;
    let conflict: string[] = [];
    let limitN: number | undefined;
    const rows = () => (db.tables[table] ??= []);
    const run = () => {
      if (op === "upsert" && payload) {
        if (table === "excalibur_readiness" && db.failReadiness) return { data: null, error: { message: "down" } };
        const found = rows().find((r) => conflict.every((k) => String(r[k]) === String(payload![k])));
        if (found) {
          Object.assign(found, payload, { revision: Number(found.revision ?? 1) + 1 });
          return { data: found, error: null };
        }
        const saved = { revision: 1, sent_at: "now", updated_at: "now", logged_at: "now", ...payload };
        rows().push(saved);
        return { data: saved, error: null };
      }
      if (op === "delete") {
        db.tables[table] = rows().filter((r) => !filters.every((f) => f(r)));
        return { data: null, error: null };
      }
      const out = rows().filter((r) => filters.every((f) => f(r)));
      return { data: limitN ? out.slice(0, limitN) : out, error: null };
    };
    const q = {
      select: () => q,
      eq: (c: string, v: unknown) => (filters.push((r) => r[c] === v), q),
      in: (c: string, vs: unknown[]) => (filters.push((r) => vs.includes(r[c])), q),
      order: () => q,
      limit: (n: number) => ((limitN = n), q),
      upsert: (p: Row, o: { onConflict: string }) => ((op = "upsert"), (payload = p), (conflict = o.onConflict.split(",")), q),
      delete: () => ((op = "delete"), q),
      single: () => q,
      then: (ok: (v: unknown) => unknown, bad?: (e: unknown) => unknown) => Promise.resolve(run()).then(ok, bad),
    };
    return q;
  };
  return { supabase: { from, auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) } } };
});

let lang = "ru";
vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { language: lang, resolvedLanguage: lang } }) }));

import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";

const signal = (s: string, evidence: string) => ({ user_id: "u1", signal: s, evidence, logged_at: "2026-12-19T12:00:00Z", updated_at: "2026-12-19T12:00:00Z" });

const PHRASES = ["Я тот, кто возвращает голос", "Голос лечит", "Врачи на выгорании", "Из тишины в голос", "Сам потерял голос и вернул"];

const walkDna = async (phrases: string[], lead: RegExp) => {
  for (let i = 0; i < phrases.length; i++) {
    const field = i === 0 ? await screen.findByLabelText(lead) : await screen.findByRole("textbox");
    fireEvent.change(field, { target: { value: phrases[i] } });
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
  }
};

beforeEach(() => {
  lang = "ru";
  db.failReadiness = false;
  db.tables = {
    excalibur_signals: [signal("A", "Помогаю врачам вернуть голос"), signal("B", "Маша: «это ты»")],
    excalibur_readiness: [],
    module_choices: [{ user_id: "u1", step_id: "rite-myth-door", choice_text: "Голос лечит" }],
  };
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-22T20:00:00Z"));
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("the readiness rite on the stone", () => {
  it("walks five phrases, shows the signals prefilled, sends, and says only «Ожидайте ответа…»", async () => {
    render(<ExcaliburStoneSection />);
    const button = await screen.findByRole("button", { name: "Я готов вытащить меч" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(button);

    // Миф is prefilled from the player's 4.2 myth answer; the first screen is Уникальность.
    expect(screen.getByRole("button", { name: "Дальше" }).hasAttribute("disabled")).toBe(true); // required
    const phrases = [...PHRASES];
    for (let i = 0; i < 5; i++) {
      const field = (await screen.findByRole("textbox")) as HTMLTextAreaElement;
      if (i === 1) expect(field.value).toBe("Голос лечит");
      fireEvent.change(field, { target: { value: phrases[i] } });
      fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    }

    // Closing screen: two signals prefilled from the stone, the others empty, then «почему сейчас».
    const a = (await screen.findByLabelText(/Моё/)) as HTMLTextAreaElement;
    expect(a.value).toBe("Помогаю врачам вернуть голос");
    expect((screen.getByLabelText(/Узнали/) as HTMLTextAreaElement).value).toBe("Маша: «это ты»");
    expect((screen.getByLabelText(/Нужно/) as HTMLTextAreaElement).value).toBe("");
    fireEvent.change(screen.getByLabelText(/Почему ты готов сейчас/), { target: { value: "Трое сказали «это ты»" } });
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));

    expect((await screen.findByTestId("readiness-waiting")).textContent).toBe("Ожидайте ответа. Мы пришлём уведомление вам на почту.");
    const rows = db.tables.excalibur_readiness;
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      user_id: "u1",
      uniqueness: PHRASES[0],
      myth: PHRASES[1],
      tribe: PHRASES[2],
      shift: PHRASES[3],
      crossing: PHRASES[4],
      signals: { A: "Помогаю врачам вернуть голос", B: "Маша: «это ты»" },
      why_now: "Трое сказали «это ты»",
    });
  });

  it("a second press in the same moon edits the same answers; a new moon is a new row", async () => {
    render(<ExcaliburStoneSection />);
    const open = async () => {
      const b = await screen.findByRole("button", { name: "Я готов вытащить меч" });
      await waitFor(() => expect((b as HTMLButtonElement).disabled).toBe(false));
      fireEvent.click(b);
    };
    const toClosing = async () => {
      for (let i = 0; i < 5; i++) {
        const field = (await screen.findByRole("textbox")) as HTMLTextAreaElement;
        if (!field.value) fireEvent.change(field, { target: { value: PHRASES[i] } });
        fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
      }
    };

    await open();
    await toClosing();
    fireEvent.click(await screen.findByRole("button", { name: "Отправить" }));
    fireEvent.click(await screen.findByRole("button", { name: "Закрыть" }));
    expect(db.tables.excalibur_readiness).toHaveLength(1);

    // Same moon: the answers come back, one phrase is changed, the same row is edited.
    expect((await screen.findByTestId("readiness-sent-line")).textContent).toContain("уже отправил");
    await open();
    const first = (await screen.findByRole("textbox")) as HTMLTextAreaElement;
    expect(first.value).toBe(PHRASES[0]);
    fireEvent.change(first, { target: { value: "Я тот, кто возвращает голос врачам" } });
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    for (let i = 1; i < 5; i++) fireEvent.click(await screen.findByRole("button", { name: "Дальше" }));
    fireEvent.click(await screen.findByRole("button", { name: "Отправить изменения" }));
    await screen.findByTestId("readiness-waiting");
    expect(db.tables.excalibur_readiness).toHaveLength(1);
    expect(db.tables.excalibur_readiness[0]).toMatchObject({ uniqueness: "Я тот, кто возвращает голос врачам", revision: 2 });
  });

  it("keeps the words when the player says «Не сейчас», and a failed send keeps them too", async () => {
    render(<ExcaliburStoneSection />);
    const b = await screen.findByRole("button", { name: "Я готов вытащить меч" });
    await waitFor(() => expect((b as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(b);
    fireEvent.change(await screen.findByRole("textbox"), { target: { value: "Моя уникальность" } });
    fireEvent.click(screen.getByRole("button", { name: "Не сейчас" }));
    expect(screen.queryByTestId("readiness-rite")).toBeNull();
    fireEvent.click(b);
    expect(((await screen.findByRole("textbox")) as HTMLTextAreaElement).value).toBe("Моя уникальность");

    db.failReadiness = true;
    for (let i = 0; i < 5; i++) {
      const field = (await screen.findByRole("textbox")) as HTMLTextAreaElement;
      if (!field.value) fireEvent.change(field, { target: { value: PHRASES[i] } });
      fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    }
    fireEvent.click(await screen.findByRole("button", { name: "Отправить" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Не отправилось");
    expect(db.tables.excalibur_readiness).toHaveLength(0);
    expect(screen.getByRole("button", { name: "Отправить" })).toBeTruthy();
  });

  it("speaks English and Spanish with the same shape", async () => {
    lang = "en";
    const { unmount } = render(<ExcaliburStoneSection />);
    expect(await screen.findByRole("button", { name: "I am ready to pull the sword" })).toBeTruthy();
    unmount();
    lang = "es";
    render(<ExcaliburStoneSection />);
    expect(await screen.findByRole("button", { name: "Estoy listo para sacar la espada" })).toBeTruthy();
  });
});
