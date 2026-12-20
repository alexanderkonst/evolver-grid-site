// @vitest-environment jsdom
// Console visual design, slice 4 (stations as doors): docs/specs/console/visual-design-v0.md §6c.
// Tap a station on the dial and the list scrolls to its button; the keyboard order follows the list.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const supabaseInvoke = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: (...a: unknown[]) => supabaseInvoke(...a) } } }));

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
import { CONSOLE_BUTTONS, writeChain } from "@/lib/console/phoenixChain";
import ConsolePanel from "../ConsolePanel";

const scrollIntoView = vi.fn();
const setReducedMotion = (reduced: boolean) =>
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reduced && query.includes("prefers-reduced-motion"),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));

beforeEach(() => {
  lang = "en";
  window.sessionStorage.clear();
  supabaseInvoke.mockReset();
  scrollIntoView.mockReset();
  Element.prototype.scrollIntoView = scrollIntoView;
  setReducedMotion(false);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const panel = (language = "en") => {
  lang = language;
  return render(<ConsolePanel ownerId="u1" language={language} messages={[]} getPlayerCard={() => null} />);
};
const stations = () => screen.getAllByTestId(/^console-dial-station-\d$/);

describe("Console dial, stations as doors", () => {
  it("five stations are real buttons, in list order, each named by its place and state", () => {
    writeChain("u1", chainWith(1, 2));
    panel();
    const found = stations();
    expect(found.map((el) => el.tagName)).toEqual(["BUTTON", "BUTTON", "BUTTON", "BUTTON", "BUTTON"]);
    expect(found.map((el) => el.getAttribute("data-testid"))).toEqual([1, 2, 3, 4, 5].map((n) => `console-dial-station-${n}`));
    found.forEach((el, i) => {
      expect(el.getAttribute("aria-label")).toContain(`Step ${i + 1} of 5`);
    });
    // A door is named by its place, never by the button's label: a name lookup must find one button, not two.
    CONSOLE_BUTTONS.forEach((b, i) => {
      expect(found[i].getAttribute("aria-label")).not.toContain(b.label.en);
      expect(screen.queryAllByRole("button", { name: b.label.en }).length).toBeLessThanOrEqual(1);
    });
    expect(found[0].getAttribute("aria-label")).toContain("in hand");
    expect(found[2].getAttribute("aria-label")).toContain("your next move");
    expect(found[3].getAttribute("aria-label")).toContain("closed");
  });

  it("keyboard order follows the list: the five stations come before the list, 1 to 5", () => {
    panel();
    const found = stations();
    const list = screen.getByRole("list");
    for (let i = 0; i < found.length - 1; i += 1) {
      expect(found[i].compareDocumentPosition(found[i + 1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
    expect(found[4].compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    found.forEach((el) => expect(el.getAttribute("tabindex")).not.toBe("-1"));
  });

  it("every station is a 44 px touch target, and the picture stays hidden from assistive tech", () => {
    panel();
    stations().forEach((el) => {
      expect(el.className).toContain("h-11");
      expect(el.className).toContain("w-11");
      expect(el.className).toContain("focus-visible:ring-2");
    });
    const ring = screen.getByTestId("console-dial-ring");
    expect(ring.getAttribute("aria-hidden")).toBe("true");
    stations().forEach((el) => expect(ring.contains(el)).toBe(false));
  });

  it("a tap on a station scrolls its row into view and moves focus to it", () => {
    writeChain("u1", chainWith(1, 2));
    panel();
    fireEvent.click(screen.getByTestId("console-dial-station-3"));
    const row = screen.getByTestId("console-button-3");
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.instances[0]).toBe(row);
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "nearest" });
    expect(document.activeElement).toBe(row);
  });

  it("a closed station is still a door: it scrolls to the lock line and runs nothing", () => {
    panel();
    fireEvent.click(screen.getByTestId("console-dial-station-4"));
    const row = screen.getByTestId("console-button-4");
    expect(row.getAttribute("data-state")).toBe("locked");
    expect(document.activeElement).toBe(row);
    expect(within(row).getByText(lookup(locales("en"), "yourAiConsole.locked.4"))).toBeTruthy();
    expect(supabaseInvoke).not.toHaveBeenCalled();
  });

  it("reduced motion: the scroll is instant", () => {
    setReducedMotion(true);
    panel();
    fireEvent.click(screen.getByTestId("console-dial-station-2"));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "nearest" });
  });

  it("the list holds exactly the five rows' own controls; the dial adds five buttons and no more", () => {
    panel();
    expect(stations()).toHaveLength(5);
    const list = screen.getByRole("list");
    // A fresh chain: only button 1 can be pressed inside the list.
    expect(within(list).getAllByRole("button")).toHaveLength(1);
  });

  it("en, es and ru all name the door and the three states", () => {
    for (const language of ["en", "es", "ru"] as const) {
      const d = locales(language).yourAiConsole.dial;
      for (const key of ["go", "state.done", "state.current", "state.closed"]) {
        expect(typeof lookup(d, key)).toBe("string");
        expect(lookup(d, key).length).toBeGreaterThan(2);
      }
      expect(d.go).toContain("{{n}}");
      expect(d.go).toContain("{{state}}");
    }
  });
});
