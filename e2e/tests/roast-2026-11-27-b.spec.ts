import { expect, openGuest, box, intersects, launcher, seriousAxe, shot, test } from "../helpers/guest";
import type { Page, Route } from "@playwright/test";
import { MOCK_USER_ID, signInWithTopTalent } from "../helpers/signedInTalent";

/**
 * Roast fixes 2026-11-27, items 5-11 (issue #562; findings: docs/02-strategy/research/qa/roast-2026-11-27.md).
 * Items 1-4 are in roast-2026-11-27.spec.ts. Etalon line for every spec: the item number of the issue's section B.
 *
 * `guard` (helpers/guest.ts) refuses every `**\/functions\/v1\/*` request, `generate-*` included, and every database
 * write, and fails the spec if one is attempted: no paid AI call can leave this file. The signed-in specs answer the
 * backend from `signInWithTopTalent` (no network); a later route wins, so the few that need a slow or special answer
 * register it after.
 */

const LATCH = ["fytt:ai-os-visited", "fytt:your-ai-tour-seen"];
/** The instrument is carried (the existing #458 gate: the AI OS latch) and the tour is out of the way. */
const carryInstrument = (page: Page) =>
  page.addInitScript((keys) => keys.forEach((k) => window.localStorage.setItem(k, "true")), LATCH);

const glyph = (page: Page) => page.getByRole("button", { name: "Open your instrument", exact: true });
const instrumentDialog = (page: Page) => page.getByRole("dialog", { name: "Your instrument" });

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------------------------------
// 5 · the instrument glyph: one control, one behaviour, on every screen
// ---------------------------------------------------------------------------------------------------

test.describe("5 · instrument glyph: a button with a name, the same on every screen", () => {
  for (const route of ["/village", "/village/academy", "/village/reception"]) {
    test(`${route}: role button 'Open your instrument'; a tap opens the instrument and goes nowhere`, async ({ page }) => {
      await carryInstrument(page);
      await openGuest(page, route);
      const g = glyph(page);
      await expect(g).toBeVisible({ timeout: 20_000 });
      const before = new URL(page.url()).pathname;
      await g.click();
      await expect(instrumentDialog(page)).toBeVisible();
      expect(new URL(page.url()).pathname, "the glyph never navigates").toBe(before);
      await page.keyboard.press("Escape");
      await expect(instrumentDialog(page)).toHaveCount(0, { timeout: 5000 });
    });
  }

  test("the moon medallion is the way back to the village, named as such (a different control from the glyph)", async ({ page }) => {
    await carryInstrument(page);
    await openGuest(page, "/village/academy");
    const medallion = page.getByRole("link", { name: "Back to village" }).first();
    await expect(medallion).toBeVisible();
    await expect(glyph(page)).toHaveCount(1);
    await expect(glyph(page)).not.toHaveAttribute("href", /.*/);
  });
});

// ---------------------------------------------------------------------------------------------------
// 6 · the village's «My AI / Air quarter» pin opens the instrument
// ---------------------------------------------------------------------------------------------------

test.describe("6 · /village «My AI» pin", () => {
  test.beforeEach(async ({}, info) => {
    // On a phone the pins are dots and the glyph is the door (the list below the map is the menu).
    test.skip(info.project.name === "phone", "pins are decorative dots at 390");
  });

  test("a tap on the pin opens the instrument (carried)", async ({ page }) => {
    await carryInstrument(page);
    await openGuest(page, "/village");
    const pin = page.getByTestId("pin-instrument");
    await expect(pin).toBeVisible();
    await expect(pin).toHaveAccessibleName("My AI");
    await pin.click({ force: true });
    await expect(instrumentDialog(page)).toBeVisible();
  });

  test("not carried yet: the tap says why, and never ends in nothing", async ({ page }) => {
    await openGuest(page, "/village");
    await expect(glyph(page)).toHaveCount(0);
    const pin = page.getByTestId("pin-instrument");
    await pin.click({ force: true });
    await expect(page.getByText(/Your instrument isn't with you yet/)).toBeVisible();
    await expect(instrumentDialog(page)).toHaveCount(0);
  });
});

// ---------------------------------------------------------------------------------------------------
// 7 · /game/collaborate/matches: feedback while it waits, a next step when it is empty
// ---------------------------------------------------------------------------------------------------

/** The matching engine answers after `ms`, with nothing (a real, empty answer). Registered after the sign-in routes, so it wins. */
async function slowEngine(page: Page, ms: number) {
  await page.route(/\/functions\/v1\/suggest-asset-matches/, async (route: Route) => {
    await sleep(ms);
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ matches: [], message: "No matches yet. We'll notify you when we find one." }) });
  });
}

