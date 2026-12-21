import { expect, type Locator, type Page } from "@playwright/test";

/**
 * The title screen ("/") since the door etalon (Sasha, 2026-12-09 «4-ая – ОНО»; per-language hand word
 * 2026-12-19; src/pages/GameTitle.tsx, GameTitle.css `.gt-door`): in en / ru / es the screen is the picture and
 * one control, START (СТАРТ, INICIO). The menu (New Game, Load Game, About, Code) is hidden until START is
 * pressed, and the h1 «The Game of Being Me» stays in the DOM for readers but is clipped to 1px.
 * Any other language keeps the old screen: «PRESS START» and the menu shown from the first frame.
 */
export const START_NAME = /^(PRESS START|START|СТАРТ|INICIO)$/;

export const startButton = (page: Page): Locator => page.getByRole("button", { name: START_NAME });

/** Press the title's start control, and wait until the menu is open (its first link answers). */
export async function pressStart(page: Page): Promise<void> {
  const start = startButton(page);
  await expect(start, "the title's start control").toBeVisible({ timeout: 20_000 });
  // The control breathes (an opacity pulse), so Playwright's stability check can wait on it: press it by force.
  await start.click({ force: true });
  await expect(page.getByRole("navigation", { name: /Game menu|Welcome back/ }), "the menu opens after START").toBeVisible({ timeout: 10_000 });
}
