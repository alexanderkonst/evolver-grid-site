import { expect, test } from "../helpers/guest";

/**
 * Issue #688: the Nature course page is videos only. Every episode is its title, one short line, its infographic
 * button and its video; no explanatory text, no See / Understand / Do headings, no Ask AI cards. It must show on
 * iPads (WebKit, portrait and landscape; the `ipad-webkit` projects) as well as in the four Chromium viewports.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/nature-688.spec.ts
 */

const CODES = ["N01", "Y01", "Y02", "M01", "M02", "M03", "M04", "W01", "W02", "D01", "D02", "O01"];

test.describe("/grow/nature", () => {
  test("DoD 1 · shows all 12 episode videos (iframes), in order, each with its title and infographic button", async ({ page }, info) => {
    const res = await page.goto("/grow/nature", { waitUntil: "load" });
    expect(res?.status()).toBeLessThan(400);
    await expect(page.getByRole("heading", { level: 1, name: "Nature" })).toBeVisible({ timeout: 25_000 });

    // Players mount as they come near the screen: walk down the page, as a visitor does.
    for (const code of CODES) {
      const episode = page.locator(`[data-testid="episode-${code}"]`);
      await episode.scrollIntoViewIfNeeded();
      await expect(episode.getByRole("heading", { level: 2 }), `${code} title`).toBeVisible();
      await expect(episode.locator('[data-testid="infographic-card"]'), `${code} infographic button`).toBeVisible();
      const frame = episode.locator("iframe");
      await expect(frame, `${code} video`).toHaveCount(1);
      await expect(frame).toHaveAttribute("src", /youtube-nocookie\.com\/embed\/[\w-]+/);
      const box = (await frame.boundingBox())!;
      expect(box.width, `${code} video width`).toBeGreaterThan(200);
      expect(box.height, `${code} video height`).toBeGreaterThan(100);
    }

    const ids = await page.locator('[data-testid^="episode-video-"] iframe').evaluateAll((els) => els.map((el) => (el as HTMLIFrameElement).src));
    expect(ids).toHaveLength(12);
    expect(new Set(ids).size, "twelve different videos").toBe(12);

    // The page stays inside the screen: no sideways scroll.
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(1);
  });

  test("DoD 2 · no extra text blocks: no points, practice, Ask AI, step headings or lead paragraph", async ({ page }) => {
    await page.goto("/grow/nature", { waitUntil: "load" });
    await expect(page.locator('[data-testid="episode-N01"]')).toBeVisible({ timeout: 25_000 });

    for (const testId of ["episode-text", "episode-practice", "step-see", "step-understand", "step-do", "course-infographic-card"]) {
      await expect(page.locator(`[data-testid="${testId}"]`), testId).toHaveCount(0);
    }
    await expect(page.locator('[data-testid^="ask-ai-"]')).toHaveCount(0);
    await expect(page.locator("main textarea")).toHaveCount(0);
    for (const heading of ["See", "Understand", "Do"]) {
      await expect(page.getByRole("heading", { name: new RegExp(`^\\d · ${heading}$`) }), heading).toHaveCount(0);
    }
    await expect(page.getByText("Start with N01.")).toHaveCount(0);

    // Per episode: one title and at most one short line, never a list or a paragraph of points.
    for (const code of CODES) {
      const episode = page.locator(`[data-testid="episode-${code}"]`);
      await expect(episode.locator("ul, ol, textarea"), `${code} lists`).toHaveCount(0);
      expect(await episode.locator("p").count(), `${code} lines under the title`).toBeLessThanOrEqual(1);
      const words = await episode.locator("p").evaluateAll((els) => els.map((el) => (el.textContent ?? "").trim().split(/\s+/).length));
      for (const n of words) expect(n, `${code} line length`).toBeLessThanOrEqual(14);
    }
  });

  test("DoD 3 · the infographic button opens the image full screen and a tap closes it", async ({ page }) => {
    await page.goto("/grow/nature", { waitUntil: "load" });
    const card = page.locator('[data-testid="episode-N01"] [data-testid="infographic-card"]');
    await expect(card).toBeVisible({ timeout: 25_000 });
    await card.click();
    const overlay = page.locator('[data-testid="infographic-overlay"]');
    await expect(overlay).toBeVisible();
    await expect(overlay.locator("img")).toHaveAttribute("src", "/infographics/courses/nature/N01.png");
    await overlay.click();
    await expect(overlay).toHaveCount(0);
  });

  test("DoD 4 · the contents list stays and takes you to an episode; a ?ep= link opens at it", async ({ page }, info) => {
    await page.goto("/grow/nature", { waitUntil: "load" });
    await expect(page.locator('[data-testid="episode-N01"]')).toBeVisible({ timeout: 25_000 });
    const entry = page.getByRole("navigation", { name: "Course contents" }).getByRole("button", { name: /M02/ });
    await entry.scrollIntoViewIfNeeded();
    await entry.click();
    await expect(page.locator('[data-testid="episode-M02"]')).toBeInViewport({ timeout: 10_000 });
    await expect(page.locator('[data-testid="episode-M02"] iframe')).toBeVisible();
    await page.screenshot({ path: `artifacts/screenshots/${info.project.name.replace(/\W+/g, "_")}/nature-688-contents.png` });

    await page.goto("/grow/nature?ep=W02", { waitUntil: "load" });
    await expect(page.locator('[data-testid="episode-W02"]')).toBeInViewport({ timeout: 15_000 });
  });

  test("DoD 5 · evidence: first screen", async ({ page }, info) => {
    await page.goto("/grow/nature", { waitUntil: "load" });
    await expect(page.locator('[data-testid="episode-N01"] iframe')).toBeVisible({ timeout: 25_000 });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `artifacts/screenshots/${info.project.name.replace(/\W+/g, "_")}/nature-688.png`, fullPage: false });
  });
});
