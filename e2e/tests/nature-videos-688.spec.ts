import type { Page } from "@playwright/test";
import { expect, test } from "../helpers/guest";

/**
 * Nature course, videos only (issue #688, Sasha 2026-12-09, feedback from Eva): on an iPad /grow/nature did not
 * show, and the page carried too much text. The page is now the course name, one subtitle, and per episode its
 * title and its video, plus the contents, prev / next and the outro door.
 *
 * Guest view, no sign-in. Runs in every Chromium viewport and, in the `ipad-webkit` projects, on WebKit with
 * iPad descriptors, both orientations (e2e/playwright.config.ts).
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/nature-videos-688.spec.ts
 */

/** The 12 final video ids (src/data/courses/nature.ts), in course order. */
const EPISODES: [code: string, youtubeId: string][] = [
  ["N01", "RicCzZRxxdY"],
  ["Y01", "8IlTh1PDwCg"],
  ["Y02", "d3sPfT2ZzYA"],
  ["M01", "SeHdxBilEAw"],
  ["M02", "i1CptJI9kFU"],
  ["M03", "Ogboj-Wv2oE"],
  ["M04", "I2z6hYYOa3Y"],
  ["W01", "FcPJXzTuIZ0"],
  ["W02", "zjdS0UFPSm8"],
  ["D01", "OJpPZ3VD38M"],
  ["D02", "mMLGPNZhlPE"],
  ["O01", "rwAXisJNvQ4"],
];

/** Every blocked kind of text: the See / Understand / Do headings, points, practice, infographic cards, Ask AI. */
const GONE = [
  '[data-testid="step-see"]',
  '[data-testid="step-do"]',
  '[data-testid="episode-text"]',
  '[data-testid="episode-practice"]',
  '[data-testid="infographic-card"]',
  '[data-testid="course-infographic-card"]',
  '[data-testid^="ask-ai-"]',
  '[data-testid="course-version-info"]',
  '[data-testid="course-episode"] textarea',
  '[data-testid="course-episode"] img[src*="/infographics/"]',
];

const EPISODE = '[data-testid="course-episode"]';
const VIDEO = 'iframe[src*="youtube-nocookie.com/embed/"]';

const openNature = async (page: Page, path = "/grow/nature") => {
  await page.goto(path, { waitUntil: "load" });
  await expect(page.getByRole("heading", { level: 1, name: "Nature" })).toBeVisible({ timeout: 25_000 });
  await expect(page.locator(VIDEO)).toHaveCount(1);
};

test.describe("/grow/nature, videos only", () => {
  test("loads and shows the first episode: title and a video that fits the screen", async ({ page }, testInfo) => {
    await openNature(page);
    const vp = page.viewportSize()!;

    await expect(page.getByRole("heading", { level: 2, name: "Nothing Is Wrong With You" })).toBeVisible();
    const video = page.locator(VIDEO);
    await expect(video).toHaveAttribute("src", /embed\/RicCzZRxxdY/);
    await video.scrollIntoViewIfNeeded();
    const box = (await video.boundingBox())!;
    expect(box.width, "the video has a width").toBeGreaterThan(200);
    expect(box.height, "the video has a height").toBeGreaterThan(110);
    expect(Math.abs(box.width / box.height - 16 / 9), "16:9, not collapsed").toBeLessThan(0.05);
    expect(box.x, "inside the screen, left").toBeGreaterThanOrEqual(-0.5);
    expect(box.x + box.width, "inside the screen, right").toBeLessThanOrEqual(vp.width + 0.5);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "no sideways scroll").toBeLessThanOrEqual(1);

    await page.screenshot({ path: testInfo.outputPath("nature-first-episode.png") });
    await testInfo.attach("nature-first-episode", { path: testInfo.outputPath("nature-first-episode.png"), contentType: "image/png" });
  });

  test("every one of the 12 episodes shows its own video through the contents", async ({ page }) => {
    await openNature(page);
    const contents = page.getByRole("navigation", { name: /course contents/i });
    await expect(contents.getByRole("button")).toHaveCount(EPISODES.length);

    for (const [code, youtubeId] of EPISODES) {
      await contents.getByRole("button", { name: new RegExp(`^${code}\\b`) }).click();
      await expect(page).toHaveURL(new RegExp(`[?&]ep=${code}\\b`));
      const video = page.locator(VIDEO);
      await expect(video, `${code}: one video`).toHaveCount(1);
      await expect(video, `${code}: its own id`).toHaveAttribute("src", new RegExp(`embed/${youtubeId}`));
      await video.scrollIntoViewIfNeeded();
      const box = (await video.boundingBox())!;
      expect(box.width, `${code}: the video has a size`).toBeGreaterThan(200);
      expect(box.height, `${code}: the video has a size`).toBeGreaterThan(110);
      await expect(page.locator(`${EPISODE} h2`).first(), `${code}: a title`).not.toBeEmpty();
    }
  });

  for (const [code, youtubeId] of EPISODES) {
    test(`${code}: a deep link opens that episode, with no extra text blocks`, async ({ page }) => {
      await openNature(page, `/grow/nature?ep=${code}`);
      await expect(page.locator(VIDEO)).toHaveAttribute("src", new RegExp(`embed/${youtubeId}`));
      for (const selector of GONE) await expect(page.locator(selector), selector).toHaveCount(0);
      // No section headings between the title and the video, no practice / points list.
      await expect(page.getByRole("heading", { name: /^\s*[123]\s*·\s*(See|Understand|Do)\s*$/i }), "step headings").toHaveCount(0);
      if (code !== "O01") await expect(page.locator(`${EPISODE} h3`), "no sub-headings").toHaveCount(0);
      await expect(page.locator(`${EPISODE} ul`), "no bullet list").toHaveCount(0);
      // The only prose on the page besides navigation: the subtitle under the course name.
      await expect(page.getByText("Aligns You With Natural Rhythms")).toHaveCount(1);
      await expect(page.getByText(/Start with N01/)).toHaveCount(0);
      await expect(page.getByText(/Living mini-training/)).toHaveCount(0);
    });
  }

  test("keeps the navigation: contents, progress, previous / next, back to the landing", async ({ page }) => {
    await openNature(page, "/grow/nature?ep=M01");
    await expect(page.getByRole("navigation", { name: /course contents/i })).toBeVisible();
    await expect(page.getByRole("progressbar")).toHaveCount(1);
    await page.getByRole("button", { name: /^next$/i }).click();
    await expect(page).toHaveURL(/[?&]ep=M02\b/);
    await expect(page.locator(VIDEO)).toHaveAttribute("src", /embed\/i1CptJI9kFU/);
    await page.getByRole("button", { name: /^previous$/i }).click();
    await expect(page).toHaveURL(/[?&]ep=M01\b/);
    await expect(page.getByRole("link", { name: /about this mini-training/i })).toHaveAttribute("href", "/academy/nature");
  });

  test("the last episode still ends at Equilibrium", async ({ page }) => {
    await openNature(page, "/grow/nature?ep=O01");
    await expect(page.getByRole("link", { name: /open equilibrium/i })).toHaveAttribute("href", "/equilibrium");
  });

  test("no script error while the page loads", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await openNature(page);
    await page.waitForTimeout(1000);
    expect(errors, "uncaught errors on /grow/nature").toEqual([]);
  });
});
