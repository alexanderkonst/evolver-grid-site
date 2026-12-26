import { expect, test, type Page } from "@playwright/test";

test.use({ hasTouch: true, reducedMotion: "reduce" });
const sentence = "I turn scattered ideas into stories.";
const user = { id: "00000000-0000-4000-8000-000000000956", app_metadata: {}, user_metadata: {} };

async function savedTalent(page: Page) {
  await page.addInitScript((user) => {
    localStorage.setItem("evolver-auth-token", JSON.stringify({
      user, access_token: "e2e.fake.token", refresh_token: "fake", expires_at: Date.now() / 1000 + 3600,
    }));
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

for (const width of [375, 390, 1280]) {
  for (const saved of [false, true]) {
    test(`Waterfall at ${width}px with ${saved ? "saved talent" : "guest"}`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 1280 ? 800 : 844 });
      if (saved) await savedTalent(page);
      await page.goto("/village", { waitUntil: "domcontentloaded" });
      await expect(page.locator(".vl-root")).toHaveAttribute("data-progress", "ready");
      const pin = page.locator('.vl-pin a[href$="/village/waterfall"]');
      await expect(pin).toBeInViewport();
      await expect(pin.locator("..")).toHaveAttribute("data-place-state", saved ? "open" : "closed");
      if (width < 768) await pin.tap();
      else await pin.click();
      await expect(page).toHaveURL(/\/village\/waterfall$/);
      await expect(page.getByRole("img", { name: /closed treasure chest/i })).toBeVisible();
      const open = page.getByRole("button", { name: "Open the chest" });
      await expect(page.getByText(sentence)).toHaveCount(0);
      if (saved) {
        await open.click();
        await expect(page.getByText(sentence)).toBeVisible();
      } else {
        await expect(page.getByText("Save your top talent first")).toBeVisible();
        await expect(open).toHaveCount(0);
      }
    });
  }
}
