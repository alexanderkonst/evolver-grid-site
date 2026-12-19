import { expect, test, type Page, type Route } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #639: Mission Discovery (game step 2), bugs and platform fixes found in the live walk of 2026-11-29.
 *
 * The backend is a stateful mock (profile, victories, choices): nothing leaves the machine and no paid call
 * is made. The same file runs in the four viewports and in the iPhone 15 WebKit project (see the config).
 * Screenshots are taken after the animations settle; axe must be clean of serious and critical findings.
 */

const MOCK_USER_ID = "00000000-0000-0000-0000-000000000497";
const PROFILE_ID = "00000000-0000-0000-0000-0000000000a1";
const SNAPSHOT_ID = "00000000-0000-0000-0000-0000000000b1";
const LOCALE_KEY = "app-language";

type Lng = "en" | "es" | "ru";

const SENTENCE_EN =
  "Help humanity grow into a consciously coordinated civilization by awakening individual genius, joining it with technology, and building the systems that turn human potential into shared flourishing.";
const SENTENCE_RU = "Помогать людям вспоминать свою природу и строить из неё общее дело, где каждый делает то, ради чего пришёл";

const JSON_EN = JSON.stringify({ mission_analysis: "A long read.\n\nSecond paragraph.", mission_one_sentence: SENTENCE_EN }, null, 2);
// What a Russian chat app hands over: curly quotes on every key and value, «guillemets» inside, a trailing comma.
const JSON_RU_CURLY = `Вот мой разбор.\n{\n  “mission_analysis”: “Ваша миссия — «возвращение к себе».\\n\\nВторой абзац.”,\n  “mission_one_sentence”: “${SENTENCE_RU}”,\n}`;
const ESSAY = "Первый абзац. Ещё мысль.\n\nВторой абзац. И ещё одна.\n\nТретий абзац. Конец текста.";

/** Words the screens must say in each language: one on the Intro, one on the paste screen, one on the saved card. */
const WORDS: Record<Lng, { start: RegExp; find: RegExp; hint: RegExp; copy: RegExp; copied: RegExp; showAll: RegExp; problem: RegExp; typeInstead: RegExp }> = {
  en: { start: /^Find my mission/, find: /^Find my mission$/i, hint: /Paste your AI's answer above/, copy: /^Copy$/i, copied: /^Copied$/i, showAll: /Show the full prompt/, problem: /couldn't find your mission sentence/i, typeInstead: /Type my sentence instead/ },
  es: { start: /^Encontrar mi misión/, find: /^Encontrar mi misión$/i, hint: /Pega arriba la respuesta de tu IA/, copy: /^Copiar$/i, copied: /^Copiado$/i, showAll: /Mostrar el prompt completo/, problem: /No encontramos la frase de tu misión/, typeInstead: /Escribir la frase a mano/ },
  ru: { start: /^Найти мою миссию/, find: /^Найти мою миссию$/i, hint: /Вставь ответ ИИ выше/, copy: /^Копировать$/i, copied: /^Скопировано$/i, showAll: /Показать промпт целиком/, problem: /Мы не нашли фразу миссии/, typeInstead: /Ввести фразу вручную/ },
};

type Backend = { profile: Record<string, unknown>; victories: { step_id: string; rating: number }[]; choices: Record<string, unknown>[]; writes: { method: string; url: string; body: string }[] };

type Opts = { mission?: string | null; talent?: boolean; delayProfileMs?: number; lng?: Lng };

