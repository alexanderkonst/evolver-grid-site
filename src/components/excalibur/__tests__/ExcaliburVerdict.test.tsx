// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Roadmap 4.1 items 4 and 5b (issue #869), the player's side: on send Sasha's notice is asked for once (the
 * server decides first / «обновил ответы»), and Sasha's verdict shows on the stone. «Да»: the sword is out and
 * the Built | PMF door opens. «Пока нет»: his line, the signal highlighted, no button until the next moon.
 */

type Row = Record<string, unknown>;

const db = vi.hoisted(() => ({
  tables: { excalibur_signals: [], user_business_artifacts: [], excalibur_readiness: [] } as Record<string, Row[]>,
  lang: "ru",
  invoked: [] as { name: string; body: unknown }[],
  invokeFails: false,
  now: "2026-12-22T10:00:00.000Z",
}));

vi.mock("@/integrations/supabase/client", () => {
  const from = (table: string) => {
    const filters: ((r: Row) => boolean)[] = [];
    let up: { row: Row; conflict: string[] } | null = null;
    const run = (): { data: unknown; error: unknown } => {
      const rows = db.tables[table];
      if (up) {
        const { row, conflict } = up;
        const found = rows.find((r) => conflict.every((c) => r[c] === row[c]));
        if (found) {
          Object.assign(found, row, { edit_count: (found.edit_count as number) + 1, updated_at: db.now });
          return { data: found, error: null };
        }
        const made = { ...row, edit_count: 0, created_at: db.now, updated_at: db.now, notified_edit_count: null, verdict: null };
        rows.push(made);
        return { data: made, error: null };
      }
      return { data: rows.filter((r) => filters.every((f) => f(r))), error: null };
    };
    const b: Record<string, unknown> = {};
    b.select = () => b;
    b.order = () => b;
    b.eq = (c: string, v: unknown) => {
      filters.push((r) => r[c] === v);
      return b;
    };
    b.upsert = (row: Row, opts: { onConflict: string }) => {
      up = { row, conflict: opts.onConflict.split(",") };
      return b;
    };
    const one = () => {
      const res = run();
      const data = Array.isArray(res.data) ? ((res.data as Row[])[0] ?? null) : res.data;
      return Promise.resolve({ data, error: null });
    };
    b.maybeSingle = one;
    b.single = one;
    b.then = (resolve: (v: unknown) => void, reject: (e: unknown) => void) => Promise.resolve(run()).then(resolve, reject);
    return b;
  };
  const functions = {
    invoke: async (name: string, opts: { body: unknown }) => {
      db.invoked.push({ name, body: opts.body });
      return db.invokeFails ? { data: null, error: { message: "down" } } : { data: { sent: "first" }, error: null };
    },
  };
  return { supabase: { from, functions, auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) } } };
});
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ i18n: { language: db.lang, resolvedLanguage: db.lang } }),
}));

import { MemoryRouter } from "react-router-dom";
import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";
import { cycleStartIso } from "@/lib/excaliburReadiness";

const ISO = "2026-12-20T00:00:00Z";
const FIVE = ["Я слышу, что человек не может сказать", "Голос не про громкость", "Врачи, потерявшие голос", "Был немой, стал слышен", "Я сам молчал десять лет"];

const answer = (text: string) => {
  fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
};

/** An earlier moon: a different cycle_start than the one the test runs in. */
const EARLIER = "2026-11-20T00:00:00.000Z";

const sent = (extra: Row = {}, cycle = cycleStartIso(Date.now())): Row => ({
  user_id: "u1",
  cycle_start: cycle,
  uniqueness: FIVE[0],
  myth: FIVE[1],
  tribe: FIVE[2],
  shift: FIVE[3],
  crossing: FIVE[4],
  signal_a: "",
  signal_b: "",
  signal_c: "",
  signal_d: "",
  why_now: "",
  edit_count: 0,
  created_at: ISO,
  updated_at: ISO,
  notified_edit_count: 0,
  verdict: null,
  verdict_line: "",
  verdict_signal: null,
  verdict_at: null,
  ...extra,
});

