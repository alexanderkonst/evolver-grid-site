import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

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
import { CONSOLE_BUTTONS, writeChain, type ButtonId } from "@/lib/console/phoenixChain";
import ConsolePanel from "../ConsolePanel";

const stubStorage = () => {
  const m = new Map<string, string>();
  vi.stubGlobal("window", { sessionStorage: { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) } });

};
afterEach(() => {
  vi.unstubAllGlobals();
});

const render = (language: string, owner = "u1") => {
  lang = language;
  return renderToStaticMarkup(
    <ConsolePanel ownerId={owner} language={language} messages={[]} getPlayerCard={() => null} />,
  );
};
const state = (html: string, n: ButtonId) => html.match(new RegExp(`data-testid="console-button-${n}" data-state="(\\w+)"`))?.[1];
const decode = (s: string) => s.replace(/&#x27;/g, "'").replace(/&amp;/g, "&");

describe("Console panel", () => {
  it("DoD 1 · five buttons, each label is the result it gives, in en/es/ru", () => {
    stubStorage();
    for (const language of ["en", "es", "ru"] as const) {
      const html = decode(render(language));
      for (const b of CONSOLE_BUTTONS) expect(html).toContain(b.label[language]);
    }
  });

  it("DoD 4 · a fresh chain: button 1 is open, 2 to 5 are locked and each shows «Opens when… Inside…»", () => {
    stubStorage();
    const html = decode(render("en"));
    expect([1, 2, 3, 4, 5].map((n) => state(html, n as ButtonId))).toEqual(["open", "locked", "locked", "locked", "locked"]);
    expect(html).toContain("Opens when you have your goal. Inside: the case for it, with its risks.");
    for (const n of ["3", "4", "5"]) expect(html).toContain(locales("en").yourAiConsole.locked[n]);
    // A locked button is not a button: nothing to press before its time.
    // (The five doors on the dial sit above the list; slice 4. My set sits below it; slice 6. Inside the list, only button 1.)
    expect((html.slice(html.indexOf("<ol"), html.indexOf("</ol>")).match(/<button/g) ?? []).length).toBe(1);
  });

  it("DoD 4 · after a fresh mount with card 1 saved in the session, button 2 opens and 3 to 5 stay locked; card 1 shows with copy, re-run and Next", () => {
    stubStorage();
    writeChain("u1", chainWith(1));
    const html = decode(render("en"));
    expect([1, 2, 3, 4, 5].map((n) => state(html, n as ButtonId))).toEqual(["done", "open", "locked", "locked", "locked"]);
    expect(html).toContain("Launch my first paid cohort.");
    expect(html).toContain("Copy");
    expect(html).toContain("Run again");
    expect(html).toContain("Next: The case for your goal, with its risks");
    expect(html).toContain("Read all");
    expect(html).not.toContain('"goal"'); // never raw JSON
  });

  it("card 5 offers «Next: <label of button 1>» (the loop)", () => {
    stubStorage();
    writeChain("u1", chainWith(1, 2, 3, 4, 5));
    const html = decode(render("en"));
    expect([1, 2, 3, 4, 5].map((n) => state(html, n as ButtonId))).toEqual(["done", "done", "done", "done", "done"]);
    expect(html).toContain("Next: Your goal, clear and grounded");
  });

  it("dial · a fresh chain: the dial names the one next move and says nothing is in hand yet", () => {
    stubStorage();
    const html = decode(render("en"));
    expect(html).toMatch(/data-testid="console-dial" data-current="1" data-done="0"/);
    expect(html).toContain("Lap 1 · 0 of 5");
    expect(html).toContain("Your next move");
    // The serif title carries the label of the station the needle points at.
    expect(html).toMatch(/data-testid="console-dial-title"[^>]*>Your goal, clear and grounded</);
  });

  it("dial · two cards in hand: the needle moves to station 3 and the caption follows", () => {
    stubStorage();
    writeChain("u1", chainWith(1, 2));
    const html = decode(render("en"));
    expect(html).toMatch(/data-testid="console-dial" data-current="3" data-done="2"/);
    expect(html).toContain("Lap 1 · 2 of 5");
    expect(html).toMatch(/data-testid="console-dial-title"[^>]*>Your goal, version 2</);
    // One shape per state, so colour is never the only signal.
    expect((html.match(/data-station-state="done"/g) ?? []).length).toBe(2);
    expect((html.match(/data-station-state="current"/g) ?? []).length).toBe(1);
    expect((html.match(/data-station-state="closed"/g) ?? []).length).toBe(2);
  });

  it("dial · all five cards: the lap is whole and says where the survivor goes; the dial adds five doors, no more", () => {
    stubStorage();
    writeChain("u1", chainWith(1, 2, 3, 4, 5));
    const html = decode(render("en"));
    expect(html).toContain("The lap is whole");
    expect(html).toContain("What survived goes back to the start.");
    expect(html).toContain("Lap 1 · 5 of 5");
  });

  it("dial · en, es and ru all have the caption words, and the dial is hidden from assistive tech (the caption and the list say it)", () => {
    stubStorage();
    for (const language of ["en", "es", "ru"] as const) {
      const html = decode(render(language));
      expect(html).toContain(lookup(locales(language), "yourAiConsole.dial.nextMove"));
      expect(html).toMatch(/<svg[^>]*aria-hidden="true"[^>]*data-testid="console-dial-ring"|<svg[^>]*data-testid="console-dial-ring"[^>]*aria-hidden="true"/);
    }
  });

  it("another player on the same browser sees a fresh chain", () => {
    stubStorage();
    writeChain("u1", chainWith(1, 2));
    expect(state(render("en", "u2"), 2)).toBe("locked");
  });
});
