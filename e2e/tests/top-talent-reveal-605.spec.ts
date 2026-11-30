import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { mockBackend, PASTE } from "../helpers/revealMock";

/**
 * #605: the Top Talent reveal as an initiation (A3 focus mode, A5 prepare in the wait, A6 one sentence
 * and the landing, A6b the miss path, A9 the sign).
 *
 * Everything the page asks of the backend is answered here: the AI call (`generate-appleseed`) returns a
 * fixed reveal, reads return the player's profile, writes are accepted and recorded. Nothing leaves the
 * machine and no paid call is made. The 3-second holds are real time, not faked.
 */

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

    await page.getByRole("button", { name: "8", exact: true }).click();
    await page.getByRole("button", { name: "belly", exact: true }).click();
    // #631 fix 3: a number only marks; one button takes the rating and goes on.
    await expect(page.getByTestId("reveal-card")).toHaveCount(0);
    await page.getByTestId("reveal-land-confirm").click();

    // The rest of the card, then the normalizing line, then own words (never pre-filled).
    await expect(page.getByTestId("reveal-card")).toBeVisible();
    await expect(page.getByTestId("reveal-card")).toContainText("Signal-to-Form Forging");
    // #631 fix 9: the three talents are the player's own words, cut (never the AI's rewritten label).
    await expect(page.getByTestId("reveal-card")).toContainText("Hearing what a founder cannot yet say");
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
    await page.waitForTimeout(2200); // the badge fills with colour, then the facts follow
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
    await page.getByTestId("reveal-land-confirm").click();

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
    await page.getByTestId("reveal-land-confirm").click();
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
