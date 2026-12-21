// @vitest-environment jsdom
// Row 9, judge FAIL 2026-12-21 (docs/02-strategy/judge-verdicts.md#row-9): fixes 2, 4 and 5.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));

const locales = (l: string) => JSON.parse(readFileSync(join(__dirname, `../../../../locales/${l}/common.json`), "utf8"));
const lookup = (tree: unknown, key: string): string =>
  key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], tree) as string;
let lang = "en";
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, vars?: Record<string, string | number>) =>
      (lookup(locales(lang), key) ?? key).replace(/\{\{(\w+)\}\}/g, (_, k) => String(vars?.[k] ?? "")),
  }),
}));

import { chainWith } from "@/lib/console/__tests__/fixtures";
import { writeChain } from "@/lib/console/phoenixChain";
import ConsolePanel from "../ConsolePanel";

beforeEach(() => {
  lang = "en";
  window.sessionStorage.clear();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const panel = (language = "en") => {
  lang = language;
  return render(<ConsolePanel ownerId="u1" language={language} messages={[]} getPlayerCard={() => null} />);
};

describe("fix 4 · a closed step is named with a separator", () => {
  it("the name reads «title. closed», never the two words run together", () => {
    panel();
    const group = screen.getByTestId("console-button-4").querySelector('[role="group"]') as HTMLElement;
    const name = group.getAttribute("aria-label") ?? "";
    expect(name).toMatch(/\S[.:] Closed$/);
    expect(name).toContain("What is weak in your goal, and how to fix it");
    // The closed word is said once: in the group name, not again as a second hidden span.
    expect(group.querySelector(".sr-only")).toBeNull();
  });
  it("the same in es and ru", () => {
    panel("es");
    expect(screen.getByTestId("console-button-4").querySelector('[role="group"]')?.getAttribute("aria-label")).toMatch(/\S[.:] Cerrado$/);
    cleanup();
    panel("ru");
    expect(screen.getByTestId("console-button-4").querySelector('[role="group"]')?.getAttribute("aria-label")).toMatch(/\S[.:] Закрыто$/);
  });
});

describe("fix 5 · a station tap shows something", () => {
  it("the row and the station show a visible ring after a tap, then let go", () => {
    vi.useFakeTimers();
    writeChain("u1", chainWith(1, 2));
    panel();
    const row = screen.getByTestId("console-button-3");
    const door = screen.getByTestId("console-dial-station-3");
    expect(row.getAttribute("data-flash")).toBeNull();
    fireEvent.click(door);
    expect(row.getAttribute("data-flash")).toBe("true");
    expect(row.className).toContain("ring-2");
    expect(door.getAttribute("data-flash")).toBe("true");
    expect(screen.getByTestId("console-dial-flash").getAttribute("data-station")).toBe("3");
    act(() => {
      vi.advanceTimersByTime(1600);
    });
    expect(row.getAttribute("data-flash")).toBeNull();
    expect(screen.queryByTestId("console-dial-flash")).toBeNull();
  });
  it("a second tap moves the ring to the new row, one ring at a time", () => {
    panel();
    fireEvent.click(screen.getByTestId("console-dial-station-4"));
    fireEvent.click(screen.getByTestId("console-dial-station-5"));
    expect(document.querySelectorAll('[data-flash="true"]:not(button)')).toHaveLength(1);
    expect(screen.getByTestId("console-button-5").getAttribute("data-flash")).toBe("true");
  });
});

describe("fix 2 · every hit area is 44 px, and the visible shape says so", () => {
  it("the My set toggle is a full-width bordered row at least 44 px tall", () => {
    panel();
    const toggle = screen.getByRole("button", { name: /My set/ });
    expect(toggle.className).toContain("min-h-11");
    expect(toggle.className).toContain("w-full");
    expect(toggle.style.border).not.toBe("");
  });
});

describe("fix 3 · Spanish has no English «Vibe Code» label", () => {
  it("the four es strings that carried it are in Spanish", () => {
    const raw = readFileSync(join(__dirname, "../../../../locales/es/common.json"), "utf8");
    expect(raw).not.toContain("Vibe Code");
  });
});
