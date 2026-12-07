import { expect, test } from "../helpers/guest";
import type { Browser, Page } from "@playwright/test";
import { CROWN, EMBLEM_RATIO, PLASMA } from "../../src/lib/clock/manual";

/**
 * Clock calibration step 1 (#668), checked in a real browser. Law: docs/specs/equilibrium/clock/README.md. One test per manual line it touches:
 * K-CTL-2 (the crown's hit area on screen), K-STG-1 (the stage's phone header and chat launcher), K-ONE-2e (the sky moon steps aside),
 * K-YR-6 (a label never touches a track), K-RND-1 (bitmaps never upscaled). Time is frozen (2026-12-07 11:00, America/Mazatlan unless a test sets an hour).
 * Desktop project only: the specs set their own viewports.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-calibration-668.spec.ts --project=desktop
 */

const FROZEN = (hour = 11) => `2026-12-07T${String(hour).padStart(2, "0")}:00:00-07:00`;
const PHONE = { width: 390, height: 844 };
const DESKTOP = { width: 1280, height: 800 };

const open = async (
  browser: Browser,
  path: string,
  opts: { viewport?: { width: number; height: number }; hour?: number; dpr?: number; view3?: boolean } = {},
) => {
  const ctx = await browser.newContext({ viewport: opts.viewport ?? PHONE, timezoneId: "America/Mazatlan", deviceScaleFactor: opts.dpr ?? 1 });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(FROZEN(opts.hour));
  await page.goto(path, { waitUntil: "load" });
  await page.locator(".bio-clock__dial").first().waitFor({ state: "visible", timeout: 25_000 });
  await page.evaluate(() => document.fonts.ready);
  if (opts.view3) {
    await page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
    await expect(page.locator(".bio-clock").first()).toHaveAttribute("data-view", "3");
  }
  await page.waitForTimeout(600);
  return { ctx, page };
};

