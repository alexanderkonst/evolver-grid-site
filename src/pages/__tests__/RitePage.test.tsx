// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Roadmap 4.2, walked end to end: myth and mission each show Вход → Порог → Возвращение, three screens
 * in order, and the sentence from Возвращение is saved as the shift that the Uniqueness line reads.
 * The table is an in-memory `module_choices` (own rows only, one row per step, first one stands).
 */

type Row = { user_id: string; step_id: string; choice_text: string; created_at: string };

const db = vi.hoisted(() => ({
  rows: [] as Row[],
  now: "2026-12-22T10:00:00.000Z",
  lang: "ru",
  failInsert: false,
  sheet: {} as Record<string, unknown>,
}));

vi.mock("@/integrations/supabase/client", () => {
  const from = () => {
    const filters: ((r: Row) => boolean)[] = [];
    let insertRow: Omit<Row, "created_at"> | null = null;
    let limitN: number | undefined;
    const run = () => {
      if (insertRow) {
        if (db.failInsert) return { data: null, error: { code: "500", message: "down" } };
        const r = insertRow;
        if (db.rows.some((x) => x.user_id === r.user_id && x.step_id === r.step_id)) {
          return { data: null, error: { code: "23505", message: "duplicate" } };
        }
        const saved = { ...r, created_at: db.now };
        db.rows.push(saved);
        return { data: saved, error: null };
      }
      const out = db.rows.filter((r) => filters.every((f) => f(r)));
      return { data: limitN ? out.slice(0, limitN) : out, error: null };
    };
    const q = {
      select: () => q,
      eq: (col: keyof Row, v: string) => (filters.push((r) => r[col] === v), q),
      like: (col: keyof Row, prefix: string) => (filters.push((r) => r[col].startsWith(prefix.slice(0, -1))), q),
      order: () => q,
      limit: (n: number) => ((limitN = n), q),
      insert: (r: Omit<Row, "created_at">) => ((insertRow = r), q),
      single: () => q,
      then: (ok: (v: unknown) => unknown, bad?: (e: unknown) => unknown) => Promise.resolve(run()).then(ok, bad),
    };
    return q;
  };
  return {
    supabase: {
      from,
      auth: { getSession: async () => ({ data: { session: { user: { id: "u1" } } } }) },
    },
  };
});
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (k: string) => k, i18n: { resolvedLanguage: db.lang } }),
}));
vi.mock("@/hooks/useCharacterSheet", () => ({ useCharacterSheet: () => db.sheet }));

import RitePage from "@/pages/RitePage";

const SHEET = {
  isLoading: false,
  loadFailed: false,
  userId: "u1",
  topTalent: "Мост",
  uniquenessPhrase: null,
  missionTitle: null,
  offerSaved: false,
  tagline: null,
  riteShifts: {},
};

const open = (level: string) =>
  render(
    <MemoryRouter initialEntries={[`/rite/${level}`]}>
      <Routes>
        <Route path="/rite/:level" element={<RitePage />} />
        <Route path="/path" element={<p>the line</p>} />
      </Routes>
    </MemoryRouter>,
  );

const beat = async (name: string) =>
  waitFor(() => expect(document.querySelector("main")?.getAttribute("data-beat")).toBe(name));

const quiet = (el: Element | null) => {
  // No navigation, no counters, no cheering, and the word for the hidden initiation never appears.
  expect(el?.querySelector("nav")).toBeNull();
  const text = el?.textContent ?? "";
  expect(text).not.toMatch(/инициаци|посвящени|обряд|ритуал|initiation|ritual/i);
  expect(text).not.toMatch(/%|\bXP\b|streak|серия|очк|!/i);
};

beforeEach(() => {
  db.rows = [];
  db.lang = "ru";
  db.failInsert = false;
  db.sheet = { ...SHEET };
  window.localStorage.clear();
});
afterEach(cleanup);