test.describe("7 · matches: no silent wait, no dead end", () => {
  test("the wait says what it is doing, then how long; the empty state is not shown early", async ({ page }) => {
    await signInWithTopTalent(page);
    await slowEngine(page, 8000);
    await page.goto("/game/collaborate/matches", { waitUntil: "load" });
    await expect(page.getByText("Finding your matches")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole("heading", { name: "No matches yet" }), "no empty state while the engine runs").toHaveCount(0);
    await expect(page.getByTestId("matches-still")).toBeVisible({ timeout: 7000 });
    await expect(page.getByTestId("matches-still")).toContainText("15 seconds");
  });

  test("empty: one next step (a 44px link to the village) and «How introductions work» stays", async ({ page }, info) => {
    await signInWithTopTalent(page);
    await slowEngine(page, 300);
    await page.goto("/game/collaborate/matches", { waitUntil: "load" });
    await expect(page.getByRole("heading", { name: "No matches yet" })).toBeVisible({ timeout: 20_000 });
    const next = page.getByTestId("matches-next-step");
    await expect(next).toBeVisible();
    await expect(next).toHaveAttribute("href", /\/village$/);
    const b = await next.boundingBox();
    expect(b!.height).toBeGreaterThanOrEqual(43.5);
    await expect(page.getByText("How introductions work")).toBeVisible();
    await shot(page, info, "matches-empty");
  });

  test("empty, explainer already read: «How introductions work» is still on the page", async ({ page }) => {
    await signInWithTopTalent(page);
    // The explainer was dismissed on an earlier visit.
    await page.route(/\.supabase\.co\/rest\/v1\/game_profiles/, (route) => {
      const wantsObject = (route.request().headers()["accept"] ?? "").includes("vnd.pgrst.object");
      const row = { id: "00000000-0000-0000-0000-0000000000a1", user_id: MOCK_USER_ID, first_name: "Smoke", first_time_actions: {}, match_explainer_seen_at: "2026-11-01T00:00:00Z", last_zog_snapshot_id: "00000000-0000-0000-0000-0000000000b1" };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "0-0/1" }, body: JSON.stringify(wantsObject ? row : [row]) });
    });
    await slowEngine(page, 300);
    await page.goto("/game/collaborate/matches", { waitUntil: "load" });
    await expect(page.getByRole("heading", { name: "No matches yet" })).toBeVisible({ timeout: 20_000 });
    await expect(page.getByText("How introductions work")).toBeVisible();
  });
});

// ---------------------------------------------------------------------------------------------------
// 8 · /village at 390: nothing slides under the header, the glyph or the Chat bubble
// ---------------------------------------------------------------------------------------------------

type Rect = { left: number; top: number; right: number; bottom: number; text: string; covered: boolean };

