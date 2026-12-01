import { expect, test, type Page, type TestInfo } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { mockMissionBackend } from "../helpers/missionMock";

/**
 * #640: Mission Discovery as an initiation (game step 2). Build DoD item 2 (E2E), 6 (3-second test shots at
 * 390 and 1440, axe, reduced motion) and 7 (recurring deviations by name).
 *
 * Every backend answer is mocked (helpers/missionMock.ts): no network, no paid AI (any `generate-*` call is
 * refused and the test asserts there was none). The AI's answer is a fixture JSON per language, the same
 * files the unit test runs through the parse. The 3-second hold on the sentence is real time.
 */

// Playwright runs from e2e/; the app sources are one level up.
const ROOT = path.resolve(process.cwd(), "..");
const read = (p: string) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const LANGS = ["en", "ru", "es"] as const;
type Lang = (typeof LANGS)[number];
const locale = (l: Lang) => read(`src/locales/${l}/common.json`);
const answer = (l: Lang) =>
  read(`src/modules/mission-discovery/__tests__/fixtures/answer.${l}.json`) as { mission_one_sentence: string };

async function shot(page: Page, info: TestInfo, name: string, opts: { settleMs?: number; fullPage?: boolean } = {}) {
  // After animations settle (qa-pass: screenshots after the motion ends).
  await page.waitForTimeout(opts.settleMs ?? 900);
  const dir = path.join("artifacts", "screenshots", info.project.name);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `640-after-${name}.jpg`);
  await page.screenshot({ path: file, type: "jpeg", quality: 65, fullPage: opts.fullPage });
  await info.attach(`${info.project.name}-640-after-${name}`, { path: file, contentType: "image/jpeg" });
}

