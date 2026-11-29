import { expect, test, type Page, type Route } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #605: the Top Talent reveal as an initiation (A3 focus mode, A5 prepare in the wait, A6 one sentence
 * and the landing, A6b the miss path, A9 the sign).
 *
 * Everything the page asks of the backend is answered here: the AI call (`generate-appleseed`) returns a
 * fixed reveal, reads return the player's profile, writes are accepted and recorded. Nothing leaves the
 * machine and no paid call is made. The 3-second holds are real time, not faked.
 */

const PROFILE_ID = "00000000-0000-0000-0000-0000000000a1";
const SNAPSHOT_ID = "00000000-0000-0000-0000-0000000000b1";

const APPLESEED = {
  bullseyeSentence: "I turn a founder's unfinished thoughts into a clear first move",
  vibrationalKey: { name: "Signal-to-Form Forging", tagline: "t", tagline_simple: "t" },
  threeLenses: { actions: [], primeDriver: "", primeDriver_meaning: "", archetype: "", archetype_meaning: "" },
  appreciatedFor: [],
  masteryStages: [],
  professionalActivities: [],
  rolesEnvironments: { asCreator: "", asCollaborator: "", asLeader: "" },
  flywheel_action: "x",
  topTalentProfile: {
    archetype_title: "Signal-to-Form Forging",
    core_pattern: "p",
    top_three_talents: ["Sensing the unspoken thought", "Softening the wound", "Blessing the threshold"],
    top_three_talents_compact: ["Sensing the unspoken", "Softening the wound", "Blessing the threshold"],
    how_genius_shows_up: "h",
    edge_and_traps: "e",
    top_shadow_one_sentence: "Giving so much clarity to others that I forget to ask for it myself",
    micro_quest: "Today, send your one-line offer to one person it fits.",
    next_potential: { title: "The Guide", line: "You hold the door for others." },
  },
};

const PASTE = "I notice that people thank me when I help them say what they could not say. ".repeat(5);

type Writes = { method: string; url: string; body: string }[];

/** A signed-in player, the AI answered, reads and writes accepted. `delayMs` holds the AI answer back. */
async function mockBackend(page: Page, opts: { delayMs?: number } = {}): Promise<Writes> {
  const writes: Writes = [];
  await signInAsMock(page);
  await page.route(/\.supabase\.co\/rest\/v1\//, (route: Route) => {
    const req = route.request();
    const wantsObject = (req.headers()["accept"] ?? "").includes("vnd.pgrst.object");
    const url = req.url();
    if (/funnel_events/.test(url)) return route.abort("blockedbyclient");
    const row = /game_profiles/.test(url)
      ? { id: PROFILE_ID, user_id: "00000000-0000-0000-0000-000000000497", first_name: "Smoke", last_zog_snapshot_id: SNAPSHOT_ID, first_time_actions: {}, zone_of_genius_completed: false }
      : { id: SNAPSHOT_ID, profile_id: PROFILE_ID };
    if (req.method() !== "GET" && req.method() !== "HEAD") {
      writes.push({ method: req.method(), url, body: req.postData() ?? "" });
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(wantsObject ? row : [row]) });
    }
    if (/game_profiles|zog_snapshots/.test(url)) {
      // A first-time player: the profile exists; the result row exists only once the page has saved it.
      const saved = writes.some((w) => /zog_snapshots/.test(w.url));
      const none = /zog_snapshots/.test(url) && !saved;
      const body = none ? (wantsObject ? "null" : "[]") : JSON.stringify(wantsObject ? row : [row]);
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": none ? "*/0" : "0-0/1" }, body });
    }
    return route.fulfill({ status: 200, contentType: "application/json", headers: { "content-range": "*/0" }, body: wantsObject ? "null" : "[]" });
  });
  await page.route(/\/functions\/v1\/generate-appleseed/, async (route) => {
    if (opts.delayMs) await new Promise((r) => setTimeout(r, opts.delayMs));
    await route.fulfill({ status: 200, contentType: "application/json", json: { appleseed: APPLESEED } });
  });
  return writes;
}

/** Reception → «Find my top talent» → the copy-prompt screen → the paste screen. */
async function toPaste(page: Page, query = "") {
  page.on("console", (m) => { if (m.type() === "error" && /above error/.test(m.text())) console.log("CONSOLE", m.text().slice(0, 700)); });
  page.on("pageerror", (e) => console.log("PAGEERROR", e.message, (e.stack ?? "").split("\n").slice(0, 5).join(" | ")));
  await page.goto(`/zone-of-genius/entry${query}`, { waitUntil: "load" });
  const find = page.getByRole("button", { name: "Find my top talent", exact: true });
  await find.click({ timeout: 20_000 });
  await expect(page.getByText("Which way?")).toBeVisible();
  await page.waitForTimeout(800);
  await find.click({ force: true });
  await page.getByRole("button", { name: "I've got my AI's answer" }).click({ force: true, timeout: 15_000 });
  await expect(page.getByPlaceholder(/Paste your AI/i)).toBeVisible();
}

