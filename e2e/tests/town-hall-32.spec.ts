import { expect, test, type Page } from "@playwright/test";
import { openGuest } from "../helpers/guest";

/**
 * Row 32 slice 1 (docs/tasks/R32.md): the Town Hall · Hall of Fame page.
 * `/village/town-hall` is already the Town Hall place, so the Hall lives at `/village/town-hall/hall-of-fame`.
 *
 *   1  360 / 390 / 1366 px × RU / EN / ES: the page loads, the title is the row's, the 13 seed entries show newest
 *      first, each in rule 11 form, and nothing spills sideways
 *   2  phone 390: the Village place list carries a text link that opens the page
 *   3  the old Town Hall place still answers at /village/town-hall (the new page did not shadow it)
 *
 * The empty state needs no data to switch off, so it is asserted in src/pages/__tests__/TownHall.test.tsx.
 */
const PATH = "/village/town-hall/hall-of-fame";
const LANGS = [
  { lang: "ru", prefix: "/ru", title: "Ратуша · Зал славы", when: "Когда", was: "Было:", now: "Стало:" },
  { lang: "en", prefix: "", title: "Town Hall · Hall of Fame", when: "When", was: "Was:", now: "Now:" },
  { lang: "es", prefix: "/es", title: "Ayuntamiento · Salón de la Fama", when: "Cuando", was: "Antes:", now: "Ahora:" },
] as const;
const WIDTHS = [
  { w: 360, h: 780 },
  { w: 390, h: 844 },
  { w: 1366, h: 768 },
];
/** Newest first: the judge's PASS times of Register A (shifts-register-2026-12.md §3). */
const ORDER = ["16", "1", "27", "22", "25", "6", "8", "4b", "14", "20", "21", "17", "2c"];

async function open(page: Page, prefix: string) {
  const res = await page.goto(`${prefix}${PATH}`, { waitUntil: "load" });
  expect(res?.status()).toBeLessThan(400);
  await expect(page.getByTestId("town-hall")).toBeVisible({ timeout: 20_000 });
}

for (const { w, h } of WIDTHS) {
  for (const L of LANGS) {
    test(`${w}px · ${L.lang}: title, seed entries newest first, no sideways scroll`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, L.prefix);
      await expect(page.getByRole("heading", { level: 1, name: L.title })).toBeVisible();
      const entries = page.getByTestId("town-hall-entry");
      await expect(entries).toHaveCount(ORDER.length);
      expect(await entries.evaluateAll((els) => els.map((e) => e.getAttribute("data-entry")))).toEqual(ORDER);
      const first = entries.first();
      await expect(first).toContainText(L.when);
      await expect(first).toContainText(L.was);
      await expect(first).toContainText(L.now);
      await expect(page.getByTestId("town-hall-empty")).toHaveCount(0);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "horizontal overflow").toBeLessThanOrEqual(0);
    });
  }
}

test.describe("village list link · phone 390x844", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("2: the place list has a text link to the Hall of Fame", async ({ page }) => {
    await openGuest(page, "/village");
    const link = page.getByTestId("village-hall-of-fame-link");
    await link.scrollIntoViewIfNeeded();
    await expect(link).toHaveAttribute("href", PATH);
    const box = (await link.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${PATH}$`));
    await expect(page.getByRole("heading", { level: 1, name: "Town Hall · Hall of Fame" })).toBeVisible();
  });
});

test("3: /village/town-hall is still the Town Hall place, not the Hall", async ({ page }) => {
  await openGuest(page, "/village/town-hall");
  await expect(page.getByTestId("town-hall")).toHaveCount(0);
});
