import fs from "node:fs";
import path from "node:path";
import { test as base, expect as baseExpect, type Page } from "@playwright/test";
import { expect, openGuest, shot, test } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #910 (roadmap row 5, part 2; card docs/tasks/R5b.md): the Quest Board's one next thing is picked by
 * a rule in code in this order, and the card is the same card in every branch.
 *
 *   a  an open call (the card that hangs until Take or Later)
 *   b  else the next unfinished step on the player's Uniqueness line
 *   c  else the v1 pick (the line has no free door here: Excalibur)
 *
 * Checked at 375 px in EN, RU and ES, with the fixed «why now» sentence of the item's type
 * (the model is off or slower than 3 s) and with the model's one sentence. Nothing here calls the
 * model for real: the guest view blocks every edge function, the signed-in view answers locally.
 */

const BOARD = "/game/journey";
const GUEST_KEY = "evolver.moonCall.guest.v1";
const LANGS = ["en", "ru", "es"] as const;
type Lang = (typeof LANGS)[number];
const prefix = (l: Lang) => (l === "en" ? "" : `/${l}`);

type Copy = { moonCall: { eyebrow: string; whyNow: string; take: string; later: string; fallbackWhy: string } };
const copy = (l: Lang): Copy =>
  JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "..", "src", "locales", l, "common.json"), "utf8"));

/** «why now» with no model: the locale's sentence with this step's own «Когда» and «Стало» in the two blanks. */
const fallbackShape = (l: Lang): RegExp => {
  const parts = copy(l).moonCall.fallbackWhy.split(/\{\{(?:when|now)\}\}/).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return new RegExp(`^${parts.join(".+")}$`);
};

/** The line step each language names, from src/lib/uniquenessLine.ts (Excalibur: its title while the sword is still in the stone, #955). */
const STEP: Record<"reveal" | "mission" | "excalibur", Record<Lang, string>> = {
  reveal: { en: "Gift named", ru: "Дар назван", es: "Don nombrado" },
  mission: { en: "Who it is for", ru: "Известно, для кого", es: "Se sabe para quién" },
  excalibur: { en: "Draw Excalibur", ru: "Вытащить Excalibur", es: "Sacar Excalibur" },
};

const phone = { width: 375, height: 812 };

async function noSideScroll(page: Page) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "no sideways scroll at 375 px").toBeLessThanOrEqual(1);
}

/** One card, its step, its words in `l`, the step's own «why now», two 44 px answers. */
async function expectCard(page: Page, l: Lang, step: keyof typeof STEP, kind: string) {
  const c = copy(l).moonCall;
  const card = page.locator(".qb__call");
  await expect(card, "one card, never two").toHaveCount(1, { timeout: 20_000 });
  await expect(card.getByRole("heading", { level: 2 })).toHaveText(STEP[step][l]);
  await expect(page.locator(".qb__head h1")).toHaveText(c.eyebrow);
  await expect(card.getByText(c.whyNow, { exact: true })).toBeVisible();
  const why = ((await card.locator(".qb__call-why").textContent()) ?? "").replace(c.whyNow, "").trim();
  expect(why, "the step's own words, not a generic line").toMatch(fallbackShape(l));
  const take = card.getByRole("link", { name: new RegExp(c.take) });
  const later = card.getByRole("button", { name: c.later });
  for (const control of [take, later]) {
    await expect(control).toBeVisible();
    expect((await control.boundingBox())!.height, "44 px control").toBeGreaterThanOrEqual(44);
  }
  await noSideScroll(page);
}

const rows = (page: Page) => page.evaluate((k) => JSON.parse(window.localStorage.getItem(k) ?? "[]"), GUEST_KEY);

test.describe("one next thing · 375 px · guest", () => {
  test.use({ viewport: phone });

  for (const l of LANGS) {
    test(`b · ${l}: no call yet, the card is the next step of the line (Gift named), one row minted`, async ({ page }, info) => {
      if (l === "en") await openGuest(page, BOARD);
      else await page.goto(`${prefix(l)}${BOARD}`);
      await expectCard(page, l, "reveal", "button");
      const stored = await rows(page);
      expect(stored).toHaveLength(1);
      expect(stored[0]).toMatchObject({ item_id: "button-top-talent", status: "open" });
      await shot(page, info, `next-thing-b-line-${l}-375`);
    });

    test(`a · ${l}: an open call hangs: it is the card, the line's step is not offered instead, nothing new is minted`, async ({ page }, info) => {
      // The card of «who it is for» was offered and never answered; the line itself still says «Gift named».
      await page.addInitScript(
        ([key, row]) => window.localStorage.setItem(key, JSON.stringify([row])),
        [
          GUEST_KEY,
          { id: "guest-open", item_id: "line-mission", kind: "button", node: "T5", status: "open", offered_at: new Date().toISOString(), resolved_at: null },
        ] as const,
      );
      await page.goto(`${prefix(l)}${BOARD}`);
      await expectCard(page, l, "mission", "button");
      // A reload keeps the same card and mints nothing.
      await page.reload();
      await expectCard(page, l, "mission", "button");
      const stored = await rows(page);
      expect(stored).toHaveLength(1);
      expect(stored[0].id).toBe("guest-open");
      await shot(page, info, `next-thing-a-open-${l}-375`);
    });
  }

  test("a · an unanswered card is the same card after a reload; Later quiets it and no second card appears", async ({ page }) => {
    await openGuest(page, BOARD);
    await expect(page.locator(".qb__call")).toHaveAttribute("data-moon-call", "open");
    await page.reload();
    await expect(page.locator(".qb__call")).toHaveAttribute("data-moon-call", "open");
    await page.locator(".qb__call").getByRole("button", { name: "Later" }).click();
    await expect(page.locator(".qb__call")).toHaveAttribute("data-moon-call", "later");
    await expect(page.locator(".qb__call")).toHaveCount(1);
    // One name: the heading and the rail chip still say «This moon's call» after Later.
    await expect(page.locator(".qb__head h1")).toHaveText("This moon's call");
    await expect(page.locator('nav[aria-label="Village"] button[data-place-state="next"]').first()).toHaveAttribute("aria-label", "This moon's call");
    expect(await rows(page)).toHaveLength(1);
  });
});

