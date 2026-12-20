import { expect, test, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { APPLESEED, mockBackend } from "../helpers/revealMock";

/**
 * #759 (roadmap row 6): the $37 upgrade-shift is one Book card (When / Was / Became) inside the $37 option
 * of the Top Talent offer page, right after the option's first sentence and before its button. The live price
 * and the Stripe link do not change. Backend is mocked (no network, no paid call).
 *
 * Judge pass 2026-12-19 20:50 MST (row 6, FAIL): the card has its own words, so there is one picture per page
 * language (en, ru, es); and both reveal pages are walked at 360 px, the narrowest phone the roadmap names.
 *
 * The $37 option shows on the build path only (`?path=build`, Sasha's 2026-06-10 default flip), and on the guided
 * assessment reveal only after the guest has saved (WP-7b); the second page is walked as a saved (signed-in) player.
 */

const STRIPE_ACTIVATE_LINK = "https://buy.stripe.com/00w6oH7wo21R41XaDedEs0H";
const CARD = "/infographics/book/see-yourself/uniqueness-visibility";
const VARIANT = "/infographics/zone-of-genius/uniqueness-visibility";
const LANGS = [
  { code: "en", prefix: "", src: `${CARD}.png`, alt: /Before: general words about yourself\. After: /, cta: /Leverage your top talent — \$37/ },
  { code: "ru", prefix: "/ru", src: `${VARIANT}.ru.png`, alt: /Было: общие слова о себе\. Стало: /, cta: /\$37/ },
  { code: "es", prefix: "/es", src: `${VARIANT}.es.png`, alt: /Antes: palabras generales sobre ti\. Después: /, cta: /\$37/ },
] as const;

// 360 x 800: the narrowest phone width the judge asked for (the project's own phone is 390 wide).
const PHONE_360 = { width: 360, height: 800 };

async function savedReveal(page: Page) {
  await mockBackend(page);
  // A saved reveal: the snapshot read returns the appleseed (registered last, so it answers first).
  await page.route(/\.supabase\.co\/rest\/v1\/zog_snapshots/, (route) => {
    if (route.request().method() !== "GET") return route.fallback();
    const row = { id: "00000000-0000-0000-0000-0000000000b1", profile_id: "00000000-0000-0000-0000-0000000000a1", appleseed_data: APPLESEED, excalibur_data: null };
    const wantsObject = (route.request().headers()["accept"] ?? "").includes("vnd.pgrst.object");
    return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "0-0/1" }, body: JSON.stringify(wantsObject ? row : [row]) });
  });
}

async function checkOption(page: Page, info: import("@playwright/test").TestInfo, lang: (typeof LANGS)[number], shot: string, option: ReturnType<Page["locator"]>) {
  await option.scrollIntoViewIfNeeded({ timeout: 30_000 });
  const card = option.locator(`img[src$="${lang.src}"]`);
  await expect(card).toBeVisible();
  await expect(card).toHaveAttribute("alt", lang.alt);
  expect(await card.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), "the picture loaded").toBe(1080);
  // Only this language's picture is on the page.
  await expect(option.locator('img[src*="uniqueness-visibility"]')).toHaveCount(1);

  // Order inside the option: first sentence (title), then the card, then the $37 button.
  const order = await option.evaluate((el) => {
    const h3 = el.querySelector("h1, h3");
    const img = el.querySelector('img[src*="uniqueness-visibility"]');
    const a = el.querySelector('a[href^="https://buy.stripe.com"]');
    const before = (x: Node | null, y: Node | null) => !!x && !!y && !!(x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING);
    return { titleThenCard: before(h3, img), cardThenButton: before(img, a) };
  });
  expect(order).toEqual({ titleThenCard: true, cardThenButton: true });

  // Price and Stripe link untouched.
  const buy = option.getByRole("link", { name: lang.cta });
  await expect(buy).toHaveAttribute("href", STRIPE_ACTIVATE_LINK);

  // No sideways scroll at this viewport.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "no horizontal scroll").toBe(true);

  // The card's own text, at the size the player sees it: its width on the page, and the smallest label in page px.
  const shown = await card.evaluate((el: HTMLImageElement) => el.getBoundingClientRect().width);
  info.annotations.push({ type: "card-width", description: `${lang.code}: ${Math.round(shown)} px wide on the page (labels 56 / 36 px of 1080 = ${((56 * shown) / 1080).toFixed(1)} / ${((36 * shown) / 1080).toFixed(1)} px)` });

  await page.waitForTimeout(2500); // the options fade in about a second after the reveal
  const dir = path.join("artifacts", "screenshots", info.project.name);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, shot);
  await option.scrollIntoViewIfNeeded();
  await page.screenshot({ path: file });
  await info.attach(shot.replace(/\.png$/, ""), { path: file, contentType: "image/png" });
}

