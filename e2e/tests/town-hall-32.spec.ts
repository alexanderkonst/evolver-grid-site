import { expect, test, type Page } from "@playwright/test";
import { openGuest } from "../helpers/guest";

/**
 * Row 32 slice 3 (docs/tasks/R32.md): the open Town Hall and its honest, opt-in Hall of Fame empty state.
 * Guest view writes nothing (helpers/guest.ts).
 */
const PATH = "/village/town-hall";
const LEGACY_PATH = "/village/town-hall/hall-of-fame";
const LANGS = [
  {
    lang: "ru",
    prefix: "/ru",
    title: "Ратуша",
    subtitle: "Зал славы",
    empty: "Пока никого не отметили. Здесь будут сдвиги, которыми игроки решат поделиться, самые новые сверху.",
    chip: "Только по желанию",
  },
  {
    lang: "en",
    prefix: "",
    title: "Town Hall",
    subtitle: "Hall of Fame",
    empty: "No one has been honoured yet. The Hall of Fame will list shifts that players choose to share, newest first.",
    chip: "Opt-in only",
  },
  {
    lang: "es",
    prefix: "/es",
    title: "Ayuntamiento",
    subtitle: "Salón de la Fama",
    empty: "Todavía no se ha honrado a nadie. Aquí aparecerán los cambios que los jugadores decidan compartir, los más recientes primero.",
    chip: "Solo si quieres",
  },
] as const;
const WIDTHS = [
  { w: 360, h: 780 },
  { w: 390, h: 844 },
  { w: 1366, h: 768 },
];

async function open(page: Page, prefix: string, path = PATH) {
  const res = await page.goto(`${prefix}${path}`, { waitUntil: "load" });
  expect(res?.status()).toBeLessThan(400);
  await expect(page.getByTestId("town-hall")).toBeVisible({ timeout: 20_000 });
}

for (const { w, h } of WIDTHS) {
  for (const L of LANGS) {
    test(`${w}px · ${L.lang}: title, subtitle, honest empty state, chip and back link`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await open(page, L.prefix);
      await expect(page.getByRole("heading", { level: 1, name: L.title, exact: true })).toBeVisible();
      await expect(page.getByText(L.subtitle, { exact: true })).toBeVisible();
      await expect(page.getByTestId("town-hall-empty")).toHaveText(L.empty);
      await expect(page.getByTestId("town-hall-opt-in")).toHaveText(L.chip);
      await expect(page.getByTestId("town-hall-entry")).toHaveCount(0);
      await expect(page.getByTestId("town-hall-back")).toHaveAttribute("href", `${L.prefix}/village`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, "horizontal overflow").toBeLessThanOrEqual(0);
    });
  }
}

test.describe("village list link · phone 390x844", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the existing Hall of Fame text link reaches the new page", async ({ page }) => {
    await openGuest(page, "/village");
    const link = page.getByTestId("village-hall-of-fame-link");
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeVisible();
    const box = (await link.boundingBox())!;
    expect(box.height).toBeGreaterThanOrEqual(44);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${PATH}$`));
    await expect(page.getByRole("heading", { level: 1, name: "Town Hall", exact: true })).toBeVisible();
  });
});

test("the slice 1 URL redirects to the Town Hall page", async ({ page }) => {
  await open(page, "", LEGACY_PATH);
  await expect(page).toHaveURL(new RegExp(`${PATH}$`));
});
