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

test.describe("/village: the «Open Equilibrium →» pill is fully below the dial, in both views (item 5)", () => {
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    test(`${width}×${height}: dial-only and expanded`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await open(page, "/village");
      for (const view of ["1", "3"]) {
        if (view === "3") {
          await page.locator(".bio-clock__dial").click({ position: { x: 100, y: 100 }, force: true });
          await expect(page.locator(".bio-clock")).toHaveAttribute("data-view", "3");
        }
        await expect(page.locator(".bio-clock")).toHaveAttribute("data-view", view);
        await page.waitForTimeout(300);
        const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
        const door = (await page.locator(".bio-clock__door").boundingBox())!;
        expect(door.y - (dial.y + dial.height), `view ${view}: gap between the dial's outer edge and the pill`).toBeGreaterThanOrEqual(8);
        // the dial's lowest point is the dial, not the pill
        const hitsDoor = await page.evaluate(
          ({ x, y }) => !!document.elementFromPoint(x, y)?.closest(".bio-clock__door"),
          { x: dial.x + dial.width / 2, y: dial.y + dial.height - 4 },
        );
        expect(hitsDoor, `view ${view}: nothing of the pill lies over the dial`).toBe(false);
      }
    });
  }
});

test.describe("/equilibrium: a tap on empty stage space cycles the background A → B → C → A (item 4)", () => {
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    test(`${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript(() => window.localStorage.setItem("bioclock-stage-bg", "A"));
      await open(page, "/equilibrium");
      const bg = () => page.locator(".clock-stage").getAttribute("data-bg");
      const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
      const box = (await page.locator(".bio-clock").boundingBox())!;
      // a point inside .bio-clock's box that is not on the disc: the dial square's corner
      const corner = { x: dial.x + 3, y: dial.y + 3 };
      expect(corner.x).toBeGreaterThanOrEqual(box.x);
      expect(await bg()).toBe("A");
      await page.mouse.click(corner.x, corner.y);
      await expect.poll(bg).toBe("B");
      await page.mouse.click(corner.x, corner.y);
      await expect.poll(bg).toBe("C");
      await page.mouse.click(corner.x, corner.y);
      await expect.poll(bg).toBe("A");
      // the disc is the dial's: a tap in its middle toggles the view and leaves the background alone
      await page.mouse.click(dial.x + dial.width / 2, dial.y + dial.height / 2);
      await page.waitForTimeout(300);
      expect(await bg()).toBe("A");
      await expect(page.locator(".bio-clock")).toHaveAttribute("data-view", "3");
    });
  }
});
