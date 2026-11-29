import { expect, test, type Page } from "@playwright/test";

/**
 * Biologic clock leftovers after #614 (issue #623; spec docs/specs/equilibrium/biologic_clock_rings_spec.md, «Walk-through point fixes»).
 * Guest view, no sign-in. Fixed sizes from the issue: 390×844, 1024×1366, 1920×1200.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-panel-623.spec.ts
 */

const SIZES = [
  { width: 390, height: 844 },
  { width: 1024, height: 1366 },
  { width: 1920, height: 1200 },
] as const;

const tapDial = (page: Page) => page.locator(".bio-clock__dial").first().click({ force: true });

for (const size of SIZES) {
  test.describe(`${size.width}×${size.height}`, () => {
    test.use({ viewport: size });

    for (const view of [2, 3] as const) {
      test(`/equilibrium view ${view}: the panel is fully below the dial and the whole dial is on screen`, async ({ page }) => {
        await page.goto("/equilibrium", { waitUntil: "load" });
        await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 20_000 });
        for (let i = 1; i < view; i++) await tapDial(page);
        await expect(page.locator(".bio-clock__readout")).toBeVisible();
        await page.waitForTimeout(400);
        const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
        const panel = (await page.locator(".bio-clock__readout").boundingBox())!;
        expect(panel.y, "the panel starts at or below the dial's bottom edge").toBeGreaterThanOrEqual(dial.y + dial.height);
        expect(dial.y, "dial top on screen").toBeGreaterThanOrEqual(0);
        expect(panel.y + panel.height, "panel bottom on screen").toBeLessThanOrEqual(size.height);
        // nothing at the dial's bottom (lower ring band, bottom moon discs) is under the panel: the point just above the panel is the dial, not the panel
        const covered = await page.evaluate(
          ({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".bio-clock__readout"),
          { x: dial.x + dial.width / 2, y: dial.y + dial.height - 4 },
        );
        expect(covered).toBe(false);
      });
    }

    test("/village: the crown, shadow included, keeps at least 8 px from the right edge in every view", async ({ page }) => {
      await page.goto("/village", { waitUntil: "load" });
      await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 20_000 });
      for (let view = 1; view <= 3; view++) {
        if (view > 1) await tapDial(page);
        await page.waitForTimeout(300);
        const gap = await page.evaluate(() => {
          const parts = [...document.querySelectorAll(".bio-clock__crown-head, .bio-clock__crown-stem, .bio-clock__crown-shadow")];
          return document.documentElement.clientWidth - Math.max(...parts.map((p) => p.getBoundingClientRect().right));
        });
        expect(gap, `view ${view}`).toBeGreaterThanOrEqual(8);
      }
      // the crown is not shrunk: the dial stays 200 px
      const dialWidth = (await page.locator(".bio-clock__stage").first().boundingBox())!.width;
      expect(dialWidth).toBeGreaterThanOrEqual(200);
    });
  });
}
