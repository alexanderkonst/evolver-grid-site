import { expect, test, type Locator, type Page, type TestInfo } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { mockBackend, mockGuestBackend, PASTE } from "../helpers/revealMock";

/**
 * #631: the Top Talent reveal after the live walk (2026-11-29), twelve fixes, core flow.
 * Template: spec-handoff + calibration §10 (core-flow e2e: Chromium AND WebKit at iPhone 15 size,
 * guest AND signed in, en + es + ru, plus a reload mid-reveal; a mocked AI is fine for flow, never for timing).
 *
 * Every expected line is read from the locale file of the language under test, so a missing key fails here.
 * The AI call is answered by the fixture; nothing leaves the machine and no paid call is made.
 *
 * Fixes: 1 first click · 2 language · 3 rating · 4 outro map · 5 guest miss path · 6 prompt block ·
 * 7 Back on the paste screen · 8 one line in the wait · 9 own words on the card · 10 share line ·
 * 11 button to the outro · 12 reload mid-reveal.
 */

type Lang = "en" | "es" | "ru";
const LANGS: Lang[] = ["en", "es", "ru"];
type Mode = "guest" | "signed-in";
const MODES: Mode[] = ["guest", "signed-in"];

type Dict = Record<string, any>;
const locale = (lang: Lang): Dict =>
  JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "..", "src", "locales", lang, "common.json"), "utf8"));
