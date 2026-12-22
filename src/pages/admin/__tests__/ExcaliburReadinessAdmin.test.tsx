// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Roadmap 4.1 item 5b (issue #869), Sasha's side: the list of readiness with a «Ответил» mark, the five
 * phrases and the signals word for word, and the two buttons «Да, готов» / «Пока нет» with one optional line.
 * The answer goes through the edge function; the player's words are never written from here.
 */

type Row = Record<string, unknown>;

const db = vi.hoisted(() => ({
  rows: [] as Row[],
  invoked: [] as { name: string; body: Record<string, unknown> }[],
  invokeError: null as unknown,
  invokeData: { verdict: "yes", emailed: true } as unknown,
  lang: "ru",
}));

vi.mock("@/integrations/supabase/client", () => {
  const b: Record<string, unknown> = {};
  b.select = () => b;
  b.order = () => b;
  b.limit = () => Promise.resolve({ data: db.rows, error: null });
  return {
    supabase: {
      from: () => b,
      functions: {
        invoke: async (name: string, opts: { body: Record<string, unknown> }) => {
          db.invoked.push({ name, body: opts.body });
          return { data: db.invokeData, error: db.invokeError };
        },
      },
    },
  };
});
vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { language: db.lang } }) }));
// The gate checks the admin e-mail of the session; here the page itself is under test.
vi.mock("@/pages/admin/AdminGate", () => ({ AdminGate: ({ children }: { children: React.ReactNode }) => <>{children}</> }));

import ExcaliburReadinessAdmin from "@/pages/admin/ExcaliburReadinessAdmin";

const base = (extra: Row = {}): Row => ({
  id: "r1",
  user_id: "11111111-2222-3333-4444-555555555555",
  player_name: "Анна Тестова",
  cycle_start: "2026-12-20T00:00:00Z",
  uniqueness: "Я возвращаю голос",
  myth: "Голос не про громкость",
  tribe: "Врачи, потерявшие голос",
  shift: "Был немой, стал слышен",
  crossing: "Я сам молчал десять лет",
  signal_a: "Помогаю врачам вернуть голос",
  signal_b: "",
  signal_c: "Антон спросил цену",
  signal_d: "",
  why_now: "Три человека уже пришли",
  edit_count: 0,
  created_at: "2026-12-22T10:00:00Z",
  updated_at: "2026-12-22T10:00:00Z",
  verdict: null,
  verdict_line: "",
  verdict_signal: null,
  verdict_at: null,
  verdict_emailed_at: null,
  ...extra,
});

const view = () =>
  render(
    <MemoryRouter>
      <ExcaliburReadinessAdmin />
    </MemoryRouter>,
  );

beforeEach(() => {
  db.rows = [];
  db.invoked = [];
  db.invokeError = null;
  db.invokeData = { verdict: "yes", emailed: true };
  db.lang = "ru";
});
afterEach(cleanup);

