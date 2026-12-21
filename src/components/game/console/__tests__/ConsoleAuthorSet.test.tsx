// @vitest-environment jsdom
// Console visual design, slice 6 (authorship mark and My set): docs/specs/console/visual-design-v0.md §6f.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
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
  vi.unstubAllGlobals();
});

const panel = (language = "en") => {
  lang = language;
  return render(<ConsolePanel ownerId="u1" language={language} messages={[]} getPlayerCard={() => null} />);
};
const marks = () => screen.queryAllByTestId("console-author-mark");

describe("Authorship mark (roadmap C2)", () => {
  it("a step with a card in hand names its author; the name comes from the button record", () => {
    writeChain("u1", chainWith(1, 2, 3));
    panel();
    expect(marks()).toHaveLength(3);
    marks().forEach((el) => expect(el.textContent).toBe("Etalon by Evolver"));
  });

  it("a step that is open or locked carries no mark: nothing is said before there is something to credit", () => {
    writeChain("u1", chainWith(1));
    panel();
    expect(marks()).toHaveLength(1);
    expect(within(screen.getByTestId("console-button-2")).queryByTestId("console-author-mark")).toBeNull();
    expect(within(screen.getByTestId("console-button-4")).queryByTestId("console-author-mark")).toBeNull();
  });

  it("a fresh chain shows no mark at all", () => {
    panel();
    expect(marks()).toHaveLength(0);
  });

  it("sits inside the card of its own step, after the card title", () => {
    writeChain("u1", chainWith(1));
    panel();
    const row = screen.getByTestId("console-button-1");
    const title = row.querySelector("h4");
    const mark = within(row).getByTestId("console-author-mark");
    expect(title && title.compareDocumentPosition(mark) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("reads in es and ru; the word etalon stays untranslated, as in the glossary", () => {
    writeChain("u1", chainWith(1));
    panel("es");
    expect(marks()[0].textContent).toBe("Etalon de Evolver");
    cleanup();
    panel("ru");
    expect(marks()[0].textContent).toBe("Эталон: Evolver");
  });

  it("adds no control: no tip, no thanks, no switch (those wait for Sasha's yes on money)", () => {
    writeChain("u1", chainWith(1));
    panel();
    expect(within(screen.getByTestId("console-author-mark")).queryAllByRole("button")).toHaveLength(0);
    expect(screen.queryByText(/tip|thank/i)).toBeNull();
  });
});

describe("My set (roadmap C3)", () => {
  it("is one closed disclosure at the foot of the Console tab, and its list is hidden until it is opened", () => {
    panel();
    const toggle = screen.getByRole("button", { name: "My set" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByTestId("console-set")).toBeNull();
  });

  it("opens to a list of the modules in the Console: name, author, step count, price", () => {
    panel();
    fireEvent.click(screen.getByRole("button", { name: "My set" }));
    expect(screen.getByRole("button", { name: "My set" }).getAttribute("aria-expanded")).toBe("true");
    const items = within(screen.getByTestId("console-set")).getAllByRole("listitem");
    expect(items).toHaveLength(1);
    expect(items[0].textContent).toContain("The Phoenix chain");
    expect(items[0].textContent).toContain("Etalon by Evolver");
    expect(items[0].textContent).toContain("5 steps");
    expect(items[0].textContent).toContain("free");
  });

  it("closes again on a second press", () => {
    panel();
    const toggle = screen.getByRole("button", { name: "My set" });
    fireEvent.click(toggle);
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByTestId("console-set")).toBeNull();
  });

  it("the toggle is a 44 px control and sits after the list of five steps in the tab order", () => {
    panel();
    const toggle = screen.getByRole("button", { name: "My set" });
    expect(toggle.className).toContain("min-h-11");
    const list = screen.getByRole("list", { name: "Console" });
    expect(list.compareDocumentPosition(toggle) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("is read-only: it adds nothing and removes nothing (add and remove need a second module and Sasha's yes)", () => {
    panel();
    fireEvent.click(screen.getByRole("button", { name: "My set" }));
    expect(within(screen.getByTestId("console-set")).queryAllByRole("button")).toHaveLength(0);
  });

  it("reads in es and ru", () => {
    panel("es");
    fireEvent.click(screen.getByRole("button", { name: "Mi conjunto" }));
    expect(screen.getByTestId("console-set").textContent).toContain("La cadena del Fénix");
    cleanup();
    panel("ru");
    fireEvent.click(screen.getByRole("button", { name: "Мой набор" }));
    expect(screen.getByTestId("console-set").textContent).toContain("Цепочка Феникса");
  });

  it("every new key exists in en, es and ru", () => {
    for (const l of ["en", "es", "ru"]) {
      for (const k of ["author.mark", "set.toggle", "set.module.phoenix", "set.steps", "set.free", "set.paid"]) {
        expect(lookup(locales(l), `yourAiConsole.${k}`), `${l} ${k}`).toBeTruthy();
      }
    }
  });
});
