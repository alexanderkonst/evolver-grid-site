import { expect, test, type Page } from "@playwright/test";

/**
 * Biologic clock after issue #652 (spec docs/specs/equilibrium/biologic_clock_rings_spec.md): the clock shows on iPads (also with no container
 * units or dvh), the clay texture is on screen, the text panel is gone, and the «Open Equilibrium →» door leads to /build/equilibrium.
 * Guest view, no sign-in. Runs in every Chromium viewport and, in the `ipad-webkit` projects, on WebKit with iPad descriptors, both orientations.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-door-652.spec.ts
 */

const open = async (page: Page, path: string) => {
  await page.goto(path, { waitUntil: "load" });
  await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 25_000 });
  await page.waitForTimeout(500);
};

test.describe("/equilibrium", () => {
  test("the dial is drawn, inside the stage, centred; no text panel; one door", async ({ page }) => {
    await open(page, "/equilibrium");
    const vp = page.viewportSize()!;
    const stage = (await page.locator(".clock-stage").boundingBox())!;
    const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
    expect(stage.height, "the stage is not collapsed").toBeGreaterThan(200);
    expect(dial.width, "the dial has a size").toBeGreaterThan(150);
    expect(dial.x).toBeGreaterThanOrEqual(stage.x - 0.5);
    expect(dial.x + dial.width).toBeLessThanOrEqual(stage.x + stage.width + 0.5);
    expect(dial.y).toBeGreaterThanOrEqual(0);
    expect(Math.abs(dial.x + dial.width / 2 - (stage.x + stage.width / 2)), "centred").toBeLessThanOrEqual(3);
    const door = (await page.locator(".bio-clock__door").boundingBox())!;
    expect(door.y + door.height, "door on screen").toBeLessThanOrEqual(vp.height);
    await expect(page.locator(".bio-clock__readout")).toHaveCount(0);
    await expect(page.locator(".bio-clock__door")).toHaveCount(1);
    await expect(page.locator(".clock-stage__control--link")).toHaveCount(0);
  });

  test("the dial is drawn without container units or dvh (the old-iPad path, emulated)", async ({ page }) => {
    await page.goto("/equilibrium", { waitUntil: "load" });
    await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 25_000 });
    const before = (await page.locator(".bio-clock__stage").boundingBox())!;
    // Switch the progressive rules off: no size containment, and the dial's size from the fallback rule that the page wrote.
    await page.evaluate(() => {
      const css = [...document.querySelectorAll("style")].map((s) => s.textContent ?? "").find((t) => t.includes(".clock-stage .bio-clock{--bc-size:")) ?? "";
      const fallback = /\.clock-stage \.bio-clock\{--bc-size:(.*?);\}@supports/.exec(css)?.[1];
      if (!fallback) throw new Error("the page wrote no fallback size rule");
      const el = document.createElement("style");
      el.textContent = `.clock-stage{container-type:normal !important;height:calc(var(--stage-vh, 100vh) - var(--stage-top, 0px)) !important}.clock-stage .bio-clock{--bc-size:${fallback} !important}`;
      document.head.appendChild(el);
    });
    await page.waitForTimeout(400);
    const stage = (await page.locator(".clock-stage").boundingBox())!;
    const dial = (await page.locator(".bio-clock__stage").boundingBox())!;
    expect(stage.height).toBeGreaterThan(200);
    expect(dial.width, "same size as with container units, within 2 px of rounding").toBeGreaterThan(before.width - 2);
    expect(dial.width).toBeLessThan(before.width + 2);
    expect(dial.x).toBeGreaterThanOrEqual(stage.x - 0.5);
    expect(dial.x + dial.width).toBeLessThanOrEqual(stage.x + stage.width + 0.5);
    expect(Math.abs(dial.x + dial.width / 2 - (stage.x + stage.width / 2))).toBeLessThanOrEqual(3);
  });

  test("a tap on the dial toggles dial ↔ dial + Year and Day, and never opens text", async ({ page }) => {
    await open(page, "/equilibrium");
    const clock = page.locator(".bio-clock").first();
    await expect(clock).toHaveAttribute("data-view", "1");
    await page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
    await expect(clock).toHaveAttribute("data-view", "3");
    await expect(page.locator('[data-ring="year"], [data-ring="day"]').first()).toBeAttached();
    await expect(page.locator(".bio-clock__readout")).toHaveCount(0);
    await page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
    await expect(clock).toHaveAttribute("data-view", "1");
  });

  test("the door: «Open Equilibrium →», >= 44 px, focusable, goes to /build/equilibrium", async ({ page }) => {
    await open(page, "/equilibrium");
    const door = page.getByRole("link", { name: /Open Equilibrium/ });
    await expect(door).toBeVisible();
    await expect(door).toHaveAttribute("href", "/build/equilibrium");
    expect((await door.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await door.focus();
    await expect(door).toBeFocused();
    await door.click();
    // /build/equilibrium sits behind the player gate: a guest lands on the gate's entry. Either way the stage is left through the link.
    await expect(page).not.toHaveURL(/\/equilibrium$/);
  });

  test("the clay is ONE disc image (approved 7de0256 file), not a repeating tile, and the moonlit brightness is the original 0.55 … 1", async ({ page }) => {
    await open(page, "/equilibrium");
    const tile = await page.locator(".bio-clock__tile").first().evaluate((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return { image: cs.backgroundImage, size: cs.backgroundSize, repeat: cs.backgroundRepeat, w: r.width, h: r.height };
    });
    expect(tile.image).toContain("/assets/equilibrium/clay/clay-moonlit.webp");
    expect(tile.size).toBe("100% 100%");
    expect(tile.repeat).toBe("no-repeat");
    expect(Math.abs(tile.w - tile.h)).toBeLessThan(1);
    const brightness = await page.locator(".bio-clock__disc").first().evaluate((el) => getComputedStyle(el).filter);
    const m = /brightness\(([\d.]+)\)/.exec(brightness);
    if (m) expect(Number(m[1])).toBeGreaterThanOrEqual(0.55);
    // the image really loaded (not a broken URL) and is the 384 px disc
    const loaded = await page.evaluate(
      (url) => new Promise<boolean>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img.naturalWidth === 384 && img.naturalHeight === 384);
        img.onerror = () => resolve(false);
        img.src = url;
      }),
      "/assets/equilibrium/clay/clay-moonlit.webp",
    );
    expect(loaded).toBe(true);
  });
});

for (const path of ["/village"]) {
  test(`${path}: the dial is drawn, no text panel, the door is there and >= 44 px`, async ({ page }) => {
    await open(page, path);
    await expect(page.locator(".bio-clock__readout")).toHaveCount(0);
    const door = page.locator(".moon-dial .bio-clock__door");
    await expect(door).toBeVisible();
    await expect(door).toHaveAttribute("href", "/build/equilibrium");
    expect((await door.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await page.locator(".moon-dial .bio-clock__dial").first().click({ force: true });
    await expect(page.locator(".moon-dial .bio-clock")).toHaveAttribute("data-view", "3");
    await expect(page.locator(".bio-clock__readout")).toHaveCount(0);
  });
}
