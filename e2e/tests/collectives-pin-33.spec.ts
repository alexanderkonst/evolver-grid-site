import { expect, test, type Locator } from "@playwright/test";
import en from "../../src/locales/en/common.json" with { type: "json" };
import ru from "../../src/locales/ru/common.json" with { type: "json" };
import es from "../../src/locales/es/common.json" with { type: "json" };

/**
 * Row 33 slice 2 (docs/tasks/R33.md): a pin on the village map opens the Collectives house room.
 * As a guest, at 390 and 1280 px, in RU / EN / ES: the pin is on the map, a tap opens the room,
 * and the room shows the guest empty state with a link to Co-working.
 */
const WIDTHS = [
  { w: 390, h: 844 },
  { w: 1280, h: 800 },
];

/** The map drifts all the time on desktop, so Playwright never sees the pin "stable": hit-test it, then tap its centre. */
const expectOnTop = async (pin: Locator) => {
  const onTop = await pin.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!hit && el.contains(hit);
  });
  expect(onTop, "the pin is the topmost thing at its centre").toBe(true);
};
const tapMoving = (pin: Locator) => pin.click({ force: true });

for (const [locale, { collectiveRoom: room }] of Object.entries({ en, ru, es })) {
  for (const { w, h } of WIDTHS) {
    test(`${w}px · ${locale}: pin opens the Collectives house, guest sees the empty state`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await page.addInitScript((lang) => localStorage.setItem("app-language", lang), locale);
      await page.goto("/village");

      const pin = page.getByTestId("collectives-pin-link");
      await expect(pin).toBeVisible({ timeout: 20_000 });
      await expect(pin).toHaveText(room.pin);
      const box = await pin.boundingBox();
      expect(box && box.x >= 0 && box.x + box.width <= w, "the pin sits inside the viewport").toBe(true);

      // Nothing lies over the pin (the lunar skin's light layer once did), then tap it.
      await expectOnTop(pin);
      await tapMoving(pin);
      await expect(page).toHaveURL(/\/village\/collectives$/);
      await expect(page.getByRole("heading", { name: room.title })).toBeVisible();

      const empty = page.getByTestId("collectives-empty");
      await expect(empty.getByText(room.empty, { exact: true })).toBeVisible();
      await expect(empty.getByRole("link", { name: room.find })).toHaveAttribute("href", "/village/coworking");
      // Judge 2026-12-28: the room shows its three parts even with no collective yet (members, what we build, chat + forum link).
      await expect(page.getByTestId("collectives-members").getByText(room.membersNone, { exact: true })).toBeVisible();
      await expect(page.getByTestId("collectives-build").getByText(room.buildNone, { exact: true })).toBeVisible();
      await expect(page.getByTestId("collectives-chat").getByRole("link", { name: room.forum })).toHaveAttribute("href", "/village/forum");
      // A guest has no collective: no demo members.
      await expect(page.getByText(room.example, { exact: true })).toHaveCount(0);
    });
  }
}

test("Enter on the focused pin opens the room (keyboard)", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/village");
  const pin = page.getByTestId("collectives-pin-link");
  await expect(pin).toBeVisible({ timeout: 20_000 });
  await pin.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/village\/collectives$/);
});