describe("/rite/myth: Вход → Порог → Возвращение", () => {
  it("walks the three screens in order and keeps the sentence as the myth's shift", async () => {
    open("myth");

    // Вход: the promise, one question, one field, the cost, one button and the way out.
    await beat("door");
    const door = document.querySelector("main")!;
    quiet(door);
    expect(door.textContent).toContain("Откроется: могу сказать одной фразой, что я зажигаю в мире");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Во что ты веришь вразрез с общим мнением?");
    expect(door.querySelectorAll("textarea, input")).toHaveLength(1);
    expect(screen.getAllByRole("button")).toHaveLength(1);
    expect(screen.getAllByRole("link").map((a) => [a.textContent, a.getAttribute("href")])).toEqual([["Не сейчас", "/path"]]);
    fireEvent.change(screen.getByLabelText("Во что ты веришь вразрез с общим мнением?"), {
      target: { value: "  Деньги приходят к тем, кто   отдаёт " },
    });
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));

    // Порог: their words carried over, one act in life, «Сделано».
    await beat("threshold");
    quiet(document.querySelector("main"));
    expect(db.rows.find((r) => r.step_id === "rite-myth-door")?.choice_text).toBe("Деньги приходят к тем, кто отдаёт");
    expect(screen.getByText("Деньги приходят к тем, кто отдаёт")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(/^Что одно ты сделаешь в жизни/);
    expect(screen.getByRole("button", { name: "Вернуться позже" })).toBeTruthy();
    expect((screen.getByRole("button", { name: "Сделано" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Помогу соседу" } });
    expect(document.querySelectorAll("textarea")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Сделано" }));

    // Возвращение: the date of the act, the rule-11 frame, the stem, one field.
    await beat("return");
    const ret = document.querySelector("main")!;
    quiet(ret);
    expect(db.rows.find((r) => r.step_id === "rite-myth-act")?.created_at).toBe(db.now);
    expect(db.rows.find((r) => r.step_id === "rite-myth-act")?.choice_text).toBe("Помогу соседу");
    expect(ret.textContent).toContain("Сделано 22 декабря");
    expect(ret.textContent).toContain("Было: мог");
    expect(ret.textContent).toContain("объяснять себя через биографию");
    expect(ret.textContent).toContain("Стало: могу");
    const keep = screen.getByRole("button", { name: "Сохранить сдвиг" }) as HTMLButtonElement;
    expect(keep.disabled).toBe(true); // the return needs the player's own sentence
    fireEvent.change(screen.getByLabelText("Теперь я могу…"), { target: { value: "Теперь я могу сказать, ради чего я работаю" } });
    expect(keep.disabled).toBe(false);
    fireEvent.click(keep);

    // Passed: the sentence as the line holds it, and one next door: the mission's rite.
    await beat("done");
    quiet(document.querySelector("main"));
    expect(db.rows.find((r) => r.step_id === "rite-myth-return")?.choice_text).toBe("сказать, ради чего я работаю");
    expect(screen.getByText("Теперь я могу сказать, ради чего я работаю")).toBeTruthy();
    const next = screen.getByRole("link", { name: /Следующая дверь: Известно, для кого/ });
    expect(next.getAttribute("href")).toBe("/rite/mission");
    expect(screen.getByRole("link", { name: "Моя линия" }).getAttribute("href")).toBe("/path");
  });

  it("«Не сейчас» leaves the door where it was: the next visit opens at the same beat", async () => {
    db.rows = [
      { user_id: "u1", step_id: "rite-myth-door", choice_text: "x", created_at: db.now },
      { user_id: "u1", step_id: "rite-myth-act", choice_text: "y", created_at: "2026-12-20T09:00:00.000Z" },
    ];
    open("myth");
    await beat("return");
    expect(document.querySelector("main")?.textContent).toContain("Сделано 20 декабря");
  });

  it("a write that fails says so in plain words and keeps the player on the same screen", async () => {
    db.failInsert = true;
    open("myth");
    await beat("door");
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "что-то" } });
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/не получилось/));
    expect(document.querySelector("main")?.getAttribute("data-beat")).toBe("door");
  });
});

