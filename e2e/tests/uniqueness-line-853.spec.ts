import { test as base, expect as baseExpect, type Page } from "@playwright/test";
import { expect, seriousAxe, shot, test } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #853 (roadmap row 4, step 4.4): browser tests for the Uniqueness line on /path (PR #851).
 *
 *   1  one line: heading, «You are here» block, five segments, eight nodes
 *   2  guest: a visitor with nothing saved stands at the first node, «Gift named»; the next-step link goes to /zone-of-genius
 *   3  exactly one node is «here» (aria-current=step), the rest are ahead; nothing is «shown» yet
 *   4  EN / RU / ES: heading, intro, segment labels, node titles, next-step link, the sr-only state word
 *   5  the layout follows the card's own width (container query, 600 px of content): below it one column, from it five
 *      segments side by side on one rule. At 390 the card is one column; at 1280 the shell's rail leaves the card ~560 px
 *      of content, so it is one column there too (measured, not assumed: the spec reads the card's width)
 *   6  the next-step control is at least 44 px high; no sideways scroll; no node text leaves the card
 *   7  no serious or critical axe violation inside the line
 *   8  signed in (the save answered locally): shown, here and ahead all appear; «here» moves on to the next provable node
 *   9  never on the line: XP, level, percent, streak, rank (spec §6.1.6)
 *
 * The spec reads only what #851 shipped and what #861 keeps: `.ul`, `.ul__here`, `.ul__seg`, `.ul__node--<state>`.
 * It does not read #861's `.ul__said` («Now I can …» with a date): that is the rite's sentence, tested with the rite.
 * Guest view writes nothing to the backend (the guard in helpers/guest.ts fails a spec that does).
 * The signed-in run answers every backend request locally.
 */

const SIZES = [
  { name: "390", viewport: { width: 390, height: 844 } },
  { name: "1280", viewport: { width: 1280, height: 800 } },
] as const;

type Words = {
  prefix: string;
  heading: string;
  intro: RegExp;
  here: string;
  becomes: RegExp;
  next: RegExp;
  firstNode: string;
  segments: string[];
  nodes: string[];
  srHere: string;
  srAhead: string;
};

// The spec's own words (src/lib/uniquenessLine.ts, src/locales/*/common.json), quoted.
const LANGS: Record<"en" | "ru" | "es", Words> = {
  en: {
    prefix: "",
    heading: "Your line",
    intro: /Where you stand, from the first reveal to a product that sells\./,
    here: "You are here",
    becomes: /Becomes:?\s+I can name my gift in one sentence/,
    next: /Take the next step/,
    firstNode: "Gift named",
    segments: ["See yourself", "Clear and align", "Shape the offer", "Excalibur", "Build"],
    nodes: [
      "Gift named",
      "The stone named",
      "Being and doing together",
      "What it is for",
      "Who it is for",
      "The offer in one breath",
      "Excalibur drawn",
      "The first purchase",
    ],
    srHere: "you are here",
    srAhead: "ahead",
  },
  ru: {
    prefix: "/ru",
    heading: "Твоя линия",
    intro: /Где ты стоишь: от первого узнавания себя до продукта, который продаётся\./,
    here: "Ты здесь",
    becomes: /Стало:?\s+могу назвать свой дар одним предложением/,
    next: /Следующий шаг/,
    firstNode: "Дар назван",
    segments: ["Увидеть себя", "Очистить и согласовать", "Собрать предложение", "Excalibur", "Построить"],
    nodes: [
      "Дар назван",
      "Камень назван",
      "Бытие и действие вместе",
      "Известно, ради чего",
      "Известно, для кого",
      "Предложение одним дыханием",
      "Excalibur вытащен",
      "Первая покупка",
    ],
    srHere: "ты здесь",
    srAhead: "впереди",
  },
  es: {
    prefix: "/es",
    heading: "Tu línea",
    intro: /Dónde estás, desde la primera revelación hasta un producto que se vende\./,
    here: "Estás aquí",
    becomes: /Ahora:?\s+puedo nombrar mi don en una frase/,
    next: /Dar el siguiente paso/,
    firstNode: "Don nombrado",
    segments: ["Verte", "Limpiar y alinear", "Armar la oferta", "Excalibur", "Construir"],
    nodes: [
      "Don nombrado",
      "La piedra nombrada",
      "Ser y hacer juntos",
      "Se sabe para qué",
      "Se sabe para quién",
      "La oferta en un aliento",
      "Excalibur extraída",
      "La primera compra",
    ],
    srHere: "estás aquí",
    srAhead: "por delante",
  },
};

const line = (page: Page) => page.locator("section.ul");

/** Open /path (any language) and wait for the line to finish reading the save. */
async function openPath(page: Page, route: string): Promise<void> {
  const res = await page.goto(route, { waitUntil: "load" });
  expect(res?.status(), `${route} should answer 200 (401 = Vercel Deployment Protection: set VERCEL_AUTOMATION_BYPASS_SECRET)`).toBeLessThan(400);
  await expect(line(page)).toBeVisible({ timeout: 20_000 });
  await expect(line(page)).not.toHaveAttribute("aria-busy", "true", { timeout: 20_000 });
  await expect(line(page).locator(".ul__node").first()).toBeVisible({ timeout: 20_000 });
}

async function noSideScroll(page: Page): Promise<void> {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "no sideways scroll").toBeLessThanOrEqual(1);
}

