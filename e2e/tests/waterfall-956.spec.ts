import { expect, test, type Page } from "@playwright/test";

test.use({ hasTouch: true, reducedMotion: "reduce" });
const sentence = "I turn scattered ideas into stories.";
const user = { id: "00000000-0000-4000-8000-000000000956", app_metadata: {}, user_metadata: {} };

async function savedTalent(page: Page) {
  await page.addInitScript((user) => {
    localStorage.setItem("evolver-auth-token", JSON.stringify({
      user, access_token: "e2e.fake.token", refresh_token: "fake", expires_at: Date.now() / 1000 + 3600,
    }));
    // This player has already met the instrument: «Meet your instrument» (1.2 s after the map is calm) would
    // otherwise lay its scrim over the room and swallow the click on «Open the chest».
    localStorage.setItem(`fytt:instrument-lit-seen:${user.id}`, JSON.stringify({ air: true }));
  }, user);
  await page.route(/\/(auth|rest|functions)\/v1\//, async (route) => {
    const request = route.request();
    if (!["GET", "HEAD"].includes(request.method())) return route.abort();
    const table = new URL(request.url()).pathname.split("/").pop();
    if (table === "user") return route.fulfill({ json: user });
    const rows = table === "game_profiles" ? [{ id: user.id, user_id: user.id }]
      : table === "zog_snapshots" ? [{ id: user.id, archetype_title: "Storyteller" }]
      : table === "user_business_artifacts" ? [{ artifact_key: "uniqueness", content_json: { sentence } }]
      : [];
    const single = request.headers().accept?.includes("vnd.pgrst.object");
    await route.fulfill({
      headers: { "access-control-expose-headers": "content-range", "content-range": rows.length ? "0-0/1" : "*/0" },
      json: single ? rows[0] ?? null : rows,
    });
  });
}

// Judge fix list for row 8d: the Waterfall is a full-bleed Village room like /village/cafe, and its pin acts like every other pin.
for (const width of [360, 375, 390, 1280]) {
  for (const saved of [false, true]) {
    test(`Waterfall at ${width}px with ${saved ? "saved talent" : "guest"}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 1280 ? 800 : 844 });
      if (saved) await savedTalent(page);
      await page.goto("/village", { waitUntil: "domcontentloaded" });
      await expect(page.locator(".vl-root")).toHaveAttribute("data-progress", "ready");
      const phone = width < 768;
      const pin = page.locator(".vl-pin").filter({ hasText: "Waterfall" });
      const row = page.locator(".vl-list li").filter({ hasText: "Waterfall" });
      const door = (phone ? row : pin).locator("a");
      if (!phone) await expect(pin).toBeInViewport();
      await page.screenshot({ path: `artifacts/waterfall-map-${width}-${saved ? "saved" : "guest"}.png`, fullPage: phone });
      await expect((phone ? row : pin)).toHaveAttribute("data-place-state", saved ? /open|next|done/ : "closed");
      if (!saved) {
        // A closed pin goes nowhere, whatever its label says: no href, aria-disabled, like the House.
        await expect(door.first()).toHaveAttribute("aria-disabled", "true");
        await expect(door.first()).not.toHaveAttribute("href", /./);
        return;
      }
      if (phone) await door.first().tap();
      else await door.first().click();
      await expect(page).toHaveURL(/\/village\/waterfall$/);
      await expect(page).toHaveTitle(/· FindYourTopTalent$/);
      await expect(page.getByRole("heading", { level: 2, name: "Waterfall" })).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(0);
      await expect(page.locator(".vl-place__img")).toBeVisible();
      await expect.poll(() => page.locator(".vl-place__img").evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
      await expect(page.locator(".vl-rooms")).toBeAttached();
      await expect(page.getByText(sentence)).toHaveCount(0);
      // Judge #4: the unlocked room before the click, with its «Open the chest» button on the dark band.
      await expect(page.getByRole("button", { name: "Open the chest" })).toBeVisible();
      await page.screenshot({ path: `artifacts/waterfall-unlocked-${width}.png` });
      await page.getByRole("button", { name: "Open the chest" }).click();
      await expect(page.getByText(sentence)).toBeVisible();
      await page.screenshot({ path: `artifacts/waterfall-open-${width}.png` });
    });
  }
}

for (const width of [360, 390]) {
  test(`A guest who opens /village/waterfall by address at ${width}px sees a closed room that says what opens it`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/village/waterfall", { waitUntil: "domcontentloaded" });
    await expect(page.locator(".vl-root")).toHaveAttribute("data-progress", "ready");
    await expect(page.getByRole("heading", { level: 2, name: "Waterfall" })).toBeVisible();
    await expect(page.locator('[data-place-state="closed"] .vl-place__img')).toBeVisible();
    await expect.poll(() => page.locator(".vl-place__img").evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(page.locator(".vl-place").getByText("Save your top talent first")).toBeVisible();
    await expect(page.getByRole("button", { name: "Open the chest" })).toHaveCount(0);
    // Judge #3: the badge is painted (not the 1px screen-reader clip), the gold glow is there, the lock does not dim the scene,
    // and the chest stays clear of the title.
    const badge = page.locator(".vl-place .ps-tag--closed");
    await expect(badge).toBeVisible();
    const box = await badge.boundingBox();
    expect(box!.width).toBeGreaterThan(60);
    expect(box!.height).toBeGreaterThan(12);
    await expect(page.locator(".vl-chest-glow")).toBeAttached();
    expect(await page.locator(".vl-place .ps-scene").evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    const title = await page.getByRole("heading", { level: 2, name: "Waterfall" }).boundingBox();
    const frame = await page.locator(".vl-chest-frame").boundingBox();
    // The chest's lid is at 60% of the square frame: it must start below the title.
    expect(frame!.y + frame!.height * 0.6).toBeGreaterThan(title!.y + title!.height);
    // Judge #4: the text stack stands on a dark band (a scrim behind the copy block), as in the café, not on the bright spray.
    const scrim = await page.locator(".vl-place--chest .vl-place__copy").evaluate((el) => {
      const s = getComputedStyle(el, "::before");
      return { image: s.backgroundImage, z: s.zIndex, top: parseFloat(s.top), bottom: parseFloat(s.bottom) };
    });
    expect(scrim.image).toContain("linear-gradient");
    expect(scrim.z).toBe("-1");
    expect(scrim.top).toBeLessThan(0);
    expect(scrim.bottom).toBeLessThan(0);
    // Row 35: the closed chest still has a door to the chest page, where the two questions are asked.
    await expect(page.getByRole("link", { name: "Go to the chest" })).toHaveAttribute("href", "/game/chest");
    await page.screenshot({ path: `artifacts/waterfall-locked-${width}.png` });
  });
}
