import { expect, test, type Locator } from "playwright/test";

const hours = { morning: 8, day: 13, golden: 18, night: 23 };
const viewports = { desktop: { width: 1280, height: 800 }, phone: { width: 390, height: 844 } };

// Seek CSS animations explicitly. Fixed Date controls the light, not the compositor.
// Start the 50s haze near mid-drift so the sample avoids its nearly stationary endpoint.
async function measure(root: Locator, layers: Record<string, string>, reduced: boolean) {
  await root.evaluate(async el => {
    await Promise.all(Array.from(el.querySelectorAll("img"), img => img.decode()));
    await document.fonts.ready;
  });
  const frames: { group: string; boxes: number[][]; png: string }[] = [];
  // The haze and surf span the whole map. For each time, compare the composite
  // to controls with only one group advanced, then check for unexplained pixels.
  for (const ms of [0, 1500, 3000]) {
    for (const group of ms && !reduced ? ["all", "outside", ...Object.keys(layers)] : ["all"]) {
      const boxes = await root.evaluate((el, { ms, group, selector }) => {
        const origin = el.getBoundingClientRect();
        for (const a of el.getAnimations({ subtree: true })) {
          const target = (a.effect as KeyframeEffect).target;
          const advance = group === "all" ||
            (group === "outside" ? !target?.matches(selector) : target?.matches(selector));
          a.pause();
          a.currentTime = (advance ? ms : 0) +
            (a instanceof CSSAnimation && a.animationName === "vl-haze-drift" ? 23000 : 0);
        }
        if (group === "outside") return [];
        return Array.from(el.querySelectorAll(selector), node => {
          const r = node.getBoundingClientRect();
          return [r.left - origin.left, r.top - origin.top, r.right - origin.left, r.bottom - origin.top];
        });
      }, { ms, group, selector: layers[group] ?? Object.values(layers).join(",") });
      frames.push({ group, boxes, png: (await root.screenshot()).toString("base64") });
    }
  }
  return root.evaluate(async (_, frames) => {
    const images = await Promise.all(frames.map(async ({ png }) => {
      const img = new Image();
      img.src = "data:image/png;base64," + png;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      return ctx.getImageData(0, 0, img.width, img.height);
    }));
    const [first, ...rest] = images;
    if (rest.some(f => f.width !== first.width || f.height !== first.height)) throw Error("Map resized");
    const counts: Record<string, number> = { total: 0, outside: 0 };
    const mask = new Uint16Array(first.width * first.height);
    for (const [index, frame] of frames.entries()) {
      const { group, boxes } = frame;
      counts[group] ??= 0;
      if (!index) continue;
      const bit = 1 << frames.findIndex(f => f.group === group);
      const data = images[index].data;
      for (let p = 0; p < mask.length; p++) {
        if (mask[p] & bit) continue;
        const i = p * 4;
        let changed = false;
        for (let c = i; c < i + 4; c++) {
          if (Math.abs(data[c] - first.data[c]) > 2) changed = true;
        }
        if (!changed) continue;
        const x = p % first.width, y = Math.floor(p / first.width);
        if (group !== "all" && group !== "outside" && !boxes.some(([l,t,r,b]) => x+1 > l && x < r && y+1 > t && y < b)) continue;
        mask[p] |= bit;
        counts[group]++;
      }
    }
    counts.total = counts.all;

    return counts;
  }, frames);
}

test.describe.configure({ mode: "parallel" });

for (const [device, viewport] of Object.entries(viewports)) {
  for (const [light, hour] of Object.entries(hours)) {
    test(device + " " + light, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.clock.setFixedTime(new Date(2026, 5, 15, hour));
      const results: Record<string, number | string> = { device, light };
      for (const reduced of [false, true]) {
        await page.emulateMedia({ reducedMotion: reduced ? "reduce" : "no-preference" });
        await page.goto("/village");
        const map = page.locator('[data-testid^="village-light-"][data-top="true"]');
        await expect(map).toHaveAttribute("data-light", light);
        await page.waitForTimeout(1800);
        // Exclude sibling UI and the camera from this map-art measurement.
        await page.addStyleTag({ content: `
          .vl-drift { animation: none !important }
          body * { visibility: hidden !important }
          .vl-light-layer[data-top=true], .vl-light-layer[data-top=true] * { visibility: visible !important }
        ` });
        const layers: Record<string,string> = {
          spray: ".vl-coastal-spray__puff", sway: ".vl-palm-crown", mist: ".vl-waterfall-spray__blob",
        };
        if (light === "night") layers.lights = ".vl-palm-lights .vl-palm-light";
        layers.surf = ".vl-map-surf";
        if (light !== "day") layers.haze = ".vl-map-haze";
        const counts = await measure(map, layers, reduced);
        if (reduced) {
          results.reduced = counts.total;
          expect.soft(counts.total, "reduced map").toBe(0);
        } else {
          Object.assign(results, counts);
          for (const name of Object.keys(layers)) expect.soft(counts[name], name).toBeGreaterThan(0);
          expect.soft(counts.outside, "outside").toBe(0);
        }
        await page.goto("/village/waterfall");
        const scene = page.locator(".vl-place.is-on .vl-chest-frame");
        await expect(scene).toBeVisible();
        await page.waitForTimeout(1500);
        await page.addStyleTag({ content: `
          body * { visibility: hidden !important }
          .vl-place.is-on .vl-chest-frame, .vl-place.is-on .vl-chest-frame * { visibility: visible !important }
        ` });
        const route = await measure(scene, { waterfall: ".vl-waterfall-spray__blob", glow: ".vl-chest-glow" }, reduced);
        if (reduced) {
          results.reducedWaterfall = route.total;
          expect.soft(route.total, "reduced waterfall").toBe(0);
        } else {
          results.waterfall = route.waterfall;
          results.routeOutside = route.outside;
          expect.soft(route.waterfall, "waterfall scene mist").toBeGreaterThan(0);
          expect.soft(route.outside, "outside waterfall").toBe(0);
        }
      }
      await test.info().attach("village-motion", { body: JSON.stringify(results), contentType: "application/json" });
    });
  }
}