/** Every text line of the village page (not in a fixed control), with whether something solid covers its centre. */
async function textLines(page: Page): Promise<Rect[]> {
  return page.evaluate(() => {
    const out: Rect[] = [];
    const root = document.querySelector(".vl-root");
    if (!root) return out;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = (n.textContent ?? "").trim();
      const el = n.parentElement;
      if (!text || !el) continue;
      // Fixed controls (home arrow, medallion, tour) are the header's own; the band lies under them.
      let fixed = false;
      for (let a: Element | null = el; a; a = a.parentElement) if (getComputedStyle(a).position === "fixed") fixed = true;
      if (fixed || el.closest("script,style,[aria-hidden='true'],svg")) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const r of Array.from(range.getClientRects())) {
        if (r.width < 2 || r.height < 2 || r.bottom < 0 || r.top > window.innerHeight) continue;
        const top = document.elementFromPoint(r.left + r.width / 2, Math.min(Math.max(r.top + r.height / 2, 1), window.innerHeight - 1));
        out.push({ left: r.left, top: r.top, right: r.right, bottom: r.bottom, text: text.slice(0, 40), covered: !!top && !el.contains(top) && !top.contains(el) });
      }
    }
    return out;
  });
}

test.describe("8 · /village at 390: clean scroll", () => {
  test.beforeEach(async ({}, info) => {
    test.skip(info.project.name !== "phone", "phone layout");
  });

  for (const carried of [true, false]) {
    test(`scroll top to bottom (${carried ? "instrument carried" : "guest, no glyph"}): text never sits under the header, the glyph or the Chat bubble`, async ({ page }, info) => {
      if (carried) await carryInstrument(page);
      await openGuest(page, "/village");
      await page.waitForTimeout(2500); // intro fade, next-move card
      const chat = launcher(page);
      await expect(chat).toBeVisible();
      const height = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
      expect(height, "the village scrolls at 390").toBeGreaterThan(200);
      for (let y = 0; y <= height + 40; y += 160) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(250);
        const lines = await textLines(page);
        const chatBox = await box(chat);
        const glyphBox = carried ? await box(page.getByTestId("instrument-glyph")) : null;
        for (const l of lines) {
          // Header: a line whose middle is in the top 68px must be covered by the band (not visible through it).
          if ((l.top + l.bottom) / 2 < 68 && l.bottom > 0) expect(l.covered, `y=${y}: «${l.text}» slides under the header`).toBe(true);
          if (!l.covered) {
            expect(intersects(l, chatBox), `y=${y}: «${l.text}» is under the Chat bubble`).toBe(false);
            if (glyphBox) expect(intersects(l, glyphBox), `y=${y}: «${l.text}» is under the glyph`).toBe(false);
          }
        }
        if (carried && y === 480) await shot(page, info, "village-scrolled-390");
      }
    });
  }
});

// ---------------------------------------------------------------------------------------------------
// 9 · /game/me/overview: a skeleton while it loads
// ---------------------------------------------------------------------------------------------------

test.describe("9 · overview loads as a skeleton, not as a line of text", () => {
  test("while the profile is read (6 s), a skeleton is on screen and no «Loading profile» line is", async ({ page }) => {
    await signInWithTopTalent(page);
    await page.route(/\.supabase\.co\/rest\/v1\/game_profiles/, async (route) => {
      await sleep(6000);
      await route.fallback();
    });
    await page.goto("/game/me/overview", { waitUntil: "load" });
    const sk = page.getByTestId("overview-skeleton");
    await expect(sk).toBeVisible({ timeout: 15_000 });
    await expect(sk).toHaveAttribute("aria-busy", "true");
    await expect(sk).toHaveAccessibleName("Loading profile...");
    await expect(sk.locator(".animate-pulse, [class*='animate-pulse']").first()).toBeVisible();
    const text = await page.evaluate(() => document.body.innerText);
    expect(text).not.toMatch(/Loading profile/i);
  });
});

// ---------------------------------------------------------------------------------------------------
// 10 · signed in: the language switch stays; es and ru strings; ru speaks «ты»
// ---------------------------------------------------------------------------------------------------

const EN_DIAL = /(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|New Moon|Waxing|Waning|Full Moon|Quarter|Crescent|Gibbous)/i;

