import { expect, test, type Page } from "@playwright/test";

/**
 * /equilibrium clock stage after issue #626 (spec docs/specs/equilibrium/biologic_clock_rings_spec.md, «Live bugs after #625»).
 * Guest view, no sign-in. The dial fits the stage with the menu open or folded; no empty second panel; the menu chevron folds it back;
 * the decided week words; the panel under the dial; no «day / day» pair.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-stage-626.spec.ts
 */

const SIZES = [
  { width: 1280, height: 800, menus: ["folded", "open"] },
  { width: 1440, height: 900, menus: ["folded", "open"] },
  { width: 1920, height: 1200, menus: ["folded", "open"] },
  { width: 1024, height: 1366, menus: ["folded", "open"] },
  { width: 390, height: 844, menus: ["phone"] },
] as const;

const DECIDED = ["Envisioning", "Action", "Clarity & comms", "Expansion", "Fun & beauty", "Structure", "Renewal"];

const tapDial = (page: Page) => page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
const open = async (page: Page) => {
  await page.goto("/equilibrium", { waitUntil: "load" });
  await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 20_000 });
  await page.waitForTimeout(500);
};
const box = async (page: Page, selector: string) => (await page.locator(selector).first().boundingBox())!;

for (const size of SIZES) {
  for (const menu of size.menus) {
    test.describe(`${size.width}×${size.height}, menu ${menu}`, () => {
      test.use({ viewport: { width: size.width, height: size.height } });

      for (const view of [1, 2, 3] as const) {
        test(`view ${view}: the whole dial is inside the stage and on screen, centred; no second panel`, async ({ page }) => {
          await open(page);
          if (menu === "open") {
            await page.locator('[data-seam="rail"]').click();
            await page.waitForTimeout(400);
          }
          for (let i = 1; i < view; i++) await tapDial(page);
          await page.waitForTimeout(400);
          const stage = await box(page, ".clock-stage");
          const dial = await box(page, ".bio-clock__stage");
          expect(dial.x, "dial left").toBeGreaterThanOrEqual(stage.x - 0.5);
          expect(dial.x + dial.width, "dial right").toBeLessThanOrEqual(stage.x + stage.width + 0.5);
          expect(dial.y, "dial top").toBeGreaterThanOrEqual(0);
          expect(dial.y + dial.height, "dial bottom").toBeLessThanOrEqual(size.height);
          expect(Math.abs(dial.x + dial.width / 2 - (stage.x + stage.width / 2)), "centred").toBeLessThanOrEqual(3);
          // the crown sticks out of the dial's right edge and stays on screen
          const crown = await box(page, ".bio-clock__crown-head");
          expect(crown.x + crown.width, "crown on screen").toBeLessThanOrEqual(size.width);
          // no empty second panel: its wrapper is 0 wide and there is no expand strip for it
          expect(await page.evaluate(() => document.querySelector('[data-pane="2"]')?.getBoundingClientRect().width ?? 0)).toBe(0);
          await expect(page.locator('[data-seam="sections"]')).toHaveCount(0);
          if (view > 1) {
            const panel = await box(page, ".bio-clock__readout");
            expect(panel.y, "the panel starts at or below the dial").toBeGreaterThanOrEqual(dial.y + dial.height);
            expect(panel.y + panel.height, "panel bottom on screen").toBeLessThanOrEqual(size.height);
          }
        });
      }
    });
  }
}

test.describe("the menu chevron (desktop)", () => {
  test.use({ viewport: { width: 1280, height: 800 } });
  test("a second click folds the menu back, and every click leaves one chevron", async ({ page }) => {
    await open(page);
    const stageLeft = async () => Math.round((await box(page, ".clock-stage")).x);
    const folded = await stageLeft();
    for (let i = 0; i < 3; i++) {
      await expect(page.locator("[data-seam]:not([data-seam='drawer'])")).toHaveCount(1);
      await page.locator('[data-seam="rail"]').click();
      await page.waitForTimeout(350);
      const opened = (await stageLeft()) > folded + 100; // the menu pushes the stage right by ~200 px
      expect(opened, `after click ${i + 1} the menu is ${i % 2 === 0 ? "open" : "folded"}`).toBe(i % 2 === 0);
    }
  });
});

test.describe("words and labels", () => {
  test.use({ viewport: { width: 1440, height: 900 } });
  test("today's week word is one of the decided words, in the centre and on the card; never «threshold»", async ({ page }) => {
    await open(page);
    await tapDial(page);
    await expect(page.locator(".bio-clock__readout")).toBeVisible();
    const card = (await page.locator(".bio-clock__block", { hasText: /^WEEK/i }).locator(".bio-clock__name").first().textContent())!.trim();
    expect(DECIDED).toContain(card);
    const centre = await page.locator('[data-ring="centre"] text').allTextContents();
    expect(centre.map((t) => t.trim())).toContain(card);
    expect((await page.locator(".clock-stage").textContent())!.toLowerCase()).not.toContain("threshold");
    const around = (await page.locator(".bio-clock__block", { hasText: /^WEEK/i }).locator(".bio-clock__around").textContent())!;
    const named = around.match(/before (.+) · next (.+), tomorrow/);
    expect(named, around).not.toBeNull();
    expect(DECIDED).toContain(named![1]);
    expect(DECIDED).toContain(named![2]);
  });

  test("view 3: the Day label never repeats its word («day / day»)", async ({ page }) => {
    await open(page);
    await tapDial(page);
    await tapDial(page);
    await page.waitForTimeout(300);
    const day = page.locator('[data-plasma-label="day"] text');
    const lines = (await day.allTextContents()).map((t) => t.trim());
    expect(new Set(lines).size, lines.join(" / ")).toBe(lines.length);
  });
});