/**
 * Branch c needs a player at Excalibur (gift, myth, mission and offer saved), so it is a signed-in
 * player with a mocked save. Every request is answered here; nothing leaves the machine.
 */
const json = (body: unknown, headers: Record<string, string> = {}) => ({ status: 200, contentType: "application/json", headers, body: JSON.stringify(body) });

async function atExcalibur(page: Page, why: { delayMs?: number; sentence?: string } = {}) {
  await signInAsMock(page);
  const minted: string[] = [];
  await page.route(/\.supabase\.co\/rest\/v1\/game_profiles/, (route) => {
    const row = { id: "p-910", user_id: "u-910", first_name: "Test", last_zog_snapshot_id: "z-910", mission_statement: "Founders who cannot name their gift", practice_count: 0 };
    return route.fulfill(json(route.request().headers()["accept"]?.includes("vnd.pgrst.object") ? row : [row]));
  });
  await page.route(/\.supabase\.co\/rest\/v1\/zog_snapshots/, (route) => {
    const row = { id: "z-910", archetype_title: "The Weaver" };
    return route.fulfill(json(route.request().headers()["accept"]?.includes("vnd.pgrst.object") ? row : [row]));
  });
  await page.route(/\.supabase\.co\/rest\/v1\/user_business_artifacts/, (route) => {
    if (route.request().method() === "HEAD") return route.fulfill({ status: 200, headers: { "content-range": "*/1", "access-control-allow-origin": "*", "access-control-expose-headers": "content-range" }, body: "" });
    return route.fulfill(json([{ artifact_key: "uniqueness", content_json: { sentence: "I light coherence" } }], { "content-range": "0-0/1" }));
  });
  await page.route(/\.supabase\.co\/rest\/v1\/next_thing_recommendations/, (route) => {
    const method = route.request().method();
    if (method === "GET") return route.fulfill(json([]));
    if (method === "POST") {
      const body = JSON.parse(route.request().postData() ?? "{}");
      minted.push(body.item_id);
      return route.fulfill(json({ id: "00000000-0000-0000-0000-000000000910", ...body, status: "open", offered_at: new Date().toISOString(), resolved_at: null }));
    }
    return route.fulfill(json([]));
  });
  await page.route(/\.supabase\.co\/functions\/v1\/suggest-next-quest/, async (route) => {
    if (why.delayMs) await new Promise((r) => setTimeout(r, why.delayMs));
    await route.fulfill(json(why.sentence ? { why: why.sentence } : {}));
  });
  return minted;
}

base.describe("one next thing · 375 px · signed in", () => {
  base.use({ viewport: phone });

  for (const l of LANGS) {
    base(`c · ${l}: the line has no free door at Excalibur, so the v1 pick is the card; the model is off, the fixed sentence of its type shows`, async ({ page }, info) => {
      const minted = await atExcalibur(page);
      await page.goto(`${prefix(l)}${BOARD}`);
      const card = page.locator(".qb__call");
      await baseExpect(card).toHaveCount(1, { timeout: 20_000 });
      await baseExpect(card.getByRole("heading", { level: 2 })).toHaveText(STEP.excalibur[l]);
      const c = copy(l).moonCall;
      await baseExpect(page.locator(".qb__head h1")).toHaveText(c.eyebrow);
      await baseExpect(card.locator(".qb__call-why")).toContainText(c.whyNow);
      // The step's own sentence, in this language.
      const why = ((await card.locator(".qb__call-why").textContent()) ?? "").replace(c.whyNow, "").trim();
      baseExpect(why).toMatch(fallbackShape(l));
      baseExpect(minted, "exactly one row minted, from the v1 catalog").toHaveLength(1);
      baseExpect(minted[0]).not.toMatch(/^line-/);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      baseExpect(over).toBeLessThanOrEqual(1);
      await page.screenshot({ path: path.join("artifacts", "screenshots", info.project.name, `next-thing-c-v1-${l}-375.png`) });
    });
  }

  base("the model's one sentence replaces the fixed one when it answers in time", async ({ page }) => {
    await atExcalibur(page, { sentence: "Your offer is said, so the next thing is to hear it asked for." });
    await page.goto(BOARD);
    await baseExpect(page.locator(".qb__call-why")).toContainText("Your offer is said, so the next thing is to hear it asked for.", { timeout: 20_000 });
  });

  base("a model slower than 3 s leaves the fixed sentence of the item's type", async ({ page }) => {
    await atExcalibur(page, { delayMs: 4500, sentence: "Too late to be shown." });
    await page.goto(BOARD);
    const why = page.locator(".qb__call-why");
    await baseExpect(why).toBeVisible({ timeout: 20_000 });
    await page.waitForTimeout(5500);
    await baseExpect(why).not.toContainText("Too late to be shown.");
    await baseExpect(why).toContainText("Why now");
  });
});
