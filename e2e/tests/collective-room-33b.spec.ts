import { expect, test, type Page } from "@playwright/test";
import en from "../../src/locales/en/common.json" with { type: "json" };
import ru from "../../src/locales/ru/common.json" with { type: "json" };
import es from "../../src/locales/es/common.json" with { type: "json" };
import { signInAsMock } from "../helpers/signedIn";

/**
 * Row 33 slice 3 (issue #1033): the Collectives house page, fixed.
 * At 390 and 1280 px, in RU / EN / ES:
 *   1. one continuous village-night background, top to bottom
 *   2. the village left rail (on the phone: behind the menu button, as on the other places)
 *   3. the demo content wears a visible «Example» chip
 *   4. the tab title is in the player's language
 *   5. a guest's empty state keeps a real Co-working link (an <a>)
 */
const WIDTHS = [
  { w: 390, h: 844 },
  { w: 1280, h: 800 },
];
const LOCALES = { en, ru, es } as const;
const CHIP = { en: "Example", ru: "Пример", es: "Ejemplo" } as const;
const TITLE = { en: "Collectives house", ru: "Дом коллективов", es: "Casa de colectivos" } as const;

const open = async (page: Page, locale: string, w: number, h: number) => {
  await page.setViewportSize({ width: w, height: h });
  await page.addInitScript((lang) => localStorage.setItem("app-language", lang), locale);
  await page.goto("/village/collectives");
};

/**
 * What is painted behind a point: the village night is the body's background image, so a "broken" page is one where an
 * opaque light layer (a light grey wash, a white card-sized block) sits over it. Walks up from the topmost element and
 * returns the luminance (0..1) of every opaque background colour on the way, or [] when nothing opaque covers it.
 */
const opaqueLayersAt = (page: Page, x: number, y: number) =>
  page.evaluate(
    ([px, py]) => {
      const out: number[] = [];
      for (let el = document.elementFromPoint(px, py) as Element | null; el; el = el.parentElement) {
        const m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
        if (!m) continue;
        const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
        if (a > 0.5) out.push((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255);
      }
      return out;
    },
    [x, y],
  );

for (const [locale, { collectiveRoom: room }] of Object.entries(LOCALES)) {
  for (const { w, h } of WIDTHS) {
    test(`${w}px · ${locale}: guest sees the village shell, one background, a real Co-working link, a localized tab`, async ({ page }) => {
      await open(page, locale, w, h);
      await expect(page.getByRole("heading", { name: room.title })).toBeVisible({ timeout: 20_000 });
      expect(room.title).toBe(TITLE[locale as keyof typeof TITLE]);

      // 4. The tab title is the room's name in this language (not the English generic one).
      await expect.poll(() => page.title()).toContain(TITLE[locale as keyof typeof TITLE]);

      // 5. The empty state keeps a Co-working link: an <a> with an href, not plain text.
      const empty = page.getByTestId("collectives-empty");
      await expect(empty.getByText(room.empty, { exact: true })).toBeVisible();
      const link = empty.getByRole("link", { name: room.find });
      await expect(link).toBeVisible();
      expect(await link.evaluate((el) => el.tagName)).toBe("A");
      await expect(link).toHaveAttribute("href", "/game/collaborate/matches");
      // A guest has no collective: no demo members, so no chip either.
      await expect(page.getByTestId("collectives-example-chip")).toHaveCount(0);

      // 1. One continuous background: the village night on the body, with no light layer over it at the top, the middle
      //    or the bottom of the viewport, nor at the foot of the document.
      expect(await page.evaluate(() => getComputedStyle(document.body).backgroundImage), "the village night is painted").not.toBe("none");
      const x = Math.round(w * 0.75);
      for (const at of [6, Math.round(h / 2), h - 6]) {
        const layers = await opaqueLayersAt(page, x, at);
        expect(layers.filter((l) => l > 0.45), `no light layer at y=${at}`).toEqual([]);
      }
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      expect((await opaqueLayersAt(page, x, h - 6)).filter((l) => l > 0.45), "no light layer at the foot of the page").toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(w);

      // 2. The village left rail is on the page (on the phone it opens from the menu button).
      const rail = page.getByRole("navigation", { name: LOCALES[locale as keyof typeof LOCALES].village.railAria });
      if (w < 1024) {
        await page.getByRole("button", { name: LOCALES[locale as keyof typeof LOCALES].shell.menu.open }).click();
      }
      await expect(rail.first()).toBeVisible();
    });

    test(`${w}px · ${locale}: the demo collective wears the «${CHIP[locale as keyof typeof CHIP]}» chip`, async ({ page }) => {
      await signInAsMock(page);
      await open(page, locale, w, h);
      await expect(page.getByRole("heading", { name: room.title })).toBeVisible({ timeout: 20_000 });

      const chip = page.getByTestId("collectives-example-chip");
      await expect(chip).toBeVisible();
      await expect(chip).toHaveText(CHIP[locale as keyof typeof CHIP], { ignoreCase: true });
      expect(room.exampleChip).toBe(CHIP[locale as keyof typeof CHIP]);
      // The chip sits with the demo content it labels.
      const article = page.locator("article").filter({ has: chip });
      await expect(article.getByText(room.example, { exact: true })).toBeVisible();
      await expect(article.getByRole("listitem")).toHaveText(
        [room.maya, room.leo].map(({ name, part }) => `${name} — ${part}`),
      );
      await expect.poll(() => page.title()).toContain(TITLE[locale as keyof typeof TITLE]);
    });
  }
}
