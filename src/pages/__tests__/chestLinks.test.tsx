// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Row 35 judge FAIL 2026-12-26: the chest had no door from the game. The Waterfall (the chest's
 * place in the Village) and the Entry Portal link to /game/chest; the chest page names the AI step.
 */
const sheet = vi.hoisted(() => ({
  topTalent: null as string | null,
  uniquenessPhrase: null as string | null,
  isLoading: false,
  get chain() { return [{ id: "find-top-talent", done: !!this.topTalent }]; },
}));
const lang = vi.hoisted(() => ({ code: "en" }));

vi.mock("@/hooks/useCharacterSheet", () => ({ useCharacterSheet: () => sheet }));
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: lang.code },
  }),
}));

import Waterfall from "@/pages/Waterfall";
import { ChestAIPath, ChestDoorLink, ChestThen } from "@/components/game/ChestPath";

const wrap = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

afterEach(() => {
  cleanup();
  sheet.topTalent = null;
  sheet.uniquenessPhrase = null;
  sheet.isLoading = false;
  lang.code = "en";
});

describe("chest door from the village (row 35)", () => {
  it("Waterfall without a Uniqueness sentence leads the open button to /game/chest", () => {
    sheet.topTalent = "Signal-to-Form Forging";
    wrap(<Waterfall />);
    const open = screen.getByRole("link", { name: "village.place.waterfall.open" });
    expect(open.getAttribute("href")).toBe("/game/chest");
  });

  it("Waterfall closed (no top talent saved) still links to the chest", () => {
    wrap(<Waterfall />);
    expect(screen.getByRole("link", { name: "Go to the chest" }).getAttribute("href")).toBe("/game/chest");
  });

  it("Waterfall with a sentence keeps the reveal button", () => {
    sheet.topTalent = "x";
    sheet.uniquenessPhrase = "I am a lamp";
    wrap(<Waterfall />);
    expect(screen.getByRole("button", { name: "village.place.waterfall.open" })).toBeTruthy();
  });

  it.each([
    ["en", "Go to the chest", "chest"],
    ["ru", "К сундуку", "сундук"],
    ["es", "Ir al cofre", "cofre"],
  ])("the Entry Portal door line and link in %s", (code, go, word) => {
    lang.code = code;
    wrap(<ChestDoorLink />);
    expect(screen.getByRole("link", { name: go }).getAttribute("href")).toBe("/game/chest");
    expect(document.body.textContent).toContain(word);
  });
});

describe("AI step on the chest (row 35)", () => {
  it("names the AI step before the test, in every language", () => {
    for (const code of ["en", "ru", "es"]) {
      lang.code = code;
      const { container, unmount } = wrap(<ChestThen />);
      expect(container.textContent?.length).toBeGreaterThan(20);
      unmount();
    }
  });

  it("after the test the AI path carries the talent and returns to the chest", () => {
    wrap(<ChestAIPath mode="guided" talent="Signal-to-Form Forging" />);
    expect(document.body.textContent).toContain("Signal-to-Form Forging");
    expect(screen.getByRole("link", { name: "Update my answers" }).getAttribute("href")).toBe("/game/chest?edit=1");
  });

  it("never uses the closed-door words", () => {
    for (const code of ["en", "ru", "es"]) {
      lang.code = code;
      const { container, unmount } = wrap(<><ChestDoorLink /><ChestThen /></>);
      expect(container.textContent).not.toMatch(/не готов|уровень|фильтр|доступ закрыт|not ready|level|filter|access denied/i);
      unmount();
    }
  });
});