const COPY = Object.fromEntries(LANGS.map((l) => [l, locale(l)])) as Record<Lang, Dict>;

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Screenshot after animations settle (calibration §10), kept under artifacts/screenshots/631/<project>. */
async function shot(page: Page, info: TestInfo, name: string) {
  await page.evaluate(() => document.fonts?.ready);
  await page.waitForTimeout(900);
  const dir = path.join("artifacts", "screenshots", "631", info.project.name);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${name}.png`);
  await page.screenshot({ path: file });
  await info.attach(`${info.project.name}-631-${name}`, { path: file, contentType: "image/png" });
}

async function setup(page: Page, lang: Lang, mode: Mode, opts: { delayMs?: number } = {}) {
  page.on("pageerror", (e) => console.log("PAGEERROR", e.message));
  await page.addInitScript((l) => window.localStorage.setItem("app-language", l), lang);
  return mode === "signed-in" ? mockBackend(page, opts) : mockGuestBackend(page, opts);
}

/**
 * The first moment a button exists, press it where it is. `selector` runs in the page and returns the
 * element. This is a player's tap during the entry animation: no waiting for «stable», no force.
 */
async function pressAtFirstSight(page: Page, info: TestInfo, find: string) {
  const handle = await page.waitForFunction(
    (src) => {
      // eslint-disable-next-line no-new-func
      const el = new Function(`return (${src})`)()() as HTMLElement | null;
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    },
    find,
    { timeout: 40_000, polling: "raf" },
  );
  const { x, y } = (await handle.jsonValue()) as { x: number; y: number };
  if (info.project.use.hasTouch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

const INTRO_BUTTON = `() => document.querySelector("button.mf__go")`;
const whichWayButton = (lang: Lang) =>
  `() => Array.from(document.querySelectorAll("button")).find((b) => (b.textContent || "").includes(${JSON.stringify(COPY[lang].zogEntry.ctaFindTopTalent)}) && !b.classList.contains("mf__go"))`;

/** Entry → the prompt screen, pressing each button the moment it appears (fix 1). */
async function enterByFirstClicks(page: Page, info: TestInfo, lang: Lang, query = "") {
  await page.goto(`/zone-of-genius/entry${query}`, { waitUntil: "commit" });
  await pressAtFirstSight(page, info, INTRO_BUTTON); // the STEP 1 card
  await expect(page.getByRole("heading", { level: 2 })).toBeVisible({ timeout: 20_000 }); // «Which way?»
  await pressAtFirstSight(page, info, whichWayButton(lang)); // «Which way?»
  await expect(page.getByTestId("prompt-scroll")).toBeVisible({ timeout: 20_000 });
  expect(new URL(page.url()).pathname, "the first clicks never leave the module for the village").toBe("/zone-of-genius/entry");
}

async function toPaste(page: Page, lang: Lang) {
  const z = COPY[lang].zogEntry;
  await page.getByRole("button", { name: z.ctaGotResponse }).click({ force: true });
  await expect(page.locator("textarea").first()).toBeVisible();
}

async function pasteAndReveal(page: Page, lang: Lang) {
  const z = COPY[lang].zogEntry;
  await page.locator("textarea").first().fill(PASTE);
  await page.getByRole("button", { name: z.ctaRevealTopTalent }).click({ force: true });
}

async function reachSentence(page: Page) {
  await expect(page.getByTestId("reveal-sentence")).toBeVisible({ timeout: 40_000 });
}
async function reachRating(page: Page) {
  await reachSentence(page);
  await expect(page.getByTestId("reveal-land")).not.toHaveClass(/invisible/, { timeout: 8_000 });
}

/** Everything from a cold start to the rating screen. */
async function walkToRating(page: Page, info: TestInfo, lang: Lang) {
  await enterByFirstClicks(page, info, lang);
  await toPaste(page, lang);
  await pasteAndReveal(page, lang);
  await reachRating(page);
}

async function rate(page: Page, n: number, place?: "chest" | "belly" | "throat" | "nowhere") {
  await page.getByTestId(`reveal-rate-${n}`).click();
  if (place) await page.getByRole("button", { name: COPY.en.topTalentReveal[`body${place[0].toUpperCase()}${place.slice(1)}`], exact: true }).click().catch(() => undefined);
  await page.getByTestId("reveal-land-confirm").click();
}

const bodyButton = (page: Page, lang: Lang, place: string) =>
  page.getByRole("button", { name: COPY[lang].topTalentReveal[`body${place[0].toUpperCase()}${place.slice(1)}`], exact: true });

/** The gap between the prefix and the host in the card's brand line, in px, and its text. */
async function brandLine(card: Locator) {
  return card.evaluate((root) => {
    const p = Array.from(root.querySelectorAll("p")).find((x) => (x.textContent || "").includes("."));
    const host = Array.from(root.querySelectorAll("p span")).find((x) => /\w+\.\w+/.test(x.textContent || ""));
    if (!p || !host) return null;
    const text = (p.textContent || "").replace(/\s+/g, " ");
    // The visible gap: from the end of the prefix text to the start of the host's first glyph.
    const prefixNode = Array.from(p.childNodes).find((n) => n.nodeType === 3 && (n.textContent || "").trim()) as Text | undefined;
    if (!prefixNode) return { text, gap: -1 };
    const a = document.createRange();
    a.selectNodeContents(prefixNode);
    const prefixRight = a.getBoundingClientRect().right;
    const h = document.createRange();
    h.setStart(host.firstChild!, 1); // after the leading space: the first glyph of the host
    h.setEnd(host.firstChild!, 2);
    return { text, gap: h.getBoundingClientRect().left - prefixRight };
  });
}

for (const lang of LANGS) {
  for (const mode of MODES) {
    test.describe(`#631 · ${lang} · ${mode}`, () => {
      test("the whole reveal: first clicks, prompt, Back, one wait line, rating, card, outro", async ({ page }, info) => {
        const T = COPY[lang].topTalentReveal;
        const Z = COPY[lang].zogEntry;
        await setup(page, lang, mode, { delayMs: 9_000 });

        // 1 · the first clicks, on the STEP 1 card and on «Which way?»
        await enterByFirstClicks(page, info, lang);

        // 6 · the prompt block scrolls in a box that says so; its last line can be reached
        const box = page.getByTestId("prompt-scroll");
        const geometry = await box.evaluate((el) => ({ scroll: el.scrollHeight, client: el.clientHeight }));
        expect(geometry.scroll, "the prompt is longer than its box").toBeGreaterThan(geometry.client);
        await expect(page.getByTestId("prompt-scroll-hint")).toHaveText(Z.promptScrollHint);
        expect(await box.getAttribute("tabindex"), "the box takes the keyboard").toBe("0");
        await box.evaluate((el) => { el.scrollTop = el.scrollHeight; });
        const atEnd = await box.evaluate((el) => el.scrollTop + el.clientHeight >= el.scrollHeight - 1);
        expect(atEnd, "the end of the prompt can be read").toBe(true);
        await box.evaluate((el) => { el.scrollTop = 0; });
        await shot(page, info, `${lang}-${mode}-06-prompt`);

        // 7 · Back on the paste screen returns to the prompt, not to «Which way?»; 2 · in the player's language
        await toPaste(page, lang);
        const back = page.getByTestId("focus-back");
        await expect(back).toHaveText(new RegExp(escapeRe(T.back)));
        await shot(page, info, `${lang}-${mode}-07-paste`);
        await back.click();
        await expect(page.getByTestId("prompt-scroll")).toBeVisible();
        await expect(page.getByRole("button", { name: Z.ctaGotResponse })).toBeVisible();
        await toPaste(page, lang);

        // 8 · the wait: one line at a time, the footer stays
        await pasteAndReveal(page, lang);
        const line = page.getByTestId("reveal-prepare-line");
        await expect(line).toHaveText(T.prep1);
        await expect(page.getByText(Z.revealWaitHint)).toBeVisible();
        await expect(page.getByText(Z.revealStageReading), "no parallel stage line").toHaveCount(0);
        await expect(page.getByText("Tuning into your frequency"), "no parallel phase line").toHaveCount(0);
        await expect(page.getByText("Your Top Talent is being articulated"), "no fallback line").toHaveCount(0);
        const speaking = await page.locator('[aria-live="polite"]').evaluateAll((els) => els.filter((e) => (e.textContent || "").trim()).length);
        expect(speaking, "one line speaks during the wait").toBe(1);
        await shot(page, info, `${lang}-${mode}-08-wait`);
        await expect(line).toHaveText(T.prep2, { timeout: 9_000 });

        // 3 · the rating screen: both ends of the scale on it; a number only marks; the body answer stays
        await reachRating(page);
        await expect(page.getByTestId("reveal-sentence")).toBeVisible();
        await expect(page.getByTestId("reveal-scale-high")).toHaveText(T.scaleHigh);
        await expect(page.getByTestId("reveal-scale-low")).toHaveText(T.scaleLow);
        await expect(page.getByText(T.landQuestion)).toBeVisible();
        const confirm = page.getByTestId("reveal-land-confirm");
        await expect(confirm).toBeDisabled();
        await page.getByTestId("reveal-rate-8").click();
        await expect(page.getByTestId("reveal-sentence-stage"), "a number does not jump ahead").toBeVisible();
        await expect(page.getByTestId("reveal-card")).toHaveCount(0);
        await expect(page.getByTestId("reveal-rate-8")).toHaveAttribute("aria-pressed", "true");
        await bodyButton(page, lang, "belly").click();
        await expect(bodyButton(page, lang, "belly")).toHaveAttribute("aria-pressed", "true");
        await expect(page.getByTestId("reveal-card"), "the body answer does not jump ahead either").toHaveCount(0);
        await page.getByTestId("reveal-rate-9").click(); // changing the number is still free
        await expect(page.getByTestId("reveal-rate-9")).toHaveAttribute("aria-pressed", "true");
        await expect(confirm).toBeEnabled();
        await expect(confirm).toHaveText(T.landConfirm);
        await shot(page, info, `${lang}-${mode}-03-rating`);
        await confirm.click();

        // The landing: the card keeps the player's own words (9), the lines are in the player's language (2)
        const card = page.getByTestId("reveal-card");
        await expect(card).toBeVisible();
        await expect(card).toContainText("Hearing what a founder cannot yet say");
        await expect(card, "a rewritten label is not on the card").not.toContainText("Sensing the unspoken");
        await expect(card).toContainText("Softening the wound");
        await expect(card).not.toContainText("a person carries");
        // Signed in: own words on the landing. A guest's landing is the card and the email gate (the
        // own-words field is for the guest's MISS path, tested on its own below).
        if (mode === "signed-in") await expect(page.getByLabel(T.ownWordsLabel)).toBeVisible();

        // 10 · the share line: the real text and the visible gap
        const brand = await brandLine(card);
        expect(brand?.text, "the brand line reads with its spaces").toContain(`${COPY[lang].revelatoryHero.brandFooterPrefix} `);
        expect(brand?.text).toMatch(/· \S*findyourtoptalent\.com|· \S+\.\S+/);
        expect(brand!.gap, "a visible gap between the prefix and the host").toBeGreaterThan(2);

        if (mode === "signed-in") {
          await expect(page.getByTestId("reveal-normalizing")).toHaveText(T.normalizing);
          await expect(page.getByText(/\$555|\$37/)).toHaveCount(0);
          await expect(page.getByText("You just articulated")).toHaveCount(0);
          await shot(page, info, `${lang}-${mode}-09-card`);

          // 11 · the button to the outro names the result
          const next = page.getByTestId("reveal-continue");
          await expect(next).toHaveText(T.continue);
          await expect(next).not.toHaveText(/^(Continue|Continuar|Продолжить)$/);
          await next.click();

          // 4 · the outro, then the map: one state
          const outro = page.getByTestId("reveal-outro");
          await expect(outro).toBeVisible();
          await page.waitForTimeout(2300);
          await shot(page, info, `${lang}-${mode}-11-outro`);
        } else {
          // the guest: the card and the email gate (the way on is the gate); nothing else is promised
          await expect(page.getByTestId("reveal-continue")).toHaveCount(0);
          await shot(page, info, `${lang}-${mode}-09-card-gate`);
        }
      });
    });
  }
}

