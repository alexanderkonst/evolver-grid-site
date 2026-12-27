import { expect, test } from "@playwright/test";

/**
 * #951 (row 8e fix, review P2 of #950): on a phone the place pins of a new village's map are not tappable
 * (Village.css sets `.vl-pin__link { pointer-events: none }` at ≤767px), so the places list is the menu there.
 *
 *   1  phone 390x844: every place in the list opens its own address; each row is at least 44px tall
 *   2  desktop 1440x900: the list stays hidden and the pins are the links (nothing changed)
 */

const KEY = "evolver.villages.v1";
/**
 * The five places of a new village and where each leads for a guest (empty save). Row 8e judge fix 6: a place that is closed on the
 * main map stays closed here, a pin and a list row with no address. Home, Co-working and Workshop wait for a saved top talent, mission
 * or triad; the Academy and My AI are open to everyone. My AI is a page of its own (`/game/your-ai`), not `/village/oracle`.
 * The place key sits on the link itself (`a[data-place]`), in the pin and in the list.
 */
const PLACES: { key: string; href: string | null; url: RegExp }[] = [
  { key: "house", href: null, url: /^$/ },
  { key: "oracle", href: "/game/your-ai", url: /\/game\/your-ai(\?|$)/ },
  { key: "coworking", href: null, url: /^$/ },
  { key: "academy", href: "/village/academy", url: /\/village\/academy(\?|$)/ },
  { key: "workshop", href: null, url: /^$/ },
];

/** Until the save loads every place draws open; then the closed ones swap their link for a plain, aria-disabled row. Wait for that. */
async function settled(page: import("@playwright/test").Page) {
  const closed = PLACES.filter((p) => p.href === null).length;
  await expect(page.getByTestId("village-of-list").locator('li[data-place-state="closed"]')).toHaveCount(closed);
}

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
    const list = page.getByTestId("village-of-list");
    await settled(page);
    await expect(list.locator("a[data-place]")).toHaveCount(PLACES.length);
    for (const { key, href, url } of PLACES) {
      const link = list.locator(`a[data-place="${key}"]`);
      await link.scrollIntoViewIfNeeded();
      const box = (await link.boundingBox())!;
      expect(box.height, `${key} row height`).toBeGreaterThanOrEqual(44);
      expect(box.width, `${key} row width`).toBeGreaterThanOrEqual(44);
      if (href === null) {
        // closed: the row says so and goes nowhere
        await expect(link).toHaveAttribute("aria-disabled", "true");
        await expect(link).not.toHaveAttribute("href", /.*/);
        continue;
      }
      await expect(link).toHaveAttribute("href", href);
      await link.click();
      await expect(page).toHaveURL(url);
      await page.goBack();
      await expect(page.getByTestId("village-of")).toBeVisible();
      await settled(page);
    }
    expect(await page.evaluate((k) => window.localStorage.getItem(k) !== null, KEY)).toBe(true);
  });
});

test.describe("village of · desktop 1440x900", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("2: the list is hidden, the pins are the links", async ({ page }) => {
    await createVillage(page);
    await expect(page.getByTestId("village-of-list")).toBeHidden();
    await settled(page);
    for (const { key, href } of PLACES) {
      const pin = page.locator(`.vl-pin a.vl-pin__link[data-place="${key}"]`);
      if (href === null) {
        await expect(pin).toHaveAttribute("aria-disabled", "true");
        await expect(pin).not.toHaveAttribute("href", /.*/);
      } else {
        await expect(pin).toHaveAttribute("href", href);
      }
    }
  });
});
