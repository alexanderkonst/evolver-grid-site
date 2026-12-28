import { expect as baseExpect, type Locator, type Page } from "@playwright/test";
import { expect, openGuest, shot, test } from "../helpers/guest";

/**
 * Row 32 slices 2–4 + judge fix (2026-12-28): the Town Hall on the Village map is a painted building on the hill behind the
 * main compound, and the building itself is the door.
 *
 * Contract (rule 11): Когда игрок смотрит на карту деревни · Было: мог видеть здание, но нажать можно было только на пин
 * на башне ниже · Стало: могу нажать на само нарисованное здание на холме и попасть на страницу Ратуши.
 *
 *   1  at 360, 390 and 1366 px the painted building is a link on screen, named «Town Hall» / «Ратуша» / «Ayuntamiento»
 *   2  its tap box is at least 44 × 44
 *   3  on the desktop the «Town Hall» pin sits inside the building's box (not on the compound's tower below it)
 *   4  a tap on the building opens the Town Hall page, in the reader's language
 *
 * Guest view writes nothing (helpers/guest.ts). Not run in the judge-fix PR (no browser in that job): run it before merge.
 */

const SIZES = [
  { name: "360", viewport: { width: 360, height: 780 }, phone: true },
  { name: "390", viewport: { width: 390, height: 844 }, phone: true },
  { name: "1366", viewport: { width: 1366, height: 768 }, phone: false },
] as const;

const LANGS = [
  { code: "en", prefix: "", name: "Town Hall", title: "Town Hall" },
  { code: "ru", prefix: "/ru", name: "Ратуша", title: "Ратуша" },
  { code: "es", prefix: "/es", name: "Ayuntamiento", title: "Ayuntamiento" },
] as const;

const HALL = "/village/town-hall";

const building = (page: Page): Locator => page.getByTestId("town-hall-building-link");

for (const size of SIZES) {
  for (const lang of LANGS) {
    test.describe(`town hall building · ${lang.code} · ${size.name}`, () => {
      test.use({ viewport: size.viewport, hasTouch: size.phone });

      test("the painted building is a named link with a 44 px tap box", async ({ page }, info) => {
        await openGuest(page, `${lang.prefix}/village`);
        // The desktop map drifts slowly (`.vl-drift`), so only check visibility, never «stable».
        await baseExpect(building(page)).toBeVisible({ timeout: 25_000 });
        await expect(building(page)).toHaveAccessibleName(lang.name);
        await expect(building(page)).toHaveAttribute("href", `${lang.prefix}${HALL}`);
        const b = (await building(page).boundingBox())!;
        expect(b.height, "the tap box is at least 44 px high").toBeGreaterThanOrEqual(44);
        expect(b.width, "the tap box is at least 44 px wide").toBeGreaterThanOrEqual(44);
        await shot(page, info, `town-hall-building-${lang.code}-${size.name}`);
      });

      if (!size.phone) {
        test("the pin sits on the building", async ({ page }) => {
          await openGuest(page, `${lang.prefix}/village`);
          await baseExpect(building(page)).toBeVisible({ timeout: 25_000 });
          const pin = page.locator(`a.vl-pin__link[href="${lang.prefix}${HALL}"]`);
          await baseExpect(pin).toBeVisible();
          const dot = (await pin.locator(".vl-dot").boundingBox())!;
          const box = (await building(page).boundingBox())!;
          const cx = dot.x + dot.width / 2;
          const cy = dot.y + dot.height / 2;
          expect(cx, "the pin dot is inside the building box (x)").toBeGreaterThan(box.x);
          expect(cx).toBeLessThan(box.x + box.width);
          expect(cy, "the pin dot is inside the building box (y)").toBeGreaterThan(box.y);
          expect(cy).toBeLessThan(box.y + box.height);
        });
      }

      test("a tap on the building opens the Town Hall page", async ({ page }) => {
        await openGuest(page, `${lang.prefix}/village`);
        await baseExpect(building(page)).toBeVisible({ timeout: 25_000 });
        await building(page).click({ force: true });
        await page.waitForURL(new RegExp(`${lang.prefix}${HALL}$`), { timeout: 20_000 });
        await expect(page.locator("#town-hall-title")).toContainText(lang.title);
      });
    });
  }
}