// ── 5 · the guest miss path: own words first, the email gate after it ────────────────────────────────
for (const lang of LANGS) {
  test(`#631 · ${lang} · guest · miss path: «You can make your own» → own words, then the email gate`, async ({ page }, info) => {
    const T = COPY[lang].topTalentReveal;
    await setup(page, lang, "guest");
    await walkToRating(page, info, lang);
    await rate(page, 3);

    await expect(page.getByTestId("reveal-miss")).toHaveText(T.missLine);
    const field = page.getByLabel(T.ownWordsLabel);
    await expect(field, "a guest gets the own-words field on the miss path").toBeVisible();
    await expect(field).toBeFocused();
    await expect(field).toHaveValue("");

    // The field comes first, then the card, then the gate: the gate follows it and never replaces it.
    const order = await page.evaluate(() => {
      const y = (sel: string) => document.querySelector(sel)?.getBoundingClientRect().top ?? -1;
      return { own: y('[data-testid="reveal-own-words"]'), card: y('[data-testid="reveal-card"]') };
    });
    expect(order.own).toBeGreaterThan(0);
    expect(order.card).toBeGreaterThan(order.own);
    await expect(page.getByTestId("reveal-stage-miss")).toContainText(/\S/);
    await expect(page.getByTestId("reveal-card")).toContainText("Hearing what a founder cannot yet say");

    // It saves: for a guest, in this browser.
    await field.fill("I help people find the first true sentence.");
    await page.getByRole("button", { name: T.ownWordsSave, exact: true }).click();
    await expect(page.getByRole("status").filter({ hasText: T.ownWordsSaved })).toBeVisible();
    const stored = await page.evaluate(() => window.localStorage.getItem("guest_appleseed_data") ?? "");
    expect(stored, "the guest's own words are kept on this device").toContain("I help people find the first true sentence.");
    await shot(page, info, `${lang}-guest-05-miss-own-words`);
  });
}

