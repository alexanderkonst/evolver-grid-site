import { expect, test } from "../helpers/guest";

/**
 * Issue #688: /grow/nature shows each episode as its title + its infographic + its video, nothing else
 * (no promise line, no points, no practice card, no See/Understand/Do headings, no Ask-AI card), and the
 * video shows on iPads.
 *
 * Root cause of the iPad no-show: the player box was sized only by CSS `aspect-ratio` over an absolutely
 * positioned iframe. A Safari without `aspect-ratio` (before 15, i.e. older iPads) gives that box height 0,
 * so the iframe has nothing to fill and the video is invisible. The box now takes its height from padding.
 *
 * Runs in every Chromium viewport and, in the `ipad-webkit` projects, on WebKit with iPad descriptors,
 * portrait and landscape.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/nature-688.spec.ts
 */

const COURSE = "/grow/nature";
const CODES = ["N01", "Y01", "Y02", "M01", "M02", "M03", "M04", "W01", "W02", "D01", "D02", "O01"];

const openEpisode = async (page: import("@playwright/test").Page, code: string) => {
  await page.goto(`${COURSE}?ep=${code}`, { waitUntil: "load" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible({ timeout: 25_000 });
  await expect(page.getByTestId("course-episode").locator("iframe").first()).toBeAttached({ timeout: 25_000 });
};

/** The video is on screen with a real 16:9 size, inside the page width. */
const expectVideoShows = async (page: import("@playwright/test").Page, code: string) => {
  const frame = page.getByTestId("course-episode").locator("iframe").first();
  const box = (await frame.boundingBox())!;
  const vp = page.viewportSize()!;
  expect(box, `${code}: the video has a box`).not.toBeNull();
  expect(box.width, `${code}: video width`).toBeGreaterThan(200);
  expect(box.height, `${code}: video height (0 = the box collapsed)`).toBeGreaterThan(110);
  expect(Math.abs(box.width / box.height - 16 / 9), `${code}: 16:9`).toBeLessThan(0.05);
  expect(box.x, `${code}: inside the page, left`).toBeGreaterThanOrEqual(-0.5);
  expect(box.x + box.width, `${code}: inside the page, right`).toBeLessThanOrEqual(vp.width + 0.5);
};

test.describe("/grow/nature · videos and infographics only (#688)", () => {
  for (const code of CODES) {
    test(`${code} shows its title, infographic and video, and no text blocks`, async ({ page }) => {
      await openEpisode(page, code);
      const main = page.getByTestId("course-episode");
      await expect(main.locator("iframe"), `${code}: exactly one video`).toHaveCount(1);
      await expect(main.locator("iframe")).toHaveAttribute("src", /youtube-nocookie\.com\/embed\//);
      await expect(main.getByRole("heading", { level: 2 }), `${code}: its title`).toHaveCount(1);
      await expect(main.getByTestId("infographic-card"), `${code}: its infographic button`).toHaveCount(1);
      await expect(main.getByTestId("infographic-card")).toBeVisible();
      await expectVideoShows(page, code);

      // No explanatory text, no step headings, no Ask-AI card.
      await expect(page.getByTestId("episode-text"), code).toHaveCount(0);
      await expect(page.getByTestId("episode-practice"), code).toHaveCount(0);
      await expect(page.getByTestId("step-see"), code).toHaveCount(0);
      await expect(page.getByTestId("step-understand"), code).toHaveCount(0);
      await expect(page.getByTestId("step-do"), code).toHaveCount(0);
      await expect(page.locator(`[data-testid^="ask-ai"]`), code).toHaveCount(0);
      await expect(main.getByText(/^\s*\d\.\s*(See|Understand|Do)\b/i), code).toHaveCount(0);
      await expect(main.locator("ul"), `${code}: no bullet list`).toHaveCount(0);
    });
  }

  test("the video still shows where CSS aspect-ratio is unsupported (older iPads, emulated)", async ({ page }) => {
    // Switch the property off for the whole page: what Safari before 15 does to the old player box.
    // Injected after load (an init script runs before <html> exists and would do nothing).
    for (const code of ["N01", "M03", "O01"]) {
      await openEpisode(page, code);
      await page.addStyleTag({ content: "*, *::before, *::after { aspect-ratio: auto !important; }" });
      await expect
        .poll(() => page.evaluate(() => getComputedStyle(document.querySelector('[data-testid="course-episode"] iframe')!.parentElement!).aspectRatio))
        .toBe("auto");
      await expectVideoShows(page, code);
    }
  });

  test("prev / next and the contents list still move between episodes", async ({ page }) => {
    await openEpisode(page, "N01");
    const episode = page.getByTestId("course-episode");
    await episode.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page).toHaveURL(/ep=Y01/);
    await expect(episode.locator("iframe")).toHaveAttribute("src", /8IlTh1PDwCg/);
    await episode.getByRole("button", { name: "Previous", exact: true }).click();
    await expect(page).toHaveURL(/ep=N01/);
    // The contents list (the rail beside the episode on wide screens, below it on narrow ones).
    await page.getByRole("navigation", { name: "Course contents" }).getByRole("button", { name: /M02/ }).click();
    await expect(page).toHaveURL(/ep=M02/);
    await expect(episode.locator("iframe")).toHaveAttribute("src", /i1CptJI9kFU/);
  });

  test("the infographic button opens the picture full screen and a tap closes it", async ({ page }) => {
    await openEpisode(page, "Y01");
    await page.getByTestId("infographic-card").click();
    await expect(page.getByTestId("infographic-overlay")).toBeVisible();
    await expect(page.getByTestId("infographic-overlay").locator("img")).toBeVisible();
    await page.getByTestId("infographic-overlay").click({ position: { x: 5, y: 5 } });
    await expect(page.getByTestId("infographic-overlay")).toHaveCount(0);
  });
});
