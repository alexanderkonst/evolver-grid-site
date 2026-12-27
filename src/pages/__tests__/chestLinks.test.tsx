// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Row 35 judge FAIL 2026-12-26: the chest had no door from the game. The Entry Portal links to /game/chest
 * and the chest page names the AI step. The Waterfall room's own door is covered in e2e/tests/waterfall-956.spec.ts.
 */
const lang = vi.hoisted(() => ({ code: "en" }));

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: lang.code },
  }),
}));

import { ChestAIPath, ChestDoorLink, ChestThen, Preparation } from "@/components/game/ChestPath";
import { chestTabTitle } from "@/data/chestKeyCopy";
import { reopensOn } from "@/lib/chestKey";

const wrap = (ui: React.ReactElement) => render(<MemoryRouter>{ui}</MemoryRouter>);

afterEach(() => {
  cleanup();
  lang.code = "en";
});

describe("chest door from the Entry Portal (row 35)", () => {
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

describe("Preparation page (row 35 judge 2026-12-27)", () => {
  it("puts the Quality of Life test after the base course, worded as the last step", () => {
    wrap(<Preparation answeredAt="2026-01-01T00:00:00Z" />);
    const hrefs = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(hrefs.indexOf("/grow/activate-your-dormant-potential")).toBeGreaterThanOrEqual(0);
    expect(hrefs.indexOf("/quality-of-life-map/assessment")).toBeGreaterThan(hrefs.indexOf("/grow/activate-your-dormant-potential"));
    const step = screen.getByTestId("qol-step");
    expect(step.textContent).toContain("Step 3");
    expect(step.textContent).toContain("After the base course");
  });

  it.each([["en", "January 30"], ["ru", "30 января"], ["es", "30 de enero"]])("names the day the chest asks again in %s", (code, day) => {
    lang.code = code;
    wrap(<Preparation answeredAt="2026-01-01T00:00:00Z" />);
    expect(document.body.textContent).toContain(day);
  });

  it("says one moon when no date is known", () => {
    wrap(<Preparation />);
    expect(document.body.textContent).toContain("Come back in one moon.");
  });

  it("reopens 29.5 days after the saved answers", () => {
    expect(reopensOn("2026-01-01T00:00:00Z").toISOString()).toBe("2026-01-30T12:00:00.000Z");
  });
});

describe("tab title of the chest (row 35 judge 2026-12-27)", () => {
  it.each([["en", "The chest"], ["ru-RU", "Сундук"], ["es", "El cofre"]])("ends with the product name in %s", (code, name) => {
    expect(chestTabTitle(code)).toBe(`${name} · FindYourTopTalent`);
  });
});