test.describe("#759 · $37 upgrade-shift card", () => {
  for (const lang of LANGS) {
    test(`AI reveal (/zone-of-genius/appleseed) · ${lang.code} · 360 px · card in its language, between title and button`, async ({ page }, info) => {
      await page.setViewportSize(PHONE_360);
      await savedReveal(page);
      await page.goto(`${lang.prefix}/zone-of-genius/appleseed?path=build`, { waitUntil: "load" });
      await checkOption(page, info, lang, `759-appleseed-${lang.code}-360.png`, page.locator("#activate"));
    });
  }

  test("assessment reveal (/zone-of-genius/assessment/step-4) · saved player · en · 360 px · same option and card", async ({ page }, info) => {
    await page.setViewportSize(PHONE_360);
    await savedReveal(page);
    await page.route(/\/functions\/v1\/generate-zog-snapshot/, (route) =>
      route.fulfill({ status: 200, contentType: "application/json", json: { generatedText: "# Signal-to-Form Forging\n\nI turn a founder's unfinished thoughts into a clear first move.\n" } }),
    );
    // The app's own redirect from the assessment's first step drops `?path=build`, so the stored entry path is set directly.
    await page.addInitScript(() => window.localStorage.setItem("ftt_entry_path", "build"));
    // Walk the guided assessment by taps: ten talents, three of them, the order, then the reveal.
    await page.goto("/zone-of-genius/assessment/step-1", { waitUntil: "load" });
    const cards = page.locator("div.grid > button");
    await expect(cards.first()).toBeVisible({ timeout: 30_000 });
    for (let i = 0; i < 10; i++) await cards.nth(i).click();
    await page.getByRole("button", { name: /continue/i }).last().click();
    await page.waitForURL(/step-2/);
    const top = page.locator("div.grid > button");
    for (let i = 0; i < 3; i++) await top.nth(i).click();
    await page.getByRole("button", { name: /continue/i }).last().click();
    await page.waitForURL(/step-3/);
    await page.getByRole("button", { name: /continue|generate|reveal|see/i }).last().click();
    await page.waitForURL(/step-4/);

    // The reveal opens a congratulation dialog over the page; close it as a player would.
    await page.getByRole("button", { name: "Close dialog" }).click({ timeout: 30_000 });
    const option = page.locator("div.rounded-3xl", { has: page.locator('a[href^="https://buy.stripe.com/00w6oH7wo21R41XaDedEs0H"]') }).last();
    await checkOption(page, info, LANGS[0], "759-step4-en-360.png", option);
  });

  // Judge pass 2026-12-20 (row 6, second FAIL): the card must be where a person reaches the $37 option.
  // The offer page has no build-path gate, so the card shows for everyone, in the page language.
  for (const lang of LANGS) {
    test(`offer page (/activate-top-talent) · ${lang.code} · 360 px · text and card in the page language`, async ({ page }, info) => {
      await page.setViewportSize(PHONE_360);
      await mockBackend(page);
      await page.goto(`${lang.prefix}/activate-top-talent`, { waitUntil: "load" });
      const title = page.locator("h1");
      await expect(title).toBeVisible({ timeout: 30_000 });
      if (lang.code !== "en") {
        // The whole offer text is translated, not only the rail: no English offer sentence left.
        await expect(page.getByText("Monetize Your Top Talent")).toHaveCount(0);
        await expect(page.getByText("Leverage your top talent")).toHaveCount(0);
        await expect(page.getByText("Have a code?")).toHaveCount(0);
      }
      await checkOption(page, info, lang, `759-offer-${lang.code}-360.png`, page.locator("div.rounded-3xl", { has: page.locator('a[href^="https://buy.stripe.com"]') }).last());
    });
  }

  // The match path (the default) hides the $37 option on the saved-pattern view; a line in words leads to the offer page.
  for (const lang of LANGS) {
    test(`saved pattern (/zone-of-genius/appleseed, default path) · ${lang.code} · a line in words leads to the offer page`, async ({ page }, info) => {
      await page.setViewportSize(PHONE_360);
      await savedReveal(page);
      await page.goto(`${lang.prefix}/zone-of-genius/appleseed`, { waitUntil: "load" });
      await expect(page.locator("#activate")).toHaveCount(0);
      const link = page.getByRole("button", { name: /\$37/ });
      await link.scrollIntoViewIfNeeded({ timeout: 30_000 });
      await expect(link).toBeVisible();
      await page.waitForTimeout(2500);
      const dir = path.join("artifacts", "screenshots", info.project.name);
      fs.mkdirSync(dir, { recursive: true });
      await page.screenshot({ path: path.join(dir, `759-saved-match-${lang.code}-360.png`) });
      await link.click();
      await page.waitForURL(new RegExp(`${lang.prefix}/activate-top-talent`));
      await expect(page.locator(`img[src$="${lang.src}"]`)).toBeVisible({ timeout: 30_000 });
    });
  }
});
