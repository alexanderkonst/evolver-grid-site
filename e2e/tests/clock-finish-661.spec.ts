import { expect, test, type Page } from "@playwright/test";

/**
 * Biologic clock, issue #661 (spec docs/specs/equilibrium/biologic_clock_rings_spec.md, «Finish fixes after the live check»), items 4 and 5.
 * Guest view, no sign-in.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-finish-661.spec.ts
 */

const open = async (page: Page, path: string) => {
  await page.goto(path, { waitUntil: "load" });
  await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 25_000 });
  await page.waitForTimeout(600);
};

test.describe("/village: the open icon (L-17, Clock E; it replaced the pill of item 5) sits just outside the rim at 5 o'clock and never covers the dial", () => {
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    test(`${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await open(page, "/village");
      await page.waitForTimeout(300);
      const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
      await expect(page.locator(".bio-clock__door")).toHaveCount(0); // the pill is gone
      const dot = (await page.locator(".bio-clock__open-dot").boundingBox())!;
      const R = dial.width / 2;
      const cx = dial.x + R;
      const cy = dial.y + R;
      const d = Math.hypot(dot.x + dot.width / 2 - cx, dot.y + dot.height / 2 - cy);
      expect(d - R, "the circle's centre is 18 px beyond the rim").toBeCloseTo(18, 0);
      expect(Math.atan2(dot.x + dot.width / 2 - cx, -(dot.y + dot.height / 2 - cy)) * (180 / Math.PI), "at 5 o'clock = 150° clockwise from 12").toBeCloseTo(150, 0);
      // the dial's lowest point is the dial, not the icon
      const hitsIcon = await page.evaluate(
        ({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".bio-clock__open"),
        { x: cx, y: dial.y + dial.height - 4 },
      );
      expect(hitsIcon, "nothing of the icon lies over the dial's bottom").toBe(false);
    });
  }
});

// Clock D (L-2): the stage background is a picture that follows the dial's theme. It no longer cycles by a tap on empty stage space (#661 item 4): a tap there changes nothing,
// the crown changes the theme, and the picture follows it (Moonlit → B, Wheel → C, Dry → A).
test.describe("/equilibrium: the background picture follows the theme, a tap on empty stage space changes nothing (L-2)", () => {
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    test(`${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(() => window.localStorage.setItem("bioclock-finish", "moonlit"));
      await open(page, "/equilibrium");
      const bg = () => page.locator(".clock-backdrop").getAttribute("data-bg");
      const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
      await expect(page.locator(".bio-clock__open")).toHaveCount(0); // the stage is the full page: no open icon (L-17)
      const box = (await page.locator(".bio-clock").boundingBox())!;
      const empty = { x: box.x + 6, y: dial.y + dial.height + 6 }; // empty stage space under the dial's square
      expect(empty.y, "below the dial's square").toBeGreaterThan(dial.y + dial.height);
      expect(await bg()).toBe("B");
      await page.mouse.click(empty.x, empty.y);
      expect(await bg(), "a tap on empty stage space leaves the picture alone").toBe("B");
      // the crown: Moonlit → Wheel → Dry → Moonlit, the picture B → C → A → B
      const crown = (await page.locator(".bio-clock__crown-hit").boundingBox())!;
      for (const want of ["C", "A", "B"]) {
        await page.mouse.click(crown.x + crown.width / 2, crown.y + crown.height / 2);
        await expect.poll(bg).toBe(want);
      }
      // the dial is its whole square (clock-redo-656 taps its corner): a tap there is the dial's own and leaves the picture alone
      await page.mouse.click(dial.x + 8, dial.y + 8);
      expect(await bg()).toBe("B");
    });
  }
});