async function pasteAndReveal(page: Page) {
  await page.getByPlaceholder(/Paste your AI/i).fill(PASTE);
  // The primary breathes (cta-breath), so the stability check never settles: press it by force.
  await page.getByRole("button", { name: /Reveal my top talent/i }).click({ force: true });
}

const chat = (page: Page) => page.getByRole("button", { name: "Chat with us" });

async function shot(page: Page, info: import("@playwright/test").TestInfo, name: string) {
  const dir = path.join("artifacts", "screenshots", info.project.name);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `605-${name}.png`);
  await page.screenshot({ path: file });
  await info.attach(`${info.project.name}-605-${name}`, { path: file, contentType: "image/png" });
}

async function seriousAxe(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map((v) => ({ rule: v.id, nodes: v.nodes.slice(0, 3).map((n) => n.target.join(" ")) }));
}

/** On the sentence stage the 1–10 is only for sight once the 3-second pause is over. */
async function reachSentence(page: Page) {
  await expect(page.getByTestId("reveal-sentence")).toBeVisible({ timeout: 30_000 });
}

test.describe("#605 · Top Talent reveal as initiation", () => {
  test("A3 focus mode + A5 prepare lines: from the copy screen to the wait, only a quiet Back is left", async ({ page }, info) => {
    await mockBackend(page, { delayMs: 10_000 });
    await toPaste(page);

    // Paste screen: focus mode. No Chat bubble, no logo link, one quiet Back.
    await expect(page.getByTestId("focus-back")).toBeVisible();
    await expect(page.getByTestId("focus-back")).toHaveText(/Back/);
    await expect(chat(page)).toHaveCount(0);
    await shot(page, info, "a3-paste-focus");

    // Back goes one step back, and the shell is still quiet there.
    await page.getByTestId("focus-back").click();
    await expect(page.getByRole("button", { name: "I've got my AI's answer" })).toBeVisible();
    await page.getByRole("button", { name: "I've got my AI's answer" }).click({ force: true });
    await expect(page.getByPlaceholder(/Paste your AI/i)).toBeVisible();

    await pasteAndReveal(page);

    // The wait: honest copy kept, four lines one at a time, in Sasha's words.
    const line = page.getByTestId("reveal-prepare-line");
    await expect(page.getByText("This usually takes about 30 seconds. Please keep this page open.")).toBeVisible();
    await expect(line).toHaveText("Take one breath.");
    await shot(page, info, "a5-wait-line-1");
    await expect(line).toHaveText("You'll see one sentence.", { timeout: 8000 });
    await expect(line).toHaveText("10 pierces your heart: a punch in the gut, or a relaxation in the belly. 1 is a complete miss.", { timeout: 8000 });
    await shot(page, info, "a5-wait-line-3");
    await expect(chat(page), "no Chat bubble in the wait").toHaveCount(0);
    expect(await seriousAxe(page), "axe on the wait").toEqual([]);
  });

  test("A6 + A9, rating 8: one sentence alone, the landing, the card, own words v1.1, the sign", async ({ page }, info) => {
    const writes = await mockBackend(page);
    await toPaste(page);
    await pasteAndReveal(page);
    await reachSentence(page);

    // One sentence, alone. The card is not here yet; nothing to press for 3 seconds.
    await expect(page.getByTestId("reveal-sentence")).toHaveText(/I turn a founder's unfinished thoughts into a clear first move/i);
    await expect(page.getByTestId("reveal-card")).toHaveCount(0);
    await expect(page.getByTestId("reveal-land")).toHaveClass(/invisible/);
    expect(await page.getByRole("button", { name: "8", exact: true }).isVisible(), "the 1–10 is hidden during the pause").toBe(false);
    await shot(page, info, "a6-sentence-alone");
    await expect(page.getByTestId("reveal-land")).not.toHaveClass(/invisible/, { timeout: 5000 });

    // The question, the optional body row, one 1–10.
    await expect(page.getByText("How does this land?")).toBeVisible();
    await expect(page.getByText("Where do you feel it?")).toBeVisible();
    for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) await expect(page.getByRole("button", { name: `${n}`, exact: true })).toBeVisible();
    for (const p of ["chest", "belly", "throat", "nowhere"]) await expect(page.getByRole("button", { name: p, exact: true })).toBeVisible();
    await shot(page, info, "a6-land-question");
    expect(await seriousAxe(page), "axe on the sentence stage").toEqual([]);

    await page.getByRole("button", { name: "belly", exact: true }).click();
    await page.getByRole("button", { name: "8", exact: true }).click();

    // The rest of the card, then the normalizing line, then own words (never pre-filled).
    await expect(page.getByTestId("reveal-card")).toBeVisible();
    await expect(page.getByTestId("reveal-card")).toContainText("Signal-to-Form Forging");
    await expect(page.getByTestId("reveal-card")).toContainText("Sensing the unspoken");
    await expect(page.getByTestId("reveal-card")).toContainText("Giving so much clarity to others");
    await expect(page.getByTestId("reveal-normalizing")).toHaveText("What we bring to others is often what's hardest for us. That's how it works.");
    await expect(page.getByTestId("reveal-miss")).toHaveCount(0);
    const field = page.getByLabel("Say it in your own words");
    await expect(field).toHaveValue("");
    // No Save / Share in the card any more; no sales; no second 1–10; no congratulation card.
    await expect(page.getByRole("button", { name: /save image/i })).toHaveCount(0);
    await expect(page.getByText(/\$555|\$37/)).toHaveCount(0);
    await expect(page.getByText("You just articulated")).toHaveCount(0);
    await expect(chat(page)).toHaveCount(0);
    await shot(page, info, "a6-landed-card");
    expect(await seriousAxe(page), "axe on the landing").toEqual([]);

    await field.fill("I help people find the first true sentence.");
    await page.getByRole("button", { name: "Save", exact: true }).click();
    await expect(page.getByRole("status").filter({ hasText: "Saved" })).toBeVisible();
    expect(writes.some((w) => w.body.includes("own_words_version") && w.body.includes('"1.1"')), "own words saved as v1.1").toBe(true);
    // The one rating is written to the one table.
    await expect.poll(() => writes.some((w) => /zog_snapshots/.test(w.url) && w.body.includes("resonance_rating")), { timeout: 5000 }).toBe(true);

    await page.getByTestId("reveal-continue").click();

    // A9: the sign, a screen of its own. Save image / Share are here now.
    const outro = page.getByTestId("reveal-outro");
    await expect(outro).toBeVisible();
    await expect(page.getByTestId("reveal-card")).toHaveCount(0);
    await expect(outro.getByText("Done · Your top talent is saved")).toBeVisible();
    await expect(outro.getByText("Who will you tell your top talent to by Sunday?")).toBeVisible();
    await expect(outro.getByRole("button", { name: /save/i }).first()).toBeVisible();
    await expect(outro.getByRole("button", { name: /share/i }).first()).toBeVisible();
    await expect(outro.getByText("How much did this resonate")).toHaveCount(0);
    await expect(page.getByTestId("focus-back")).toHaveCount(0);
    await shot(page, info, "a9-outro");
    expect(await seriousAxe(page), "axe on the outro").toEqual([]);
  });

  test("A6b, rating 3: the miss path goes straight to own words, the shadow stays, no tests to take", async ({ page }, info) => {
    await mockBackend(page);
    await toPaste(page);
    await pasteAndReveal(page);
    await reachSentence(page);
    await expect(page.getByTestId("reveal-land")).not.toHaveClass(/invisible/, { timeout: 5000 });

    await page.getByRole("button", { name: "3", exact: true }).click();

    await expect(page.getByTestId("reveal-miss")).toHaveText("Thank you for the honesty. You don't have to take these words. You can make your own.");
    const field = page.getByLabel("Say it in your own words");
    await expect(field).toBeFocused();
    await expect(field).toHaveValue("");
    await expect(page.getByTestId("reveal-card")).toContainText("Giving so much clarity to others");
    // Never argue with a miss; nothing sends the player elsewhere.
    await expect(page.getByTestId("reveal-normalizing")).toHaveCount(0);
    await expect(page.locator('a[href^="http"]')).toHaveCount(0);
    await expect(page.getByText(/enneagram|mbti|coach/i)).toHaveCount(0);
    await shot(page, info, "a6b-miss-path");
    expect(await seriousAxe(page), "axe on the miss path").toEqual([]);

    await page.getByTestId("reveal-continue").click();
    await expect(page.getByTestId("reveal-outro")).toBeVisible();
  });

  test("A3: no sales blocks on the build path ($555 / $37) from paste to outro", async ({ page }) => {
    await mockBackend(page);
    await toPaste(page, "?path=build");
    await pasteAndReveal(page);
    await reachSentence(page);
    await expect(page.getByTestId("reveal-land")).not.toHaveClass(/invisible/, { timeout: 5000 });
    await expect(page.getByText(/\$555|\$37/)).toHaveCount(0);
    await page.getByRole("button", { name: "9", exact: true }).click();
    await expect(page.getByTestId("reveal-card")).toBeVisible();
    await expect(page.getByText(/\$555|\$37/)).toHaveCount(0);
    await page.getByTestId("reveal-continue").click();
    await expect(page.getByTestId("reveal-outro")).toBeVisible();
    await expect(page.getByText(/\$555|\$37/)).toHaveCount(0);
  });

  test("reduced motion: the pause stays, the sentence and the lines appear with no fade", async ({ browser }, info) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await mockBackend(page, { delayMs: 5000 });
    await toPaste(page);
    await pasteAndReveal(page);
    const line = page.getByTestId("reveal-prepare-line");
    await expect(line).toHaveText("Take one breath.");
    expect(await line.evaluate((el) => getComputedStyle(el).animationName), "prepare line: no animation").toBe("none");
    await reachSentence(page);
    expect(await page.getByTestId("reveal-sentence").evaluate((el) => getComputedStyle(el).animationName), "sentence: no animation").toBe("none");
    await expect(page.getByTestId("reveal-land")).toHaveClass(/invisible/);
    await expect(page.getByTestId("reveal-land")).not.toHaveClass(/invisible/, { timeout: 5000 });
    await ctx.close();
  });
});