async function seriousAxe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => ({ rule: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
}

async function open(page: Page, lang: Lang) {
  await page.addInitScript((l) => window.localStorage.setItem("app-language", l), lang);
  const backend = await mockMissionBackend(page);
  await page.goto("/mission-discovery", { waitUntil: "load" });
  return backend;
}

const startButton = (page: Page) => page.locator(".mf__go");
const chat = (page: Page) => page.getByRole("button", { name: "Chat with us" });

/** Intro → question 1, then answer 1, skip 2, answer 3 → the prompt screen. */
async function throughQuestions(page: Page) {
  await startButton(page).click({ timeout: 20_000 });
  await expect(page.getByTestId("mission-question-1")).toBeVisible();
  await page.locator("#mission-q1").fill("Clear speech");
  await page.getByTestId("mission-next").click();
  await expect(page.getByTestId("mission-question-2")).toBeVisible();
  await page.getByTestId("mission-skip").click();
  await expect(page.getByTestId("mission-question-3")).toBeVisible();
  await page.locator("#mission-q3").fill("That clarity needs more information");
  await page.getByTestId("mission-next").click();
  await expect(page.getByTestId("mission-copy-title")).toBeVisible();
}

async function pasteAndFind(page: Page, lang: Lang) {
  await page.locator("#mission-paste").fill(JSON.stringify(answer(lang)));
  await page.getByTestId("mission-find").click();
}

/** The sentence stage: 1–10 stays out of sight for the 3-second hold, then it is there. */
async function reachLand(page: Page, info: TestInfo, lang: Lang, name?: string) {
  const reduced = info.project.name === "reduced-motion";
  if (!reduced) {
    await expect(page.getByTestId("mission-prepare-line")).toHaveText(locale(lang).missionFlow.prep1);
    if (name) await shot(page, info, `${name}-md9-prepare`);
  }
  await expect(page.getByTestId("mission-sentence")).toHaveText(answer(lang).mission_one_sentence, { timeout: 15_000 });
  // MD10: no buttons for 3 seconds: the controls are not visible, not just faded.
  await expect(page.getByTestId("mission-land")).toHaveCSS("visibility", "hidden");
  if (name) await shot(page, info, `${name}-md10-sentence`);
  await expect(page.getByTestId("mission-land")).toHaveCSS("visibility", "visible", { timeout: 6_000 });
}

test.describe("#640 · Mission Discovery as an initiation", () => {
  for (const lang of LANGS) {
    test(`${lang}: the whole rite, rating ≥6 → keep the AI's words → Outro (DoD 2, 6, 7)`, async ({ page, context }, info) => {
      test.setTimeout(90_000);
      const L = locale(lang).missionFlow;
      const backend = await open(page, lang);
      if (info.project.name !== "reduced-motion") {
        await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {});
      }

      // MD3: the Intro carries the consent line. One name on the button.
      await expect(page.getByTestId("module-consent")).toHaveText(L.consent);
      await expect(startButton(page)).toBeVisible();
      await shot(page, info, `${lang}-md3-intro`);

      await throughQuestions(page);
      await shot(page, info, `${lang}-md7-prompt`);

      // MD4: focus mode. The shell nav and the chat launcher are gone; one quiet Back is left.
      await expect(page.getByTestId("focus-back")).toBeVisible();
      await expect(chat(page)).toHaveCount(0);

      // MD7: one clear move; the prompt is collapsed; no link to the in-game «My AI».
      await expect(page.getByTestId("mission-copy-title")).toHaveText(L.copyTitle);
      await expect(page.locator("details")).not.toHaveAttribute("open", "");
      await expect(page.getByRole("link", { name: /My AI|Mi IA|Моя ИИ|Мой ИИ/ })).toHaveCount(0);
      // MD8: the button is dead until there is text, and says why.
      await expect(page.getByTestId("mission-find")).toBeDisabled();
      await expect(page.locator("#mission-find-hint")).toHaveText(L.pasteHint);

      // MD6: the copied prompt carries step 1 and the player's words, and no example.
      if (info.project.name !== "reduced-motion") {
        await page.getByTestId("mission-copy").click();
        const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => "");
        if (clip) {
          expect(clip).toContain("I turn a founder's unfinished thoughts into a clear first move");
          expect(clip).toContain("Giving so much clarity to others that I forget to ask for it myself");
          expect(clip).toContain("Clear speech");
          expect(clip).toContain("That clarity needs more information");
          expect(clip).not.toMatch(/EXAMPLE|Assist humanity evolve/);
          expect(clip).toMatch(lang === "en" ? /in English/ : lang === "ru" ? /in Russian/ : /in Spanish/);
        }
      }

      await pasteAndFind(page, lang);
      await reachLand(page, info, lang, lang);
      await shot(page, info, `${lang}-md11-land`);

      // MD11: the one rating. 8 lands.
      await page.getByRole("button", { name: "8", exact: true }).click();
      await expect(page.getByTestId("mission-words-landed")).toBeVisible();
      await expect(page.getByTestId("mission-ai-words")).toContainText(answer(lang).mission_one_sentence);
      await expect(page.getByTestId("mission-answers")).toContainText("Clear speech");
      await expect(page.getByTestId("mission-normalizing")).toHaveText(L.normalizing);
      // MD13: the own-words field is empty (never pre-filled).
      await expect(page.locator("#mission-own-words-field")).toHaveValue("");
      await shot(page, info, `${lang}-md13-words`);
      if (lang === "en") expect(await seriousAxe(page), "axe on the words screen").toEqual([]);

      await page.getByTestId("mission-keep").click();

      // MD16/MD17/MD20: the Outro. v1 tag, the dip, the next degree; no second rating; still in focus.
      await expect(page.getByTestId("badge-tag")).toHaveText(L.firstVersion, { timeout: 15_000 });
      await expect(page.getByTestId("outro-dip")).toHaveText(L.dip);
      await expect(page.getByTestId("outro-next-degree")).toHaveAttribute("href", "/asset-mapping");
      await expect(page.getByTestId("outro-next-degree")).toHaveText(L.nextDegree);
      await expect(page.getByText(/How much did this resonate/)).toHaveCount(0);
      await expect(chat(page)).toHaveCount(0);
      await shot(page, info, `${lang}-md16-outro`, { settleMs: 4500, fullPage: true });
      if (lang === "en") expect(await seriousAxe(page), "axe on the Outro").toEqual([]);

      // What was written: the mission, the rating once; nothing else; no AI of ours.
      expect(backend.savedMission()).toBe(answer(lang).mission_one_sentence);
      const victory = backend.writes.find((w) => /journey_victories/.test(w.url));
      if (victory) expect(victory.body).toContain('"rating":8');
      expect(backend.aiCalls).toEqual([]);
      // MD4: the save did not open pane 2 over the result: the Outro is still the screen.
      await expect(page.getByTestId("badge-tag")).toBeVisible();
    });
  }

  test("en: rating ≤5 → the miss path → own words → Outro (MD12)", async ({ page }, info) => {
    test.setTimeout(90_000);
    const backend = await open(page, "en");
    await throughQuestions(page);
    await pasteAndFind(page, "en");
    await reachLand(page, info, "en");
    await page.getByRole("button", { name: "3", exact: true }).click();

    await expect(page.getByTestId("mission-miss")).toHaveText(locale("en").missionFlow.missLine);
    await expect(page.locator("#mission-own-words-field")).toBeFocused();
    await expect(page.getByTestId("mission-keep")).toHaveCount(0);
    await expect(page.getByTestId("mission-answers")).toContainText("Clear speech");
    await shot(page, info, "en-md12-miss");

    await page.locator("#mission-own-words-field").fill("Help people say what they already know");
    await page.getByTestId("mission-save-own").click();
    await expect(page.getByTestId("badge-tag")).toBeVisible({ timeout: 15_000 });
    expect(backend.savedMission()).toBe("Help people say what they already know");
    expect(backend.aiCalls).toEqual([]);
  });

  test("en: empty paste is dead; an unparseable paste toasts and opens an empty own-words field", async ({ page }, info) => {
    const backend = await open(page, "en");
    await throughQuestions(page);
    await expect(page.getByTestId("mission-find")).toBeDisabled();
    const essay = "First paragraph without any structure. ".repeat(20) + "\n\n" + "Second paragraph. Another sentence. ".repeat(20);
    await page.locator("#mission-paste").fill(essay);
    await page.getByTestId("mission-find").click();
    await expect(page.getByText(locale("en").missionLanding.toastNoSummaryTitle, { exact: true })).toBeVisible();
    await expect(page.getByTestId("mission-no-sentence")).toBeVisible();
    await expect(page.locator("#mission-own-words-field")).toHaveValue("");
    await shot(page, info, "en-md13-no-sentence");
    expect(backend.aiCalls).toEqual([]);
  });

  test("en: one reload at MD5 keeps the answers", async ({ page }) => {
    await open(page, "en");
    await startButton(page).click({ timeout: 20_000 });
    await page.locator("#mission-q1").fill("Clear speech");
    await page.getByTestId("mission-next").click();
    await page.locator("#mission-q2").fill("Because I was not heard");
    await page.getByTestId("mission-next").click();
    await expect(page.getByTestId("mission-question-3")).toBeVisible();
    await page.reload({ waitUntil: "load" });
    await expect(page.getByTestId("mission-question-3")).toBeVisible({ timeout: 20_000 });
    await page.getByTestId("focus-back").click();
    await expect(page.locator("#mission-q2")).toHaveValue("Because I was not heard");
    await page.getByTestId("focus-back").click();
    await expect(page.locator("#mission-q1")).toHaveValue("Clear speech");
  });

  test("en: one reload inside the reveal keeps the paste and does not fall into a saved state", async ({ page }, info) => {
    test.setTimeout(60_000);
    const backend = await open(page, "en");
    await throughQuestions(page);
    await pasteAndFind(page, "en");
    await expect(page.getByTestId("mission-sentence")).toBeVisible({ timeout: 15_000 });
    await page.reload({ waitUntil: "load" });
    await expect(page.getByTestId("mission-copy-title")).toBeVisible({ timeout: 20_000 });
    await expect(page.locator("#mission-paste")).toHaveValue(JSON.stringify(answer("en")));
    await expect(page.getByTestId("mission-find")).toBeEnabled();
    expect(backend.savedMission()).toBeNull();
  });

  for (const lang of LANGS) {
    test(`${lang}: MD1 the reveal after-screen door: one name and an honest time`, async ({ page }, info) => {
      await page.addInitScript((l) => window.localStorage.setItem("app-language", l), lang);
      await mockMissionBackend(page);
      await page.goto("/zone-of-genius/result", { waitUntil: "load" });
      const L = locale(lang);
      const door = page.getByRole("button", { name: new RegExp(L.matchCta.topTalent.primaryLabel, "i") }).first();
      await expect(door).toBeVisible({ timeout: 30_000 });
      await door.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await expect(page.getByText(`${L.missionFlow.time} · ${L.matchCta.topTalent.freeLabel}`)).toBeVisible();
      // The false «1 minute» is gone from the door, in every language.
      await expect(page.getByText(/1 minute|1 minuto|1 минуту/)).toHaveCount(0);
      await shot(page, info, `${lang}-md1-door`);
    });
  }

  test("a guest meets the sign-in wall, not the rite", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("app-language", "en"));
    await page.route(/\.supabase\.co\//, (route) => route.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
    await page.goto("/mission-discovery", { waitUntil: "load" });
    await expect(page).toHaveURL(/\/auth/, { timeout: 20_000 });
    await expect(page.getByText(locale("en").missionFlow.signInLine)).toBeVisible();
  });
});
