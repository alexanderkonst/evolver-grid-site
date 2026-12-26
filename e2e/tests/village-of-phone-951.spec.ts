import { expect, test } from "@playwright/test";

/**
 * #951 (row 8e fix, review P2 of #950): on a phone the place pins of a new village's map are not tappable
 * (Village.css sets `.vl-pin__link { pointer-events: none }` at ≤767px), so the places list is the menu there.
 *
 *   1  phone 390x844: every place in the list opens its own address; each row is at least 44px tall
 *   2  desktop 1440x900: the list stays hidden and the pins are the links (nothing changed)
 */

const KEY = "evolver.villages.v1";
const PLACES = ["house", "oracle", "coworking", "academy", "workshop"];

async function createVillage(page: import("@playwright/test").Page) {
  await page.goto("/village/of");
  await page.getByLabel("Village name").fill("North Slope");
  await page.getByRole("button", { name: "Create the village" }).click();
  await expect(page.getByTestId("village-of")).toBeVisible();
}

test.describe("village of · phone 390x844", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("1: each place in the list opens its own address, rows ≥ 44px", async ({ page }) => {
    await createVillage(page);
    const rows = page.getByTestId("village-of-list").getByRole("link");
    await expect(rows).toHaveCount(PLACES.length);
    for (const key of PLACES) {
      const link = page.getByTestId("village-of-list").locator(`li[data-place="${key}"] a`);
      await expect(link).toHaveAttribute("href", `/village/${key}`);
      await link.scrollIntoViewIfNeeded();
      const box = (await link.boundingBox())!;
      expect(box.height, `${key} row height`).toBeGreaterThanOrEqual(44);
      expect(box.width, `${key} row width`).toBeGreaterThanOrEqual(44);
      await link.click();
      // The Oracle is an instrument, not a page: the Village's own route sends /village/oracle to /village (Village.tsx).
      await expect(page).toHaveURL(new RegExp(key === "oracle" ? "/village(\\?|$)" : `/village/${key}(\\?|$)`));
      await page.goBack();
      await expect(page.getByTestId("village-of")).toBeVisible();
    }
    expect(await page.evaluate((k) => window.localStorage.getItem(k) !== null, KEY)).toBe(true);
  });
});

test.describe("village of · desktop 1440x900", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("2: the list is hidden, the pins are the links", async ({ page }) => {
    await createVillage(page);
    await expect(page.getByTestId("village-of-list")).toBeHidden();
    for (const key of PLACES) {
      await expect(page.locator(`.vl-pin[data-place="${key}"] a.vl-pin__link`)).toHaveAttribute("href", `/village/${key}`);
    }
  });
});