/** The line card holds all its text: nothing is wider than the card, no node sticks out of it. */
async function lineFitsItsCard(page: Page): Promise<void> {
  const out = await page.evaluate(() => {
    const card = document.querySelector("section.ul") as HTMLElement;
    const c = card.getBoundingClientRect();
    const bad: string[] = [];
    if (card.scrollWidth - card.clientWidth > 1) bad.push(`card scrollWidth ${card.scrollWidth} > clientWidth ${card.clientWidth}`);
    for (const el of card.querySelectorAll<HTMLElement>(".ul__here, .ul__seg, .ul__node, .ul__node-title, .ul__when, .ul__own, .ul__go")) {
      const r = el.getBoundingClientRect();
      if (r.left < c.left - 1 || r.right > c.right + 1) {
        bad.push(`${el.className} [${Math.round(r.left)}..${Math.round(r.right)}] outside card [${Math.round(c.left)}..${Math.round(c.right)}]`);
      }
    }
    return bad;
  });
  expect(out, "every part of the line stays inside its card").toEqual([]);
}

for (const size of SIZES) {
  test.describe(`uniqueness line · guest · ${size.name}`, () => {
    test.use({ viewport: size.viewport });

    test("1-3, 5-7, 9: one line, the visitor stands at the first node, the layout holds", async ({ page }, info) => {
      const w = LANGS.en;
      await openPath(page, "/path");
      const ul = line(page);

      // 1: the shape of the line.
      await expect(ul.getByRole("heading", { level: 2, name: w.heading })).toBeVisible();
      await expect(ul.getByText(w.intro)).toBeVisible();
      await expect(ul.locator(".ul__seg")).toHaveCount(5);
      await expect(ul.locator(".ul__node")).toHaveCount(8);
      await expect(ul.locator(".ul__seg-label")).toHaveText(w.segments);
      await expect(ul.locator(".ul__node-title")).toHaveCount(8);
      for (const [i, title] of w.nodes.entries()) {
        await expect(ul.locator(".ul__node-title").nth(i)).toContainText(title);
      }

      // 2: «You are here» is the first node; the next step is a link to the first act.
      const here = ul.locator(".ul__here");
      await expect(here.getByText(w.here, { exact: true })).toBeVisible();
      await expect(here.locator(".ul__here-title")).toHaveText(w.firstNode);
      await expect(here.locator(".ul__shift")).toHaveText(w.becomes);
      const next = here.getByRole("link", { name: w.next });
      await expect(next).toBeVisible();
      await expect(next).toHaveAttribute("href", "/zone-of-genius");

      // 3: one node is «here», seven are ahead, none is shown, for a visitor with an empty save.
      await expect(ul.locator(".ul__node--here")).toHaveCount(1);
      await expect(ul.locator(".ul__node--ahead")).toHaveCount(7);
      await expect(ul.locator(".ul__node--shown")).toHaveCount(0);
      await expect(ul.locator("[aria-current=step]")).toHaveCount(1);
      await expect(ul.locator(".ul__node--here")).toHaveAttribute("aria-current", "step");
      await expect(ul.locator(".ul__node--here .ul__node-title")).toContainText(w.firstNode);
      // Seven ahead nodes, each with its «when»; Excalibur adds the closed-hall line (once: the top block names it only when Excalibur is «here»).
      await expect(ul.locator(".ul__node--ahead .ul__when")).toHaveCount(8);
      await expect(ul.getByText("Opens when the sword is drawn")).toHaveCount(1);

      // 6: the one control is a 44 px target.
      const h = (await next.boundingBox())!.height;
      expect(h, "next-step link is at least 44 px high").toBeGreaterThanOrEqual(44);
      const wd = (await next.boundingBox())!.width;
      expect(wd, "next-step link is at least 44 px wide").toBeGreaterThanOrEqual(44);
      await noSideScroll(page);
      await lineFitsItsCard(page);

      // 5: the arrangement follows the card's own content width, as the CSS says (@container (min-width: 600px)).
      const content = await ul.evaluate((el) => {
        const cs = getComputedStyle(el);
        return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      });
      const sideBySide = content >= 600;
      if (size.name === "390") expect(sideBySide, "a 390 px phone never has room for five columns").toBe(false);
      const tops = await ul.locator(".ul__seg").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      const lefts = await ul.locator(".ul__seg").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left)));
      if (sideBySide) {
        expect(new Set(tops).size, `card content is ${Math.round(content)} px: five segments sit on one row (tops ${tops})`).toBe(1);
        expect([...lefts].sort((a, b) => a - b), "segments run left to right in line order").toEqual(lefts);
        expect(new Set(lefts).size, "five different columns").toBe(5);
      } else {
        expect(new Set(lefts).size, `card content is ${Math.round(content)} px: one column (lefts ${lefts})`).toBe(1);
        expect([...tops].sort((a, b) => a - b), "segments run top to bottom in line order").toEqual(tops);
        expect(new Set(tops).size, "five different rows").toBe(5);
      }

      // 9: no points, no levels, no streaks, no comparison.
      const text = (await ul.innerText()).toLowerCase();
      for (const word of ["xp", "level", "streak", "rank", "%", "points", "leaderboard"]) {
        expect(text, `the line never says «${word}»`).not.toContain(word);
      }

      // 7: axe, serious and critical only, scoped to the line.
      expect(await seriousAxe(page, "section.ul")).toEqual([]);
      await ul.scrollIntoViewIfNeeded();
      await shot(page, info, `uniqueness-line-guest-${size.name}`);
    });

    for (const lang of ["ru", "es"] as const) {
      test(`4: ${lang.toUpperCase()} speaks its own words, and nothing overflows`, async ({ page }, info) => {
        const w = LANGS[lang];
        await openPath(page, `${w.prefix}/path`);
        const ul = line(page);
        await expect(ul).toHaveAttribute("lang", lang);
        await expect(ul.getByRole("heading", { level: 2, name: w.heading })).toBeVisible();
        await expect(ul.getByText(w.intro)).toBeVisible();
        await expect(ul.locator(".ul__seg-label")).toHaveText(w.segments);
        for (const [i, title] of w.nodes.entries()) {
          await expect(ul.locator(".ul__node-title").nth(i)).toContainText(title);
        }
        const here = ul.locator(".ul__here");
        await expect(here.getByText(w.here, { exact: true })).toBeVisible();
        await expect(here.locator(".ul__here-title")).toHaveText(w.firstNode);
        await expect(here.locator(".ul__shift")).toHaveText(w.becomes);
        const next = here.getByRole("link", { name: w.next });
        await expect(next).toBeVisible();
        // The language prefix is stripped by the router; the link points at the page, the prefix is kept by <Link>.
        await expect(next).toHaveAttribute("href", /\/zone-of-genius$/);
        expect((await next.boundingBox())!.height, "44 px target").toBeGreaterThanOrEqual(44);

        // The sr-only state word follows the language.
        await expect(ul.locator(".ul__node--here .ul__sr")).toHaveText(new RegExp(w.srHere));
        await expect(ul.locator(".ul__node--ahead .ul__sr").first()).toHaveText(new RegExp(w.srAhead));

        await noSideScroll(page);
        await lineFitsItsCard(page);
        expect(await seriousAxe(page, "section.ul")).toEqual([]);
        await ul.scrollIntoViewIfNeeded();
        await shot(page, info, `uniqueness-line-${lang}-${size.name}`);
      });
    }
  });
}

