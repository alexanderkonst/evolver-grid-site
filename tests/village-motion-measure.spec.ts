import { test, expect, type Locator } from "../e2e/node_modules/@playwright/test/index.mjs";

const hours = { morning: 8, day: 13, golden: 18, night: 23 };
const layers = {
  haze: ".vl-map-haze",
  surf: ".vl-map-surf",
  spray: ".vl-coastal-spray__puff",
  sway: ".vl-palm-crown",
  lights: ".vl-palm-lights .vl-palm-light",
  mist: ".vl-waterfall-spray__blob",
};

// CSS timelines run independently of Date. Seek running animations only, leaving
// reduced motion untouched. Freeze unrelated UI painted over the scene clip.
async function measure(root: Locator, selectors: Record<string, string>, reduce: boolean) {
  const page = root.page();
  await root.locator("img").evaluateAll(images => Promise.all(images.map(img => img.decode())));
  await page.evaluate(() => document.fonts.ready);
  // Allow the guest skin and mobile header layout to settle before fixing the clip.
  await page.waitForTimeout(1600);
  // Page screenshots include overlapping siblings. Keep the original layout
  // while excluding pins and text that are outside the scene subtree.
  await root.evaluate(async el => {
    // The camera zoom changes the map bounds and moves the chest background.
    const animations = document.getAnimations().filter(a => {
      const target = (a.effect as KeyframeEffect)?.target;
      return target && (target.contains(el) || el.contains(target));
    });
    for (const a of animations) {
      if (a instanceof CSSAnimation && a.animationName === "vl-burns") {
        a.pause();
        a.currentTime = 0;
      }
    }
    await Promise.all(animations.filter(a => a.playState === "running" &&
      a.effect!.getComputedTiming().endTime !== Infinity).map(a => a.finished.catch(() => {})));
    // Setting opacity alone starts the waterfall sky veil's 1.5s fade.
    // Include siblings mounted later, too, without changing scene layout.
    el.setAttribute("data-motion-scene", "");
    const style = document.createElement("style");
    style.textContent = `
      body:has([data-motion-scene]) > :not([data-motion-scene], :has([data-motion-scene])),
      body :has([data-motion-scene]) > :not([data-motion-scene], :has([data-motion-scene])) {
        transition: none !important;
        opacity: 0 !important;
      }`;
    document.head.append(style);
  });
  // The square scene can extend beyond the viewport. Use the same visible
  // origin for the screenshot and the layer boxes throughout the sample.
  const bounds = await root.boundingBox();
  const viewport = page.viewportSize();
  if (!bounds || !viewport) throw Error("Missing scene bounds or viewport");
  const x = Math.max(0, Math.floor(bounds.x));
  const y = Math.max(0, Math.floor(bounds.y));
  const clip = {
    x, y,
    width: Math.min(viewport.width, Math.ceil(bounds.x + bounds.width)) - x,
    height: Math.min(viewport.height, Math.ceil(bounds.y + bounds.height)) - y,
  };
  const counts: Record<string, number> = {};
  const known = Object.values(selectors).join(",");
  for (const [name, selector] of Object.entries(selectors)) {
    await expect(root.locator(selector).first()).toBeVisible();
    counts[name] = 0;
  }
  // Full-size surf and haze would make an outside-box check vacuous.
  // First sample with all known layers held still, then advance one at a time.
  const groups = reduce ? { reduced: "" } : {
    outside: "", ...(Object.keys(selectors).length > 1 ? { combined: known } : {}), ...selectors,
  };
  for (const [name, selector] of Object.entries(groups)) {
    const frames = [];
    for (const ms of [0, 1500, 3000]) {
      if (!selector && ms) await page.waitForTimeout(1500);
      const boxes = await root.evaluate(async (el, { known, selector, ms, reduce, clip }) => {
        if (!reduce) {
          for (const node of el.querySelectorAll(known)) {
            for (const a of node.getAnimations()) {
              if (a.playState === "paused" && !a.id) continue;
              a.id = "sample";
              a.pause();
              // Start mid-drift so the 50s haze clears the noise threshold.
              const start = node.matches(".vl-map-haze") ? 23000 : 3000;
              a.currentTime = start + (selector && node.matches(selector) ? ms : 0);
            }
          }
        }
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const origin = clip;
        return selector ? [...el.querySelectorAll(selector)].map(node => {
          const r = node.getBoundingClientRect();
          return [r.left-origin.x, r.top-origin.y, r.right-origin.x, r.bottom-origin.y];
        }) : [];
      }, { known, selector, ms, reduce, clip });
      frames.push({ boxes, png: (await page.screenshot({ clip })).toString("base64") });
    }
    const result = await page.evaluate(async frames => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
      const pixels = [];
      for (const { png } of frames) {
        const img = new Image();
        img.src = "data:image/png;base64," + png;
        await img.decode();
        if (pixels.length && (img.width !== canvas.width || img.height !== canvas.height))
          throw Error("Scene resized during measurement");
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        pixels.push(ctx.getImageData(0, 0, img.width, img.height).data);
      }
      const boxes = frames.flatMap(f => f.boxes);
      let inside = 0, outside = 0;
      const [a,b,c] = pixels;
      for (let i = 0; i < a.length; i += 4) {
        for (let j = i; j < i + 4; j++) {
          if (Math.max(a[j],b[j],c[j]) - Math.min(a[j],b[j],c[j]) <= 2) continue;
          const x = i / 4 % canvas.width, y = Math.floor(i / 4 / canvas.width);
          if (boxes.some(([l,t,r,d]) => x >= Math.floor(l) && x <= Math.ceil(r) &&
              y >= Math.floor(t) && y <= Math.ceil(d))) inside++;
          else outside++;
          break;
        }
      }
      return { inside, outside };
    }, frames);
    counts[name] = selector ? result.inside : result.outside;
    expect.soft(result.outside, name + " outside").toBe(0);
    if (selector) expect.soft(result.inside, name).toBeGreaterThan(0);
  }
  return counts;
}

for (const [device, viewport] of Object.entries({
  desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 },
})) {
  for (const [light, hour] of Object.entries(hours)) {
    for (const reduce of [false, true]) {
      test(`${device} ${light} ${reduce ? "reduced" : "motion"}`, async ({ page }) => {
        // Village presence is a live Supabase Realtime channel: other players, and the other
        // workers of this very run, join and leave it and their lights appear and vanish
        // mid-measurement. Answer the socket with silence so the scene has no other lights.
        await page.routeWebSocket(/\/realtime\/v1\/websocket/, () => {});
        await page.setViewportSize(viewport);
        await page.emulateMedia({ reducedMotion: reduce ? "reduce" : "no-preference" });
        await page.clock.setFixedTime(new Date(2026, 2, 20, hour));
        await page.goto("/village", { waitUntil: "domcontentloaded" });
        const map = page.locator(`[data-testid="village-light-${light}"][data-top=true]`);
        await expect(map).toBeVisible();
        const active = Object.fromEntries(Object.entries(layers).filter(([key]) =>
          (key !== "lights" || light === "night") && (key !== "haze" || light !== "day")));
        const village = await measure(map, active, reduce);
        await page.goto("/village/waterfall", { waitUntil: "domcontentloaded" });
        const scene = page.locator(".vl-place.is-on .vl-chest-frame");
        await expect(scene).toBeVisible();
        const waterfall = await measure(scene, { glow: ".vl-chest-glow" }, reduce);
        await test.info().attach("motion", {
          contentType: "application/json",
          body: JSON.stringify({ device, light, reduce, village, waterfall }),
        });
      });
    }
  }
}