// ── 4 · the village after the reveal: Home and Quest Board agree with «Your next move» ────────────────
for (const lang of LANGS) {
  test(`#631 · ${lang} · guest · the map after the reveal: no «Opens when your top talent is saved» beside an ENTER`, async ({ page }, info) => {
    const Z = COPY[lang];
    await setup(page, lang, "guest");
    await walkToRating(page, info, lang);
    await rate(page, 8);
    await expect(page.getByTestId("reveal-card")).toBeVisible();

    await page.goto("/village", { waitUntil: "load" });
    const card = page.locator(".vl-move__card");
    await expect(card).toBeVisible({ timeout: 20_000 });
    await expect(card.locator("a.vl-move__enter")).toBeVisible();
    await page.waitForFunction(() => !document.querySelector('[data-place-state="loading"]'), undefined, { timeout: 20_000 });

    const gatedPhrase = new RegExp(escapeRe(String(Z.village.state.gated).split(" ").slice(0, 3).join(" ")), "i");
    const rows = page.locator(".vl-list li");
    const home = rows.filter({ hasText: Z.village.place.house?.name ?? "" }).first();
    const qb = rows.filter({ hasText: Z.village.place["quest-board"].name }).first();
    for (const row of [home, qb]) {
      await expect(row).toBeVisible();
      const text = (await row.innerText()).replace(/\s+/g, " ");
      expect(text, "the row says what the next move says, not a lock").not.toMatch(gatedPhrase);
      expect(text.toLowerCase()).toContain(String(Z.village.saveCharacter).toLowerCase());
    }
    await expect(card).toContainText(new RegExp(escapeRe(Z.village.saveCharacter), "i"));
    await shot(page, info, `${lang}-guest-04-map`);
  });
}

