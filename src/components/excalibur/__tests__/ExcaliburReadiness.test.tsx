// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Roadmap 4.1, the readiness rite, walked end to end on the stone: a test player with two signals logged
 * sees them prefilled, writes five phrases, sends, and reads «Ожидайте ответа…»; the second press in the
 * same moon edits the same row. The tables are in memory (own rows only; one readiness per player per moon).
 */

type Row = Record<string, unknown>;

const db = vi.hoisted(() => ({
  tables: { excalibur_signals: [], user_business_artifacts: [], excalibur_readiness: [] } as Record<string, Row[]>,
  lang: "ru",
  failReadiness: false,
  failUpsert: false,
  now: "2026-12-22T10:00:00.000Z",
}));

vi.mock("@/integrations/supabase/client", () => {
  const from = (table: string) => {
    const filters: ((r: Row) => boolean)[] = [];
    let up: { row: Row; conflict: string[] } | null = null;
    const run = (): { data: unknown; error: unknown } => {
      if (table === "excalibur_readiness" && db.failReadiness && !up) return { data: null, error: { message: "down" } };
      const rows = db.tables[table];
      if (up) {
        if (db.failUpsert) return { data: null, error: { message: "down" } };
        const { row, conflict } = up;
        const found = rows.find((r) => conflict.every((c) => r[c] === row[c]));
        if (found) {
          // the database trigger: edits are counted and dated, the owner, the moon and the first date stay
          Object.assign(found, row, { edit_count: (found.edit_count as number) + 1, updated_at: db.now, created_at: found.created_at });
          return { data: found, error: null };
        }
        const made = { ...row, edit_count: 0, created_at: db.now, updated_at: db.now };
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
      if (res.error) return Promise.resolve(res);
      const data = Array.isArray(res.data) ? ((res.data as Row[])[0] ?? null) : res.data;
      return Promise.resolve({ data, error: null });
    };
    b.maybeSingle = one;
    b.single = one;
    b.then = (resolve: (v: unknown) => void, reject: (e: unknown) => void) => Promise.resolve(run()).then(resolve, reject);
    return b;
  };
  return { supabase: { from, auth: { getUser: async () => ({ data: { user: { id: "u1" } } }) } } };
});
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ i18n: { language: db.lang, resolvedLanguage: db.lang } }),
}));

import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";
import { cycleStartIso } from "@/lib/excaliburReadiness";

const ISO = "2026-12-20T00:00:00Z";
const seedSignals = () => {
  db.tables.excalibur_signals = [
    { user_id: "u1", signal: "A", evidence: "Помогаю врачам вернуть голос", logged_at: ISO, updated_at: ISO },
    { user_id: "u1", signal: "C", evidence: "Антон спросил цену", logged_at: ISO, updated_at: ISO },
  ];
};

const FIVE = ["Я слышу, что человек не может сказать", "Голос не про громкость", "Врачи, потерявшие голос", "Был немой, стал слышен", "Я сам молчал десять лет"];

/** Types into the one field of the current screen and presses «Дальше». */
const answer = (text: string) => {
  fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
};

beforeEach(() => {
  db.tables = { excalibur_signals: [], user_business_artifacts: [], excalibur_readiness: [] };
  db.lang = "ru";
  db.failReadiness = false;
  db.failUpsert = false;
  seedSignals();
});
afterEach(cleanup);

const openRite = async () => {
  render(<ExcaliburStoneSection />);
  const button = await screen.findByRole("button", { name: "Я готов вытащить меч" });
  await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
  fireEvent.click(button);
};

