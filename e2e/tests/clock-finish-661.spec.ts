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

test.describe("/village: the «Open Equilibrium →» pill is fully below the dial (item 5; one view since Clock B, L-11)", () => {
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    test(`${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await open(page, "/village");
      await page.waitForTimeout(300);
      const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
      const door = (await page.locator(".bio-clock__door").boundingBox())!;
      expect(door.y - (dial.y + dial.height), "gap between the dial's outer edge and the pill").toBeGreaterThanOrEqual(8);
      // the dial's lowest point is the dial, not the pill
      const hitsDoor = await page.evaluate(
        ({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".bio-clock__door"),
        { x: dial.x + dial.width / 2, y: dial.y + dial.height - 4 },
      );
      expect(hitsDoor, "nothing of the pill lies over the dial").toBe(false);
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
      const door = (await page.locator(".bio-clock__door").boundingBox())!;
      const box = (await page.locator(".bio-clock").boundingBox())!;
      const empty = { x: (box.x + door.x) / 2, y: door.y + door.height / 2 };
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