async function mock(page: Page, opts: Opts = {}): Promise<Backend> {
  const { mission = null, talent = true, delayProfileMs = 0, lng = "en" } = opts;
  const be: Backend = {
    profile: {
      id: PROFILE_ID,
      user_id: MOCK_USER_ID,
      first_name: "Smoke",
      avatar_url: null,
      last_zog_snapshot_id: talent ? SNAPSHOT_ID : null,
      first_time_actions: {},
      zone_of_genius_completed: talent,
      mission_statement: mission,
      mission_discovered_at: mission ? "2026-11-20T10:00:00.000Z" : null,
    },
    victories: [],
    choices: [],
    writes: [],
  };
  await page.addInitScript(([k, l]) => window.localStorage.setItem(k, l), [LOCALE_KEY, lng]);
  await signInAsMock(page);
  await page.route(/\.supabase\.co\/rest\/v1\//, async (route: Route) => {
    const req = route.request();
    const url = req.url();
    const wantsObject = (req.headers()["accept"] ?? "").includes("vnd.pgrst.object");
    const json = (row: unknown, count?: number) =>
      route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": count === 0 ? "*/0" : "0-0/1", "access-control-expose-headers": "content-range" }, body: JSON.stringify(row) });
    const one = (row: unknown | null) => json(wantsObject ? row : row ? [row] : [], row ? 1 : 0);

    if (/funnel_events/.test(url)) return route.abort("blockedbyclient");
    if (req.method() !== "GET" && req.method() !== "HEAD") {
      be.writes.push({ method: req.method(), url, body: req.postData() ?? "" });
      if (/game_profiles/.test(url) && req.method() === "PATCH") {
        const patch = JSON.parse(req.postData() || "{}");
        if ("mission_discovered_at" in patch && be.profile.mission_discovered_at) return one(be.profile);
        Object.assign(be.profile, patch);
        return one(be.profile);
      }
      if (/journey_victories/.test(url)) {
        const row = JSON.parse(req.postData() || "{}");
        be.victories.push({ step_id: row.step_id, rating: row.rating });
        return json(wantsObject ? row : [row]);
      }
      if (/module_choices/.test(url)) {
        const row = { ...JSON.parse(req.postData() || "{}"), created_at: "2026-12-01T10:00:00.000Z" };
        be.choices.push(row);
        return json(wantsObject ? row : [row]);
      }
      return json(wantsObject ? {} : []);
    }
    if (/game_profiles/.test(url)) {
      if (delayProfileMs) await new Promise((r) => setTimeout(r, delayProfileMs));
      return one(be.profile);
    }
    if (/zog_snapshots/.test(url)) return one(talent ? { id: SNAPSHOT_ID, profile_id: PROFILE_ID, archetype_title: "The Lantern Keeper" } : null);
    if (/journey_victories/.test(url)) return json(be.victories.map((v) => ({ ...v })), be.victories.length ? 1 : 0);
    if (/module_choices/.test(url)) return json(be.choices, be.choices.length ? 1 : 0);
    return json(wantsObject ? null : [], 0);
  });
  return be;
}

const settle = (page: Page) => page.waitForTimeout(1600);

async function shot(page: Page, info: import("@playwright/test").TestInfo, name: string) {
  await settle(page);
  const dir = path.join("artifacts", "screenshots", info.project.name);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `639-${name}.png`);
  await page.screenshot({ path: file });
  await info.attach(`${info.project.name}-639-${name}`, { path: file, contentType: "image/png" });
}