// ── 12 · a reload mid-reveal resumes the reveal ─────────────────────────────────────────────────────
for (const mode of MODES) {
  test(`#631 · en · ${mode} · reload mid-reveal: the sentence, the landing and the outro come back`, async ({ page }, info) => {
    const T = COPY.en.topTalentReveal;
    await setup(page, "en", mode);
    const noOldScreen = async () => {
      await expect(page.getByText("You just articulated")).toHaveCount(0);
      await expect(page.getByText(/\$555|\$37/)).toHaveCount(0);
      await expect(page.getByText("How much did this resonate")).toHaveCount(0);
    };

    await walkToRating(page, info, "en");
    expect(new URL(page.url()).pathname).toBe("/zone-of-genius/result");

    // (a) on the sentence, before the rating
    await page.reload({ waitUntil: "load" });
    await reachSentence(page);
    await expect(page.getByTestId("reveal-card")).toHaveCount(0);
    await noOldScreen();
    await reachRating(page);

    // (b) on the landing, after the rating
    await rate(page, 8, "belly");
    await expect(page.getByTestId("reveal-card")).toBeVisible();
    await page.reload({ waitUntil: "load" });
    await expect(page.getByTestId("reveal-stage-landed")).toBeVisible({ timeout: 30_000 });
    await expect(page.getByTestId("reveal-card")).toBeVisible();
    await expect(page.getByTestId("reveal-card")).toContainText("Hearing what a founder cannot yet say");
    await noOldScreen();
    await expect(page.getByTestId("reveal-sentence-stage"), "the rating is not asked twice").toHaveCount(0);
    await shot(page, info, `${mode}-12-reload-landing`);

    // (c) on the outro (signed in: the badge; a guest has the gate in place of the way on)
    if (mode === "signed-in") {
      await page.getByTestId("reveal-continue").click();
      await expect(page.getByTestId("reveal-outro")).toBeVisible();
      await page.reload({ waitUntil: "load" });
      await expect(page.getByTestId("reveal-outro")).toBeVisible({ timeout: 30_000 });
      await expect(page.getByTestId("reveal-outro").getByText(/Done · Your top talent is saved/i)).toBeVisible();
      await noOldScreen();
      await shot(page, info, `${mode}-12-reload-outro`);
    }
    expect(T.continue.length).toBeGreaterThan(0);
  });
}

// ── 1 · the door holds: pressed the instant it exists, on both screens, never the village ─────────────
for (const mode of MODES) {
  test(`#631 · en · ${mode} · «Find my top talent» pressed immediately after load works the first time`, async ({ page }, info) => {
    await setup(page, "en", mode);
    const paths: string[] = [];
    page.on("framenavigated", (f) => {
      if (f === page.mainFrame()) paths.push(new URL(f.url()).pathname);
    });
    for (let round = 0; round < 3; round++) {
      paths.length = 0;
      await enterByFirstClicks(page, info, "en");
      expect(paths.filter((p) => p.startsWith("/village")), `round ${round}: never the village`).toEqual([]);
    }
  });
}