beforeEach(() => {
  db.tables = {
    excalibur_signals: [
      { user_id: "u1", signal: "A", evidence: "Помогаю врачам вернуть голос", logged_at: ISO, updated_at: ISO },
      { user_id: "u1", signal: "C", evidence: "Антон спросил цену", logged_at: ISO, updated_at: ISO },
    ],
    user_business_artifacts: [],
    excalibur_readiness: [],
  };
  db.lang = "ru";
  db.invoked = [];
  db.invokeFails = false;
});
afterEach(cleanup);

const stone = async () => {
  render(<MemoryRouter><ExcaliburStoneSection /></MemoryRouter>);
  await screen.findByTestId("excalibur-readiness");
  await waitFor(() => expect(screen.queryByText("Открываю…")).toBeNull());
};

describe("the notice to Sasha", () => {
  it("is asked for once on send, with the moon and the player's language, and never blocks the answer", async () => {
    db.invokeFails = true; // the email service is down: the answers are still saved and the player still waits
    render(<MemoryRouter><ExcaliburStoneSection /></MemoryRouter>);
    const button = await screen.findByRole("button", { name: "Я готов вытащить меч" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(button);
    for (const phrase of FIVE) answer(phrase);
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));
    await within(await screen.findByRole("dialog")).findByText("Ожидайте ответа.");
    expect(db.tables.excalibur_readiness).toHaveLength(1);
    expect(db.invoked).toEqual([{ name: "send-excalibur-readiness", body: { cycle_start: cycleStartIso(Date.now()), lang: "ru" } }]);
  });

  it("is asked for again on the next open when the first one never went out", async () => {
    db.tables.excalibur_readiness = [sent({ notified_edit_count: null })];
    await stone();
    await waitFor(() => expect(db.invoked).toHaveLength(1));
    expect(db.invoked[0].name).toBe("send-excalibur-readiness");
  });

  it("is asked for again for an earlier moon whose notice never went out", async () => {
    db.tables.excalibur_readiness = [sent({ notified_edit_count: null }, EARLIER)];
    await stone();
    await waitFor(() => expect(db.invoked).toHaveLength(1));
    expect(db.invoked[0]).toEqual({ name: "send-excalibur-readiness", body: { cycle_start: EARLIER, lang: "ru" } });
  });

  it("is not asked for when Sasha already has these answers", async () => {
    db.tables.excalibur_readiness = [sent({ notified_edit_count: 0, edit_count: 0 })];
    await stone();
    expect(db.invoked).toHaveLength(0);
  });

  it("is asked for again after an edit Sasha has not been told about («обновил ответы»)", async () => {
    db.tables.excalibur_readiness = [sent({ notified_edit_count: 0, edit_count: 1 })];
    await stone();
    await waitFor(() => expect(db.invoked).toHaveLength(1));
  });
});