async function seriousAxe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => ({ rule: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
}

/** The Intro's one button, then the paste screen. */
async function toPaste(page: Page, lng: Lng = "en") {
  await page.goto("/mission-discovery", { waitUntil: "load" });
  const start = page.getByRole("button", { name: WORDS[lng].start });
  await start.click({ timeout: 25_000 });
  await expect(page.locator("textarea").first()).toBeVisible({ timeout: 15_000 });
}

const findBtn = (page: Page, lng: Lng) => page.getByRole("button", { name: WORDS[lng].find });
const paste = (page: Page) => page.locator("textarea").first();

test.describe("#639 · Mission Discovery fixes", () => {
  test("5 · a loading state shows while the panel waits, then the Intro", async ({ page }, info) => {
    await mock(page, { delayProfileMs: 6000 });
    await page.goto("/mission-discovery", { waitUntil: "load" });
    await expect(page.getByTestId("mission-loading")).toBeVisible({ timeout: 10_000 });
    await expect(page.getByTestId("mission-loading")).toContainText(/Loading your mission/);
    await shot(page, info, "loading");
    await expect(page.getByRole("button", { name: WORDS.en.start })).toBeVisible({ timeout: 25_000 });
    await expect(page.getByTestId("mission-loading")).toHaveCount(0);
  });

  for (const lng of ["en", "es", "ru"] as const) {
    test(`2, 3, 4, 6 · paste screen in ${lng}: placeholder matches the JSON, prompt can be opened, COPY says so, Find is off while empty, no My AI link`, async ({ page, context, browserName }, info) => {
      // Only Chromium knows these two permission names. In WebKit the grant is rejected, but the unknown name stays
      // on the context, so the next context.newPage() throws "Unknown permission: clipboard-write": axe-core makes
      // that call when it finishes a run (@axe-core/playwright finishRun). Swallowing the rejection hid it until then.
      // The copy path needs no grant in WebKit: a tap is a user gesture, and the screen falls back to a textarea copy.
      if (browserName === "chromium") await context.grantPermissions(["clipboard-read", "clipboard-write"]);
      await mock(page, { lng });
      await toPaste(page, lng);

      // 2: the placeholder names the key the prompt returns, and not the old marker line.
      const placeholder = (await paste(page).getAttribute("placeholder")) ?? "";
      expect(placeholder).toContain("mission_one_sentence");
      expect(placeholder).not.toMatch(/1 sentence synthesis|síntesis en 1 frase/i);

      // 4: empty field, the button is off and the screen says why.
      await expect(findBtn(page, lng)).toBeDisabled();
      await expect(page.getByText(WORDS[lng].hint)).toBeVisible();

      // 6: nothing on this step opens the in-game AI, and the copy tells the player to use their own.
      await expect(page.locator('a[href*="your-ai"]')).toHaveCount(0);
      await expect(page.getByText(/My AI|Mi IA|Мой ИИ/)).toHaveCount(0);

      // 3: the prompt is clipped with a way to see all of it.
      const toggle = page.getByRole("button", { name: WORDS[lng].showAll });
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      const pre = page.locator("pre").first();
      const clipped = await pre.evaluate((el) => el.scrollHeight > el.clientHeight + 4);
      expect(clipped, "the prompt is longer than its closed box, so the toggle matters").toBe(true);
      await toggle.click();
      await expect(page.getByRole("button", { expanded: true }).first()).toBeVisible();
      const open = await pre.evaluate((el) => el.scrollHeight <= el.clientHeight + 2);
      expect(open, "opened, the whole prompt is on screen").toBe(true);

      // 3: COPY gives feedback that is seen where the player is.
      await page.getByRole("button", { name: WORDS[lng].copy }).click();
      await expect(page.getByRole("button", { name: WORDS[lng].copied })).toBeVisible();
      await expect(page.locator('[role="status"], [data-radix-collection-item]').filter({ hasText: WORDS[lng].copied }).first()).toBeVisible();

      await shot(page, info, `paste-${lng}`);
      expect(await seriousAxe(page), "axe: the paste screen").toEqual([]);
    });
  }

  test("4 · an unreadable paste says so, keeps the field, and offers typing instead", async ({ page }, info) => {
    await mock(page);
    await toPaste(page);
    await paste(page).fill(ESSAY);
    await expect(findBtn(page, "en")).toBeEnabled();
    await findBtn(page, "en").click({ force: true });
    await expect(page.getByRole("alert").filter({ hasText: WORDS.en.problem })).toBeVisible();
    await expect(paste(page)).toHaveValue(ESSAY);
    await expect(paste(page)).toHaveAttribute("aria-invalid", "true");
    await expect(findBtn(page, "en")).toBeVisible();
    await shot(page, info, "unreadable");
    expect(await seriousAxe(page), "axe: the unreadable-paste state").toEqual([]);

    // Editing the paste clears the message; the escape hatch goes to an empty, editable sentence.
    await paste(page).fill(ESSAY + " ");
    await expect(page.getByRole("alert").filter({ hasText: WORDS.en.problem })).toHaveCount(0);
    await findBtn(page, "en").click({ force: true });
    await page.getByRole("button", { name: WORDS.en.typeInstead }).click();
    await expect(page.locator("textarea").first()).toHaveValue("");
  });

  test("4 · a Russian reply with curly quotes is read; the sentence is pre-filled", async ({ page }, info) => {
    await mock(page, { lng: "ru" });
    await toPaste(page, "ru");
    await paste(page).fill(JSON_RU_CURLY);
    await findBtn(page, "ru").click({ force: true });
    await expect(page.locator("textarea").first()).toHaveValue(SENTENCE_RU);
    await shot(page, info, "ru-curly-confirm");
    expect(await seriousAxe(page), "axe: the confirm screen").toEqual([]);
  });

  test("5 · a reload mid-flow comes back to the same paste, and to the confirm screen", async ({ page }) => {
    await mock(page);
    await toPaste(page);
    await paste(page).fill(JSON_EN);
    await page.reload({ waitUntil: "load" });
    // Not the Intro, not the saved card: the paste screen with the text still in it.
    await expect(paste(page)).toBeVisible({ timeout: 25_000 });
    await expect(paste(page)).toHaveValue(JSON_EN);
    await expect(page.locator(".mf--intro")).toHaveCount(0);

    await findBtn(page, "en").click({ force: true });
    await expect(page.locator("textarea").first()).toHaveValue(SENTENCE_EN);
    await page.reload({ waitUntil: "load" });
    await expect(page.locator("textarea").first()).toHaveValue(SENTENCE_EN, { timeout: 25_000 });
  });

  test("5 · «Yes, start fresh» then a reload stays on the new discovery, not the saved card", async ({ page }) => {
    await mock(page, { mission: "My saved mission sentence." });
    await page.goto("/mission-discovery", { waitUntil: "load" });
    await expect(page.getByText("My saved mission sentence.")).toBeVisible({ timeout: 25_000 });
    await page.getByRole("button", { name: /Discover a new mission from scratch/ }).click();
    await page.getByRole("button", { name: "Yes, start fresh" }).click();
    await expect(paste(page)).toBeVisible();
    await page.reload({ waitUntil: "load" });
    await expect(paste(page)).toBeVisible({ timeout: 25_000 });
    await expect(page.getByText("My saved mission sentence.")).toHaveCount(0);
    expect(new URL(page.url()).pathname).toBe("/mission-discovery");
  });

  for (const lng of ["en", "es", "ru"] as const) {
    test(`10 · outro in ${lng}: long sentence in a readable frame, the scale stays after a rating, the disabled button says why`, async ({ page }, info) => {
      const be = await mock(page, { lng });
      await toPaste(page, lng);
      await paste(page).fill(lng === "ru" ? JSON_RU_CURLY : JSON_EN);
      await findBtn(page, lng).click({ force: true });
      // Save: the confirm screen's primary button is the last button of its row.
      await page.getByRole("button", { name: /Save my mission|Guardar mi misión|Сохранить мою миссию/i }).click({ force: true });

      const result = page.locator(".mf__result");
      await expect(result).toBeVisible({ timeout: 25_000 });
      expect(be.writes.some((w) => /game_profiles/.test(w.url) && /mission_statement/.test(w.body))).toBe(true);

      // The long sentence is not set in 40px type in a 34ch column: at most 7 lines, type under 30px.
      const { lines, size } = await result.evaluate((el) => {
        const cs = getComputedStyle(el);
        return { lines: Math.round(el.getBoundingClientRect().height / parseFloat(cs.lineHeight)), size: parseFloat(cs.fontSize) };
      });
      expect(size, "long result type size").toBeLessThan(30);
      expect(lines, "long result line count").toBeLessThanOrEqual(7);

      // Rating: pick 7; the scale is still there with 7 marked.
      const seven = page.locator(".mf__rate-btn", { hasText: /^7$/ });
      await seven.scrollIntoViewIfNeeded();
      await seven.click();
      await expect(page.locator(".mf__rate-row")).toBeVisible();
      await expect(page.locator(".mf__rate-btn")).toHaveCount(10);
      await expect(seven).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".mf__rate-note").filter({ hasText: /7/ }).first()).toBeVisible();

      // The choice button is off while empty, and the reason is on the screen and tied to it.
      const choiceBtn = page.locator(".mf__choice-btn");
      await choiceBtn.scrollIntoViewIfNeeded();
      await expect(choiceBtn).toBeDisabled();
      const describedBy = await choiceBtn.getAttribute("aria-describedby");
      expect(describedBy, "the disabled button points at its reason").toBeTruthy();
      await expect(page.locator(`[id="${describedBy}"]`)).toBeVisible();
      await expect(page.locator(`[id="${describedBy}"]`)).not.toBeEmpty();
      await page.locator(".mf__choice-input").fill("x");
      await expect(choiceBtn).toBeEnabled();
      await page.locator(".mf__choice-input").fill("");

      // The outro's own words are in the language of the page, not English.
      if (lng !== "en") {
        const text = (await page.locator(".mf--outro").innerText()).replace(/\s+/g, " ");
        expect(text).not.toMatch(/Back to the village|This is my choice|How much did this resonate|Done ·/);
      }

      await shot(page, info, `outro-${lng}`);
      expect(await seriousAxe(page), "axe: the outro").toEqual([]);
    });
  }

  test("10 · when the outro is taller than the window a «More below» cue shows until the way back is in view", async ({ page }) => {
    await mock(page);
    await page.setViewportSize({ width: 390, height: 520 });
    await toPaste(page);
    await paste(page).fill(JSON_EN);
    await findBtn(page, "en").click({ force: true });
    await page.getByRole("button", { name: /Save my mission/i }).click({ force: true });
    await expect(page.locator(".mf__result")).toBeVisible({ timeout: 25_000 });
    const cue = page.getByRole("button", { name: /More below/ });
    await expect(cue).toBeVisible();
    await cue.click();
    await expect(page.locator(".mf__go")).toBeInViewport({ timeout: 10_000 });
    await expect(cue).toHaveCount(0);
  });

  test("1 · Top Talent's «Next on your path» names the mission and opens it", async ({ page }) => {
    await mock(page, { talent: false });
    await page.goto("/zone-of-genius/entry", { waitUntil: "load" });
    const door = page.locator(".mf__opens a", { hasText: "Discover your mission" });
    await expect(door).toBeVisible({ timeout: 25_000 });
    await expect(door).toHaveAttribute("href", "/mission-discovery");
  });

  test("7 · /mission, /discover-mission, /zone-of-genius/mission: with a top talent straight to the discovery", async ({ page }) => {
    await mock(page, { talent: true });
    for (const route of ["/mission", "/discover-mission", "/zone-of-genius/mission"]) {
      await page.goto(route, { waitUntil: "load" });
      await expect.poll(() => new URL(page.url()).pathname, { timeout: 25_000, message: route }).toBe("/mission-discovery");
    }
  });

  for (const lng of ["en", "es", "ru"] as const) {
    test(`7 · /mission without a top talent shows the locked notice in ${lng}`, async ({ page }, info) => {
      await mock(page, { talent: false, lng });
      await page.goto("/mission", { waitUntil: "load" });
      const notice = page.getByTestId("moon-notice");
      await expect(notice).toBeVisible({ timeout: 25_000 });
      expect(new URL(page.url()).pathname).toBe("/mission");
      const text = await notice.innerText();
      if (lng === "en") expect(text).toMatch(/Find your top talent first/);
      else expect(text).not.toMatch(/Find your top talent|Back to the village|Locked/);
      await shot(page, info, `locked-${lng}`);
      expect(await seriousAxe(page), "axe: the locked notice").toEqual([]);
    });
  }
});