describe("Sasha's readiness list", () => {
  it("says so when no one has sent answers", async () => {
    view();
    expect(await screen.findByText("Пока никто не отправил ответы.")).toBeTruthy();
  });

  it("lists a player unmarked, and shows the five phrases and the signals word for word when opened", async () => {
    db.rows = [base()];
    view();
    const row = await screen.findByTestId("readiness-row");
    expect(within(row).getByText("Анна Тестова")).toBeTruthy();
    expect(row.getAttribute("data-answered")).toBe("false");
    expect(within(row).queryByTestId("answered-mark")).toBeNull();
    fireEvent.click(within(row).getByRole("button", { name: "Читать и ответить" }));
    for (const w of ["Я возвращаю голос", "Голос не про громкость", "Врачи, потерявшие голос", "Был немой, стал слышен", "Я сам молчал десять лет", "Помогаю врачам вернуть голос", "Антон спросил цену", "Три человека уже пришли"]) {
      expect(within(row).getByText(w)).toBeTruthy();
    }
  });

  it("«Да, готов» goes through the edge function with the optional line, then the list reloads", async () => {
    db.rows = [base()];
    view();
    const row = await screen.findByTestId("readiness-row");
    fireEvent.click(within(row).getByRole("button", { name: "Читать и ответить" }));
    fireEvent.change(within(row).getByLabelText("Твоя строка игроку (можно пустой)"), { target: { value: "  Идём в PMF.  " } });
    // after the answer the list is read again: now the row carries the verdict
    db.rows = [base({ verdict: "yes", verdict_line: "Идём в PMF.", verdict_emailed_at: "2026-12-22T11:00:00Z" })];
    fireEvent.click(within(row).getByRole("button", { name: "Да, готов" }));
    await waitFor(() => expect(db.invoked).toHaveLength(1));
    expect(db.invoked[0]).toEqual({
      name: "send-excalibur-verdict",
      body: { readiness_id: "r1", verdict: "yes", line: "Идём в PMF.", signal: null, resend: false },
    });
    const mark = await screen.findByTestId("answered-mark");
    expect(mark.textContent).toBe("Ответил · Да, готов");
  });

  it("«Пока нет» carries the signal Sasha points to", async () => {
    db.rows = [base()];
    view();
    const row = await screen.findByTestId("readiness-row");
    fireEvent.click(within(row).getByRole("button", { name: "Читать и ответить" }));
    fireEvent.click(within(row).getByRole("button", { name: "Г Обмен" }));
    fireEvent.click(within(row).getByRole("button", { name: "Пока нет" }));
    await waitFor(() => expect(db.invoked).toHaveLength(1));
    expect(db.invoked[0].body).toMatchObject({ verdict: "not_yet", signal: "D", line: "" });
  });

  it("a verdict with no email gone says so and offers to send the email again", async () => {
    db.rows = [base({ verdict: "yes", verdict_emailed_at: null })];
    view();
    const row = await screen.findByTestId("readiness-row");
    fireEvent.click(within(row).getByRole("button", { name: "Читать и ответить" }));
    expect(within(row).getByText("Ответ записан, но письмо игроку не ушло.")).toBeTruthy();
    fireEvent.click(within(row).getByRole("button", { name: "Отправить письмо ещё раз" }));
    await waitFor(() => expect(db.invoked).toHaveLength(1));
    expect(db.invoked[0].body).toMatchObject({ readiness_id: "r1", verdict: "yes", resend: true });
  });

  it("an answer that does not go through says so in plain words and keeps the buttons", async () => {
    db.rows = [base()];
    db.invokeError = { message: "down" };
    view();
    const row = await screen.findByTestId("readiness-row");
    fireEvent.click(within(row).getByRole("button", { name: "Читать и ответить" }));
    fireEvent.click(within(row).getByRole("button", { name: "Да, готов" }));
    expect((await within(row).findByRole("alert")).textContent).toBe("Не отправилось. Попробуй ещё раз.");
    expect((within(row).getByRole("button", { name: "Да, готов" }) as HTMLButtonElement).disabled).toBe(false);
  });

  it("every button is at least 44 px tall by class (phone first)", async () => {
    db.rows = [base()];
    view();
    const row = await screen.findByTestId("readiness-row");
    fireEvent.click(within(row).getByRole("button", { name: "Читать и ответить" }));
    for (const b of within(row).getAllByRole("button")) expect(b.className).toContain("min-h-[44px]");
  });

  it("speaks English", async () => {
    db.lang = "en";
    db.rows = [base()];
    view();
    const row = await screen.findByTestId("readiness-row");
    fireEvent.click(within(row).getByRole("button", { name: "Read and reply" }));
    expect(within(row).getByRole("button", { name: "Yes, ready" })).toBeTruthy();
    expect(within(row).getByRole("button", { name: "Not yet" })).toBeTruthy();
  });
});