describe("the readiness rite", () => {
  it("walks five phrases, shows the two signals prefilled, sends, and says to wait", async () => {
    await openRite();
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Уникальность")).toBeTruthy();
    // «Дальше» is shut until the phrase is written: all five are required
    expect((screen.getByRole("button", { name: "Дальше" }) as HTMLButtonElement).disabled).toBe(true);
    const beats: string[] = [];
    for (const phrase of FIVE) {
      beats.push(dialog.querySelector("main")!.getAttribute("data-beat")!);
      answer(phrase);
    }
    expect(beats).toEqual(["dna-uniqueness", "dna-myth", "dna-tribe", "dna-shift", "dna-crossing"]);

    // the sixth screen: the two logged signals are there, word for word, the other two are empty
    expect(screen.getByDisplayValue("Помогаю врачам вернуть голос")).toBeTruthy();
    expect(screen.getByDisplayValue("Антон спросил цену")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Почему ты готов сейчас?"), { target: { value: "Три человека уже пришли" } });
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));

    // the rite says it in Sasha's words, verbatim (the stone behind it says it too, so look inside the rite)
    const sent = within(await screen.findByRole("dialog"));
    expect((await sent.findByText("Ожидайте ответа.")).textContent).toBe("Ожидайте ответа.");
    expect(sent.getByText("Мы пришлём уведомление вам на почту.")).toBeTruthy();
    expect(db.tables.excalibur_readiness).toHaveLength(1);
    expect(db.tables.excalibur_readiness[0]).toMatchObject({
      user_id: "u1",
      cycle_start: cycleStartIso(Date.now()),
      uniqueness: FIVE[0],
      myth: FIVE[1],
      tribe: FIVE[2],
      shift: FIVE[3],
      crossing: FIVE[4],
      signal_a: "Помогаю врачам вернуть голос",
      signal_b: "",
      signal_c: "Антон спросил цену",
      why_now: "Три человека уже пришли",
      edit_count: 0,
    });
  });

  it("the second press in the same moon edits the same answers, never a second row", async () => {
    await openRite();
    for (const phrase of FIVE) answer(phrase);
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));
    fireEvent.click(await screen.findByRole("button", { name: "К камню" }));

    // the stone now carries the wait sentence, and the button edits
    const stone = screen.getByTestId("excalibur-readiness");
    expect(within(stone).getByText("Ожидайте ответа.")).toBeTruthy();
    fireEvent.click(within(stone).getByRole("button", { name: "Изменить ответы" }));

    // the first screen shows what was sent, not an empty field
    expect(screen.getByDisplayValue(FIVE[0])).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Я слышу то, что человек не может сказать" } });
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    for (let i = 1; i < 5; i++) fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    fireEvent.click(screen.getByRole("button", { name: "Сохранить изменения" }));
    await within(screen.getByRole("dialog")).findByText("Ожидайте ответа.");

    expect(db.tables.excalibur_readiness).toHaveLength(1);
    expect(db.tables.excalibur_readiness[0]).toMatchObject({
      uniqueness: "Я слышу то, что человек не может сказать",
      myth: FIVE[1],
      edit_count: 1,
      created_at: db.now,
    });
  });

  it("keeps what was typed when the player says «Не сейчас» and comes back", async () => {
    await openRite();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Начатая фраза" } });
    fireEvent.click(screen.getByRole("button", { name: "Не сейчас" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Я готов вытащить меч" }));
    expect(screen.getByDisplayValue("Начатая фраза")).toBeTruthy();
    expect(db.tables.excalibur_readiness).toHaveLength(0);
  });

  it("prefills a phrase from the canvas when it is short enough to be one phrase", async () => {
    db.tables.user_business_artifacts = [
      { user_id: "u1", artifact_key: "uniqueness", content: "Я возвращаю людям голос", content_json: null, is_locked: true, created_at: ISO },
    ];
    await openRite();
    expect(screen.getByDisplayValue("Я возвращаю людям голос")).toBeTruthy();
  });

  it("says so and keeps the button shut when this moon's answers cannot be read", async () => {
    db.failReadiness = true;
    render(<ExcaliburStoneSection />);
    expect(await screen.findByText("Не удалось открыть ответы. Попробуй ещё раз.")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Я готов вытащить меч" })).toBeNull();
  });

  it("shows a plain failure line and keeps the answers when sending does not go through", async () => {
    db.failUpsert = true;
    await openRite();
    for (const phrase of FIVE) answer(phrase);
    fireEvent.click(screen.getByRole("button", { name: "Отправить" }));
    expect((await screen.findByRole("alert")).textContent).toBe("Не отправилось. Попробуй ещё раз.");
    expect(screen.queryByText("Ожидайте ответа.")).toBeNull();
    expect(screen.getByDisplayValue("Помогаю врачам вернуть голос")).toBeTruthy();
  });
});

describe("the rite stands above the shell (Codex P2 on #866)", () => {
  /** Stands in for GameShellV2: a header outside, and the page-transition wrapper (a stacking context) around the page. */
  const Shell = () => (
    <div id="root">
      <header data-testid="shell-header">
        <a href="/game/me">Home</a>
        <button type="button">Menu</button>
      </header>
      <div className="page-transition-enter" style={{ opacity: 1 }}>
        <ExcaliburStoneSection />
      </div>
    </div>
  );

  it("renders the dialog on <body>, outside every wrapper that could trap its z-index", async () => {
    render(<Shell />);
    const button = await screen.findByRole("button", { name: "Я готов вытащить меч" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(button);

    const dialog = screen.getByRole("dialog");
    expect(dialog.parentElement).toBe(document.body);
    expect(document.querySelector(".page-transition-enter")!.contains(dialog)).toBe(false);
    expect(screen.getByTestId("shell-header").contains(dialog)).toBe(false);
  });

  it("makes the shell header unreachable while the rite is open, and gives it back on «Не сейчас»", async () => {
    render(<Shell />);
    const button = await screen.findByRole("button", { name: "Я готов вытащить меч" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    const header = screen.getByTestId("shell-header");
    expect(header.closest("[inert]")).toBeNull();

    button.focus();
    fireEvent.click(button);
    // the header sits inside the inert page: no click, no Tab; the rite itself is not inert
    expect(header.closest("[inert]")).not.toBeNull();
    expect(document.body.contains(header.closest("[inert]"))).toBe(true);
    expect(screen.getByRole("dialog").closest("[inert]")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Не сейчас" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByTestId("shell-header").closest("[inert]")).toBeNull();
    // focus goes back to the button that opened the rite
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Я готов вытащить меч" }));
  });
});

describe("English and Spanish", () => {
  it("reads the same rite in English", async () => {
    db.lang = "en";
    render(<ExcaliburStoneSection />);
    const button = await screen.findByRole("button", { name: "I am ready to pull the sword" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(button);
    expect(screen.getByText("What is your uniqueness?")).toBeTruthy();
  });
  it("reads the same rite in Spanish", async () => {
    db.lang = "es";
    render(<ExcaliburStoneSection />);
    const button = await screen.findByRole("button", { name: "Estoy listo para sacar la espada" });
    await waitFor(() => expect((button as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(button);
    expect(screen.getByText("¿Cuál es tu unicidad?")).toBeTruthy();
  });
});