test.describe("10 · language", () => {
  for (const route of ["/village", "/game/me/overview"]) {
    test(`signed in on ${route}: the header language switch is still there`, async ({ page }) => {
      await signInWithTopTalent(page);
      await page.goto(route, { waitUntil: "load" });
      await expect(page.getByRole("button", { name: /Language/ }).first()).toBeVisible({ timeout: 20_000 });
    });
  }

  for (const lang of ["es", "ru"] as const) {
    test(`${lang}: signed in on Home, no English left in the sidebar, the dial and the music controls`, async ({ page }, info) => {
      test.skip(info.project.name === "phone" || info.project.name === "tablet", "the second pane and the rail show from 1024px");
      await signInWithTopTalent(page);
      await page.goto(`/${lang}/game/me/overview`, { waitUntil: "load" });
      await expect(page.locator(".bio-clock__word").first()).toBeVisible({ timeout: 25_000 });
      const text = await page.evaluate(() => document.body.innerText);
      const labels = await page.evaluate(() => Array.from(document.querySelectorAll("[aria-label],[title]")).map((e) => `${e.getAttribute("aria-label") ?? ""} | ${e.getAttribute("title") ?? ""}`).join("\n"));
      expect(text).not.toMatch(/\bPublic Profile\b/);
      expect(text).not.toMatch(/^HOME$/m);
      expect(labels).not.toMatch(/(CHARACTER|PARTY & GUILD|MAIN QUEST) path/);
      expect(labels).not.toMatch(/Play playlist|Next track|Listen on SoundCloud/);
      const dial = (await page.locator(".bio-clock__word, .bio-clock__address").allTextContents()).join(" ");
      expect(dial, "the dial reads in the player's language").not.toMatch(EN_DIAL);
      const dialAria = await page.locator("[aria-label*=','][role='img'], [aria-label*=', ']").evaluateAll((els) => els.map((e) => e.getAttribute("aria-label") ?? "").join(" | "));
      expect(dialAria).not.toMatch(EN_DIAL);
    });
  }

  test("ru matches page: «ты» only (no вы / вам / вас), and no English directory block", async ({ page }) => {
    await signInWithTopTalent(page);
    await slowEngine(page, 300);
    await page.goto("/ru/game/collaborate/matches", { waitUntil: "load" });
    await expect(page.getByText("Каталог деревни")).toBeVisible({ timeout: 25_000 });
    const main = await page.evaluate(() => document.querySelector("main")?.innerText ?? document.body.innerText);
    expect(main).not.toMatch(/(^|[^а-яё])(вы|вам|вас|вами|ваш\S*)(?![а-яё])/i);
    expect(main).not.toMatch(/Founders in the Village|Village Directory|Real members/);
  });
});

// ---------------------------------------------------------------------------------------------------
// 11 · one wording for a lock; no locked flash while the save loads
// ---------------------------------------------------------------------------------------------------

test.describe("11 · gating copy", () => {
  test("a place's rooms do not flash locked while the save loads", async ({ page }) => {
    await signInWithTopTalent(page);
    await page.route(/\.supabase\.co\/rest\/v1\/game_profiles/, async (route) => {
      await sleep(4000);
      await route.fallback();
    });
    await page.goto("/village/house", { waitUntil: "commit" });
    const rooms = page.locator("#vl-rooms");
    await expect(rooms).toHaveCount(1, { timeout: 20_000 });
    // The save is held back for 4 s. For the first 2.5 s the rooms show no lock and no «Opens when…» line.
    const t0 = Date.now();
    let looked = 0;
    while (Date.now() - t0 < 2500) {
      const closed = await rooms.locator('[data-room-state="closed"]').count();
      const lines = await rooms.getByText(/Opens when/).count();
      expect({ closed, lines }, "rooms flash locked while the save loads").toEqual({ closed: 0, lines: 0 });
      looked++;
      await page.waitForTimeout(150);
    }
    expect(looked).toBeGreaterThan(5);
  });
});

test("axe: no serious violations on the matches empty state", async ({ page }) => {
  await signInWithTopTalent(page);
  await slowEngine(page, 300);
  await page.goto("/game/collaborate/matches", { waitUntil: "load" });
  await expect(page.getByRole("heading", { name: "No matches yet" })).toBeVisible({ timeout: 20_000 });
  expect(await seriousAxe(page, "main")).toEqual([]);
});
