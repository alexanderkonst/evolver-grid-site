import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { APPLESEED, mockBackend } from "../helpers/revealMock";

/**
 * #759 (roadmap row 6): the $37 upgrade-shift is one Book card (When / Was / Became) inside the $37 option
 * of the Top Talent offer page, right after the option's first sentence and before its button. The live price
 * and the Stripe link do not change. Backend is mocked (no network, no paid call).
 */

const STRIPE_ACTIVATE_LINK = "https://buy.stripe.com/00w6oH7wo21R41XaDedEs0H";

test.describe("#759 · $37 upgrade-shift card", () => {
  test("DoD 1 · the card sits between the option's title and its $37 button; price and link untouched", async ({ page }, info) => {
    await mockBackend(page);
    // A saved reveal: the snapshot read returns the appleseed (registered last, so it answers first).
    await page.route(/\.supabase\.co\/rest\/v1\/zog_snapshots/, (route) => {
      if (route.request().method() !== "GET") return route.fallback();
      const row = { id: "00000000-0000-0000-0000-0000000000b1", profile_id: "00000000-0000-0000-0000-0000000000a1", appleseed_data: APPLESEED, excalibur_data: null };
      const wantsObject = (route.request().headers()["accept"] ?? "").includes("vnd.pgrst.object");
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "0-0/1" }, body: JSON.stringify(wantsObject ? row : [row]) });
    });
    await page.goto("/zone-of-genius/appleseed?path=build", { waitUntil: "load" });

    const option = page.locator("#activate");
    await option.scrollIntoViewIfNeeded({ timeout: 30_000 });
    const card = option.locator('img[src$="/infographics/book/see-yourself/uniqueness-visibility.png"]');
    await expect(card).toBeVisible();
    await expect(card).toHaveAttribute("alt", /Before: general words about yourself\. After: /);
    expect(await card.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth), "the picture loaded").toBe(1080);

    // Order inside the option: first sentence (title), then the card, then the $37 button.
    const order = await option.evaluate((el) => {
      const h3 = el.querySelector("h3");
      const img = el.querySelector("img");
      const a = el.querySelector('a[href^="https://buy.stripe.com"]');
      const before = (x: Node | null, y: Node | null) => !!x && !!y && !!(x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING);
      return { titleThenCard: before(h3, img), cardThenButton: before(img, a) };
    });
    expect(order).toEqual({ titleThenCard: true, cardThenButton: true });

    // Price and Stripe link untouched.
    const buy = option.getByRole("link", { name: /Leverage your top talent — \$37/ });
    await expect(buy).toHaveAttribute("href", STRIPE_ACTIVATE_LINK);

    // No sideways scroll at this viewport.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), "no horizontal scroll").toBe(true);

    const dir = path.join("artifacts", "screenshots", info.project.name);
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, "759-upgrade-shift-card.png");
    await page.waitForTimeout(2500); // the options fade in about a second after the reveal
    await option.scrollIntoViewIfNeeded();
    await page.screenshot({ path: file });
    await info.attach(`${info.project.name}-759-upgrade-shift-card`, { path: file, contentType: "image/png" });
  });
});