base.describe("uniqueness line · signed in", () => {
  for (const size of SIZES) {
    base.describe(size.name, () => {
      base.use({ viewport: size.viewport });

      base(`8: a saved gift, myth and mission are shown; the next act is «here»; the rest is ahead (${size.name})`, async ({ page }, info) => {
        await signInAsMock(page);
        const PROFILE = "00000000-0000-0000-0000-0000000085b1";
        // Registered after signInAsMock's catch-all, so these win; anything else falls back to it.
        await page.route(/\.supabase\.co\/rest\/v1\/game_profiles/, (route) =>
          route.request().method() === "GET"
            ? route.fulfill({
                json: [{ id: PROFILE, user_id: "00000000-0000-0000-0000-000000000497", first_name: "Ada", mission_statement: "Small studios that ship calm software", last_zog_snapshot_id: null }],
              })
            : route.fallback(),
        );
        await page.route(/\.supabase\.co\/rest\/v1\/zog_snapshots/, (route) =>
          route.request().method() === "GET" ? route.fulfill({ json: [{ id: "z1", profile_id: PROFILE, archetype_title: "The Maker" }] }) : route.fallback(),
        );
        await page.route(/\.supabase\.co\/rest\/v1\/user_business_artifacts/, (route) => {
          const req = route.request();
          // The phrases read is a GET of artifact_key + content_json; the offer count is a HEAD and stays empty.
          if (req.method() === "GET" && /content_json/.test(req.url())) {
            return route.fulfill({
              json: [{ artifact_key: "uniqueness", content_json: { sentence: "I turn tangled work into calm systems" } }],
            });
          }
          return route.fallback();
        });
        const writes: string[] = [];
        page.on("request", (r) => {
          // /path itself stamps «visited» on the profile (useJourneyProgress) and the page logs a funnel event: both are the page's, not the line's.
          const pageOwn = /funnel_events|game_profiles\?[^ ]*path_visited_at=is\.null/.test(r.url());
          if (/\.supabase\.co\/rest\/v1\//.test(r.url()) && !["GET", "HEAD"].includes(r.method()) && !pageOwn) writes.push(`${r.method()} ${r.url()}`);
        });

        await page.goto("/path");
        const ul = line(page);
        await baseExpect(ul.locator(".ul__node--shown")).toHaveCount(3, { timeout: 25_000 });
        await baseExpect(ul.locator(".ul__node--here")).toHaveCount(1);
        await baseExpect(ul.locator(".ul__node--ahead")).toHaveCount(4);

        const shown = ul.locator(".ul__node--shown");
        await baseExpect(shown.nth(0).locator(".ul__node-title")).toContainText("Gift named");
        await baseExpect(shown.nth(0).locator(".ul__own")).toHaveText("The Maker");
        await baseExpect(shown.nth(1).locator(".ul__node-title")).toContainText("What it is for");
        await baseExpect(shown.nth(1).locator(".ul__own")).toHaveText("I turn tangled work into calm systems");
        await baseExpect(shown.nth(2).locator(".ul__node-title")).toContainText("Who it is for");
        await baseExpect(shown.nth(2).locator(".ul__own")).toHaveText("Small studios that ship calm software");
        await baseExpect(shown.locator(".ul__sr").first()).toHaveText(/done/);

        // «Here» is the offer: the first act the save cannot prove yet. The top block says the same.
        const here = ul.locator(".ul__here");
        await baseExpect(here.locator(".ul__here-title")).toHaveText("The offer in one breath");
        await baseExpect(ul.locator(".ul__node--here .ul__node-title")).toContainText("The offer in one breath");
        await baseExpect(ul.locator(".ul__node--here")).toHaveAttribute("aria-current", "step");
        const next = here.getByRole("link", { name: /Take the next step/ });
        await baseExpect(next).toHaveAttribute("href", "/ubb");
        baseExpect((await next.boundingBox())!.height, "44 px target").toBeGreaterThanOrEqual(44);

        // Ahead: Excalibur and the first purchase are still ahead, each with its «when»; the hall is closed.
        await baseExpect(ul.locator(".ul__node--ahead .ul__when")).toHaveCount(5); // four ahead nodes + the closed-hall line
        await baseExpect(ul.getByText("Opens when the sword is drawn")).toBeVisible();

        const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        baseExpect(over, "no sideways scroll").toBeLessThanOrEqual(1);
        await lineFitsItsCard(page);
        baseExpect(await seriousAxe(page, "section.ul")).toEqual([]);
        baseExpect(writes, "the line only reads the save").toEqual([]);
        await ul.scrollIntoViewIfNeeded();
        await shot(page, info, `uniqueness-line-signed-in-${size.name}`);
      });
    });
  }
});
