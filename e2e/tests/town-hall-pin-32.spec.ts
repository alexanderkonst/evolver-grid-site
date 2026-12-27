import { expect as baseExpect, type Locator, type Page } from "@playwright/test";
import { coveredBy, expect, openGuest, shot, test } from "../helpers/guest";

/**
 * Row 32 slice 2 (issue #1013): the Town Hall pin on the Village map, on the hill behind the main compound.
 *
 * Contract (rule 11): Когда игрок смотрит на карту деревни · Было: мог не знать, что есть Ратуша и Зал славы ·
 * Стало: могу нажать на пин на холме за главным комплексом и попасть на страницу Ратуши.
 *
 *   1  at 360, 390 and 1366 px the pin is on screen, named «Town Hall» / «Ратуша» / «Ayuntamiento»
 *   2  its tap box is at least 44 × 44 and nothing covers it
 *   3  a keyboard focus shows a ring on the label
 *   4  a tap opens the Hall of Fame page (slice 1), in the reader's language
 *
 * Guest view writes nothing (helpers/guest.ts).
 */

const SIZES = [
  { name: "360", viewport: { width: 360, height: 780 }, phone: true },
  { name: "390", viewport: { width: 390, height: 844 }, phone: true },
  { name: "1366", viewport: { width: 1366, height: 768 }, phone: false },
] as const;

const LANGS = [
  { code: "en", prefix: "", name: "Town Hall", title: "Town Hall · Hall of Fame" },
  { code: "ru", prefix: "/ru", name: "Ратуша", title: "Ратуша · Зал славы" },
  { code: "es", prefix: "/es", name: "Ayuntamiento", title: "Ayuntamiento · Salón de la Fama" },
] as const;

const HALL_OF_FAME = "/village/town-hall/hall-of-fame";

const pin = (page: Page): Locator => page.getByTestId("town-hall-pin-link");

/**
 * Bring the pin into view. The desktop map drifts slowly (`.vl-drift`), so Playwright never counts the pin as
 * «stable»: check it is visible and that nothing covers it, then click without waiting for it to settle.
 */
async function reach(page: Page, phone: boolean): Promise<void> {
  // The drift also keeps `scrollIntoViewIfNeeded` waiting for a stable element, so only the phone (no drift) scrolls.
  if (phone) await pin(page).scrollIntoViewIfNeeded();
  await baseExpect(pin(page)).toBeVisible({ timeout: 25_000 });
  baseExpect(await coveredBy(pin(page)), "nothing covers the Town Hall pin").toEqual([]);
}

for (const size of SIZES) {
  for (const lang of LANGS) {
    test.describe(`town hall pin · ${lang.code} · ${size.name}`, () => {
      test.use({ viewport: size.viewport, hasTouch: size.phone });

      test("the pin is on the map, named, 44 px, with a focus ring", async ({ page }, info) => {
        await openGuest(page, `${lang.prefix}/village`);
        await reach(page, size.phone);

        await expect(pin(page)).toHaveAccessibleName(lang.name);
        await expect(pin(page)).toContainText(lang.name);
        await expect(pin(page)).toHaveAttribute("href", `${lang.prefix}${HALL_OF_FAME}`);

        const b = (await pin(page).boundingBox())!;
        expect(b.height, "the tap box is at least 44 px high").toBeGreaterThanOrEqual(44);
        expect(b.width, "the tap box is at least 44 px wide").toBeGreaterThanOrEqual(44);
        const vw = size.viewport.width;
        expect(b.x, "the pin starts inside the screen").toBeGreaterThanOrEqual(0);
        expect(b.x + b.width, "the pin ends inside the screen").toBeLessThanOrEqual(vw);

        // The label stays on screen, and no other tappable pin shares the box (the Waterfall marker is the near one on a phone).
        const label = (await pin(page).locator(".vl-pin__name").boundingBox())!;
        expect(label.x, "the label starts inside the screen").toBeGreaterThanOrEqual(0);
        expect(label.x + label.width, "the label ends inside the screen").toBeLessThanOrEqual(vw);
        const shared = await pin(page).evaluate((el) => {
          const me = el.getBoundingClientRect();
          return [...document.querySelectorAll<HTMLElement>(".vl-pin__link")]
            .filter((o) => o !== el && getComputedStyle(o).pointerEvents !== "none")
            .filter((o) => {
              const r = o.getBoundingClientRect();
              return r.width > 0 && r.left < me.right && r.right > me.left && r.top < me.bottom && r.bottom > me.top;
            })
            .map((o) => o.getAttribute("data-testid") ?? o.textContent ?? "");
        });
        expect(shared, "no other tappable pin overlaps the Town Hall pin").toEqual([]);

        // Keyboard focus: the label gets a visible outline (Village.css `.vl-pin__link:focus-visible .vl-pin__name`).
        await page.keyboard.press("Shift+Tab");
        await pin(page).focus();
        await expect(pin(page)).toBeFocused();
        const outline = await pin(page).locator(".vl-pin__name").evaluate((el) => {
          const s = getComputedStyle(el);
          return { style: s.outlineStyle, width: parseFloat(s.outlineWidth) };
        });
        expect(outline.style, "a focus ring is drawn").not.toBe("none");
        expect(outline.width, "the focus ring has width").toBeGreaterThan(0);

        await shot(page, info, `town-hall-pin-${lang.code}-${size.name}`);
      });

      test("a tap opens the Hall of Fame page", async ({ page }) => {
        await openGuest(page, `${lang.prefix}/village`);
        await reach(page, size.phone);
        await pin(page).click({ force: true });
        await page.waitForURL(new RegExp(`${lang.prefix}${HALL_OF_FAME}$`), { timeout: 20_000 });
        await expect(page.locator("#town-hall-title")).toContainText(lang.title);
      });
    });
  }
}