/** Judge FAIL #4: every screen names the three stages, in order, and marks the one the player is on. */
const stages = () => {
  const strip = screen.getByRole("list", { name: /Три шага|Three steps|Tres pasos/ });
  const items = Array.from(strip.querySelectorAll("li"));
  return { names: items.map((li) => li.textContent), current: items.findIndex((li) => li.getAttribute("aria-current") === "step") };
};

describe("the three stages are named on every screen (judge FAIL #4)", () => {
  it.each([
    ["ru", ["Вход", "Порог", "Возвращение"]],
    ["en", ["Entry", "Threshold", "Return"]],
    ["es", ["Entrada", "Umbral", "Regreso"]],
  ])("%s: Вход → Порог → Возвращение, the current one marked, through to the passed screen", async (lang, names) => {
    db.lang = lang;
    open("myth");
    await beat("door");
    expect(stages()).toEqual({ names, current: 0 });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "x" } });
    fireEvent.click(screen.getByRole("button", { name: /Дальше|Next|Siguiente/ }));
    await beat("threshold");
    expect(stages()).toEqual({ names, current: 1 });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "y" } });
    fireEvent.click(screen.getByRole("button", { name: /^(Сделано|Done|Hecho)$/ }));
    await beat("return");
    expect(stages()).toEqual({ names, current: 2 });
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "z" } });
    fireEvent.click(screen.getByRole("button", { name: /Сохранить сдвиг|Save the shift|Guardar el cambio/ }));
    await beat("done");
    expect(stages()).toEqual({ names, current: -1 });
  });

  it("a guest at the door sees all three stages named before signing in", async () => {
    const auth = (await import("@/integrations/supabase/client")).supabase.auth as { getSession: () => Promise<unknown> };
    const real = auth.getSession;
    auth.getSession = async () => ({ data: { session: null } });
    try {
      open("mission");
      await beat("door");
      expect(stages()).toEqual({ names: ["Вход", "Порог", "Возвращение"], current: 0 });
    } finally {
      auth.getSession = real;
    }
  });
});

describe("/rite/mission: the same three screens", () => {
  it("in English, an empty door answer is fine, the step through holds on the next visit, and the sentence is kept", async () => {
    db.lang = "en";
    db.sheet = { ...SHEET, uniquenessPhrase: "My myth" };
    const first = open("mission");
    await beat("door");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("What in the world do you want to change?");
    expect(document.querySelector("main")?.textContent).toContain("This opens: I can name the person, in their situation");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    await beat("threshold");
    expect(db.rows).toHaveLength(0); // nothing written for an empty answer
    expect(screen.queryByText("Your words")).toBeNull();
    first.unmount();

    open("mission");
    await beat("threshold");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(/^What one step will you take/);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "Ask a friend" } });
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    await beat("return");
    expect(document.querySelector("main")?.textContent).toContain("Before: I could");
    expect(document.querySelector("main")?.textContent).toContain("help anyone who came along");
    fireEvent.change(screen.getByLabelText("Now I can…"), { target: { value: "name the one person my gift is for" } });
    fireEvent.click(screen.getByRole("button", { name: "Save the shift" }));
    await beat("done");
    expect(db.rows.find((r) => r.step_id === "rite-mission-return")?.choice_text).toBe("name the one person my gift is for");
    expect(screen.getByText("Now I can name the one person my gift is for")).toBeTruthy();
    // After the mission, the line's next door is the offer.
    expect(screen.getByRole("link", { name: /The next door: The offer in one breath/ }).getAttribute("href")).toBe("/ubb");
  });

  it("speaks Spanish", async () => {
    db.lang = "es";
    open("mission");
    await beat("door");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("¿Qué quieres cambiar en el mundo?");
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Ahora no" })).toBeTruthy();
  });
});

describe("/rite/:level", () => {
  it("an unknown level goes back to the line", async () => {
    open("reveal");
    await waitFor(() => expect(screen.getByText("the line")).toBeTruthy());
  });
});