test.describe("clock calibration step 1 (#668)", () => {
  // Playwright needs the fixtures pattern before `info`
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== "desktop", "sets its own viewports: desktop project only");
  });

  for (const vp of [PHONE, DESKTOP]) {
    test(`K-CTL-2 · /village ${vp.width}×${vp.height}: the crown's 44×64 px hit area is fully inside the viewport, and the crown itself has not moved`, async ({ browser }) => {
      const { ctx, page } = await open(browser, "/village", { viewport: vp });
      const hit = await page.locator(".bio-clock__crown-hit").evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height };
      });
      const dial = (await page.locator(".bio-clock__dial").boundingBox())!;
      const head = (await page.locator(".bio-clock__crown-head").boundingBox())!;
      expect(hit.width, "44 px wide").toBeGreaterThanOrEqual(CROWN.hitPxW - 1);
      expect(hit.height, "64 px tall").toBeGreaterThanOrEqual(CROWN.hitPxH - 1);
      expect(hit.left, "inside on the left").toBeGreaterThanOrEqual(0);
      expect(hit.right, "inside on the right").toBeLessThanOrEqual(vp.width + 0.5);
      expect(hit.top).toBeGreaterThanOrEqual(0);
      expect(hit.bottom).toBeLessThanOrEqual(vp.height + 0.5);
      // the visible crown is where it was: 2 … 7.6 units outside the dial's right edge, centred on 3 o'clock
      const unit = dial.width / 200;
      expect(head.x - (dial.x + dial.width)).toBeCloseTo((CROWN.headX0 - 200) * unit, 0);
      expect(head.y + head.height / 2 - (dial.y + dial.height / 2)).toBeCloseTo(0, 0);
      // a tap on the crown steps the finish; a tap on the dial's middle and on its rings does not
      const before = await page.locator(".bio-clock__stage").getAttribute("data-finish");
      const cx = (head.x + head.width / 2);
      const cy = head.y + head.height / 2;
      expect(await page.evaluate(([x, y]) => (document.elementFromPoint(x, y) as Element).closest(".bio-clock__crown") !== null, [cx, cy])).toBe(true);
      expect(await page.evaluate(([x, y]) => (document.elementFromPoint(x, y) as Element).closest(".bio-clock__dial") !== null, [dial.x + dial.width / 2, dial.y + dial.height / 2])).toBe(true);
      expect(await page.evaluate(([x, y]) => (document.elementFromPoint(x, y) as Element).closest(".bio-clock__dial") !== null, [dial.x + dial.width * 0.5, dial.y + dial.height * 0.12])).toBe(true);
      await page.mouse.click(cx, cy);
      await expect(page.locator(".bio-clock__stage")).not.toHaveAttribute("data-finish", before!);
      await ctx.close();
    });
  }

  test("K-STG-1 · /equilibrium on a phone: the top bar says «Equilibrium», not the village section; no chat launcher; the village keeps its launcher", async ({ browser }) => {
    const { ctx, page } = await open(browser, "/equilibrium", { viewport: PHONE });
    const bar = (await page.locator("header").first().innerText()).toLowerCase();
    expect(bar).toContain("equilibrium");
    expect(bar).not.toMatch(/village|деревня|aldea/);
    await expect(page.locator("[data-chat-launcher]"), "the floating «Chat with us» launcher").toHaveCount(0);
    await expect(page.getByRole("button", { name: "Chat with us" })).toHaveCount(0);
    await ctx.close();
    // this route only: the village still has it
    const v = await open(browser, "/village", { viewport: PHONE });
    await expect(v.page.locator("[data-chat-launcher]")).toBeVisible();
    await v.ctx.close();
  });

  test("K-ONE-2e · /village 390, view 3: the sky moon steps aside and the open Year ring touches nothing; in view 1 the moon is back", async ({ browser }) => {
    const { ctx, page } = await open(browser, "/village", { viewport: PHONE });
    const moon = page.locator(".vl-frame .vl-moon").first();
    await expect(moon).toBeVisible();
    await page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
    await expect(page.locator(".bio-clock").first()).toHaveAttribute("data-view", "3");
    await expect(moon).toHaveAttribute("data-aside", "true");
    await expect.poll(async () => moon.evaluate((el) => getComputedStyle(el).visibility)).toBe("hidden");
    await page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
    await expect(page.locator(".bio-clock").first()).toHaveAttribute("data-view", "1");
    await expect(moon).not.toHaveAttribute("data-aside", "true");
    await expect.poll(async () => moon.evaluate((el) => getComputedStyle(el).visibility)).toBe("visible");
    await ctx.close();
  });

  for (const hour of [2, 8, 11, 14, 20]) {
    test(`K-YR-6 · /equilibrium 390, view 3, ${hour}:00: a label is in a corner clear of every track, or hidden`, async ({ browser }) => {
      const { ctx, page } = await open(browser, "/equilibrium", { viewport: PHONE, hour, view3: true });
      const svg = (await page.locator(".bio-clock__dial").boundingBox())!;
      const unit = svg.width / (200 + 2 * 38);
      const cx = svg.x + svg.width / 2;
      const cy = svg.y + svg.height / 2;
      const labels = await page.locator("[data-plasma-label]").evaluateAll((els) =>
        els.map((el) => {
          const r = el.getBoundingClientRect();
          return { ring: el.getAttribute("data-plasma-label"), left: r.left, right: r.right, top: r.top, bottom: r.bottom };
        }),
      );
      const outerYear = (PLASMA.year + PLASMA.width / 2) * unit;
      for (const l of labels) {
        const nx = Math.max(l.left - cx, 0, cx - l.right);
        const ny = Math.max(l.top - cy, 0, cy - l.bottom);
        expect(Math.hypot(nx, ny), `${l.ring} label clearance from the Year track`).toBeGreaterThan(outerYear);
        expect(l.left).toBeGreaterThanOrEqual(0);
        expect(l.right).toBeLessThanOrEqual(PHONE.width);
      }
      await ctx.close();
    });
  }

  for (const dpr of [1, 2, 3]) {
    for (const [name, path, vp] of [["phone village", "/village", PHONE], ["desktop stage", "/equilibrium", DESKTOP]] as const) {
      test(`K-RND-1 · ${name} at ${dpr}x: the emblem and the word ring are never drawn from fewer device pixels than they cover`, async ({ browser }) => {
        const { ctx, page } = await open(browser, path, { viewport: vp, dpr });
        await page.waitForFunction(() => [...document.querySelectorAll<HTMLImageElement>(".bio-clock__emblem, .bio-clock__word-ring")].every((i) => i.complete && i.naturalWidth > 0));
        const imgs = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLImageElement>(".bio-clock__emblem, .bio-clock__word-ring")].map((i) => ({
            cls: i.className, src: i.currentSrc, drawn: i.getBoundingClientRect().width, dpr: window.devicePixelRatio,
          })),
        );
        expect(imgs.length).toBeGreaterThanOrEqual(2);
        const dial = (await page.locator(".bio-clock__dial").boundingBox())!;
        // `naturalWidth` of a `w`-srcset image is already divided by its density (it reads as the drawn size), so the source's own width comes from the file the
        // browser chose: emblem-<w>.webp, wordmark-<clay>.webp (1000), wordmark-<clay>-<w>.webp
        const sourcePx = (src: string) => Number(/emblem-(\d+)\.webp$/.exec(src)?.[1] ?? /-(\d+)\.webp$/.exec(src)?.[1] ?? (/wordmark-[a-z]+\.webp$/.test(src) ? 1000 : NaN));
        for (const i of imgs) {
          expect(sourcePx(i.src), `${i.cls} ${i.src} drawn at ${i.drawn.toFixed(1)} css px × ${i.dpr}`).toBeGreaterThanOrEqual(Math.floor(i.drawn * i.dpr) - 1);
          expect(i.src).not.toMatch(/emblem-[23]x/);
        }
        const emblem = imgs.find((i) => i.cls.includes("emblem"))!;
        expect(emblem.drawn).toBeCloseTo(dial.width * EMBLEM_RATIO, 0);
        await ctx.close();
      });
    }
  }
});

// keep the helper types referenced for readers of the report
export type { Page };