describe("Sasha's verdict on the stone", () => {
  it("«Да, готов»: the sword is out, the Built | PMF door opens, Sasha's line is shown word for word", async () => {
    db.tables.excalibur_readiness = [sent({ verdict: "yes", verdict_line: "Вижу тебя. Идём в PMF.", verdict_at: ISO })];
    await stone();
    const box = screen.getByTestId("excalibur-readiness");
    expect(within(box).getByText("Да, готов.")).toBeTruthy();
    expect(within(box).getByText("Вижу тебя. Идём в PMF.")).toBeTruthy();
    const door = screen.getByTestId("excalibur-pmf-door") as HTMLAnchorElement;
    expect(door.getAttribute("href")).toBe("/products/pmf");
    expect(door.textContent).toBe("Открыть Built | PMF");
    expect(document.querySelector("[data-stone-state]")!.getAttribute("data-stone-state")).toBe("drawn");
    expect(document.querySelector("[data-sword]")!.getAttribute("data-sword")).toBe("out");
    // no rite button once the sword is out
    expect(screen.queryByRole("button", { name: "Я готов вытащить меч" })).toBeNull();
    expect(screen.queryByText("Ожидайте ответа.")).toBeNull();
  });

  it("«Да» from an earlier moon still holds the door open", async () => {
    db.tables.excalibur_readiness = [sent({ verdict: "yes" }, EARLIER)];
    await stone();
    expect(screen.getByTestId("excalibur-pmf-door")).toBeTruthy();
  });

  it("«Пока нет»: his line, the pointed signal highlighted, the stone stays, no button until the next moon", async () => {
    db.tables.excalibur_readiness = [sent({ verdict: "not_yet", verdict_line: "Сначала первый обмен.", verdict_signal: "D" })];
    await stone();
    const box = screen.getByTestId("excalibur-readiness");
    expect(within(box).getByText("Пока нет.")).toBeTruthy();
    expect(within(box).getByText("Сначала первый обмен.")).toBeTruthy();
    expect(within(box).getByText("Саша смотрит на знак «Обмен».")).toBeTruthy();
    expect(within(box).getByText("Попробовать снова можно в новую луну.")).toBeTruthy();
    expect(within(box).queryByRole("button")).toBeNull();
    expect(document.querySelector('[data-signal="D"]')!.getAttribute("data-pointed")).toBe("true");
    expect(document.querySelector('[data-signal="A"]')!.getAttribute("data-pointed")).toBeNull();
    expect(document.querySelector("[data-stone-state]")!.getAttribute("data-stone-state")).not.toBe("drawn");
    expect(screen.queryByTestId("excalibur-pmf-door")).toBeNull();
  });

  it("«Пока нет» from an earlier moon: the line stays, the button is back (one try per moon)", async () => {
    db.tables.excalibur_readiness = [sent({ verdict: "not_yet", verdict_line: "Сначала первый обмен.", verdict_signal: "D" }, EARLIER)];
    await stone();
    const box = screen.getByTestId("excalibur-readiness");
    expect(within(box).getByText("Сначала первый обмен.")).toBeTruthy();
    expect(within(box).queryByText("Попробовать снова можно в новую луну.")).toBeNull();
    const button = within(box).getByRole("button", { name: "Я готов вытащить меч" }) as HTMLButtonElement;
    await waitFor(() => expect(button.disabled).toBe(false));
    expect(document.querySelector('[data-signal="D"]')!.getAttribute("data-pointed")).toBe("true");
    // the new try starts from the answers Sasha read
    fireEvent.click(button);
    expect(screen.getByDisplayValue(FIVE[0])).toBeTruthy();
  });

  it("a new try after «Пока нет» waits for the new answer: «Ожидайте ответа», the old highlight is gone", async () => {
    db.tables.excalibur_readiness = [
      sent({ verdict: "not_yet", verdict_signal: "D" }, EARLIER),
      sent({ notified_edit_count: 0 }),
    ];
    await stone();
    expect(within(screen.getByTestId("excalibur-readiness")).getByText("Ожидайте ответа.")).toBeTruthy();
    expect(document.querySelector('[data-pointed="true"]')).toBeNull();
  });

  it("speaks English and Spanish", async () => {
    db.lang = "en";
    db.tables.excalibur_readiness = [sent({ verdict: "yes" })];
    await stone();
    expect(screen.getByText("Yes, ready.")).toBeTruthy();
    expect(screen.getByTestId("excalibur-pmf-door").textContent).toBe("Open Built | PMF");
    cleanup();
    db.lang = "es";
    await stone();
    expect(screen.getByText("Sí, listo.")).toBeTruthy();
    expect(screen.getByTestId("excalibur-pmf-door").textContent).toBe("Abrir Built | PMF");
  });
});
