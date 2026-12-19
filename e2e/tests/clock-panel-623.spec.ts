import { expect, test, type Page } from "@playwright/test";

/**
 * Biologic clock geometry after #614 / #623, updated for #652 (the text panel is gone; under the dial sits the «Open Equilibrium →» door).
 * Spec docs/specs/equilibrium/biologic_clock_rings_spec.md. Guest view, no sign-in. Sizes: 390×844, 1024×1366, 1920×1200.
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

    for (const view of [1, 3] as const) {
      test(`/equilibrium view ${view}: no text panel, the door is fully below the dial, the whole dial is on screen`, async ({ page }) => {
        await page.goto("/equilibrium", { waitUntil: "load" });
        await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 20_000 });
        if (view === 3) await tapDial(page);
        await expect(page.locator(".bio-clock")).toHaveAttribute("data-view", String(view));
        await expect(page.locator(".bio-clock__readout")).toHaveCount(0);
        await page.waitForTimeout(400);
        const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
        const door = (await page.locator(".bio-clock__door").boundingBox())!;
        expect(door.y, "the door starts at or below the dial's bottom edge").toBeGreaterThanOrEqual(dial.y + dial.height);
        expect(door.height, "door >= 44 px").toBeGreaterThanOrEqual(44);
        expect(dial.y, "dial top on screen").toBeGreaterThanOrEqual(0);
        expect(door.y + door.height, "door bottom on screen").toBeLessThanOrEqual(size.height);
        // nothing of the door lies over the dial's lowest edge: the point at the dial's bottom is the dial, not the door
        const covered = await page.evaluate(
          ({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".bio-clock__door"),
          { x: dial.x + dial.width / 2, y: dial.y + dial.height - 4 },
        );
        expect(covered).toBe(false);
      });
    }

    test("/village: the crown, shadow included, keeps at least 8 px from the right edge in both views", async ({ page }) => {
      await page.goto("/village", { waitUntil: "load" });
      await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 20_000 });
      for (const view of [1, 3]) {
        if (view === 3) await tapDial(page);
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
