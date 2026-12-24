import { expect, test } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";
import { chestKeyCopy } from "../../src/data/chestKeyCopy";

const forbidden = /не готов|уровень|фильтр|доступ закрыт|not ready|level|filter|access (closed|denied)|no estás list[oa]|nivel|filtro|acceso (cerrado|denegado)/i;

for (const [lang, self, ai, door, target] of [
  ["ru", 2, 6, "prep", "/ru/grow/activate-your-dormant-potential"],
  ["en", 3, 2, "guided", "/zone-of-genius/assessment"],
  ["es", 5, 5, "open", null],
] as const) {
  test(`chest key · ${lang} · ${door}`, async ({ page, hasTouch }, info) => {
    const width = info.project.name === "desktop" ? 1280 : page.viewportSize()!.width;
    await page.setViewportSize({ width, height: 844 });
    const copy = chestKeyCopy[lang];
    const id = `profile-${lang}`;
    await signInAsMock(page, `${lang}@example.com`);
    await page.route("**/rest/v1/game_profiles?*", r => r.fulfill({ json: { id } }));
    let saved: unknown;
    await page.route("**/rest/v1/chest_keys*", r => {
      if (r.request().method() === "POST") saved = r.request().postDataJSON();
      return r.fulfill({ json: saved ?? [] });
    });
    await page.goto((lang === "en" ? "" : "/" + lang) + "/game/chest");
    const screen = page.locator("main").filter({ has: page.locator("h1[tabindex]") }).last();
    const check = async (title: string, step: string) => {
      await expect(screen.getByRole("heading", { name: title, exact: true })).toBeVisible();
      await expect(screen).not.toContainText(forbidden);
      if (["phone", "desktop"].includes(info.project.name)) {
        await page.screenshot({ path: `../docs/specs/chest-key/qa/${lang}-${width}-${step}.png` });
      }
    };
    const tap = async (name: string) => {
      const button = screen.getByRole("button", { name, exact: true });
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      if (hasTouch) await button.tap();
      else await button.click();
    };
    await check(copy.self[0], "self");
    await expect(screen.getByRole("button")).toHaveCount(7);
    await tap(copy.self[self]);
    await check(copy.ai[0], "ai");
    await expect(screen.getByRole("button")).toHaveCount(7);
    await tap(copy.ai[ai]);
    await check(copy[door][0], door);
    expect(saved).toMatchObject({ profile_id: id, self, ai, answered_at: expect.any(String) });
    await page.reload();
    await expect(screen.getByText(copy[door][0])).toBeVisible();
    if (door === "guided") {
      await tap(copy.guided[1]);
      await expect(page).toHaveURL(/\/zone-of-genius\/assessment$/);
      await page.goBack();
      await expect(screen.getByText(copy.guided[0])).toBeVisible();
    } else if (target) await expect(screen.getByRole("link")).toHaveAttribute("href", target);
    else await expect(screen.getByRole("button", { name: copy.open[1] })).toBeDisabled();
    await tap(copy.change);
    await tap(copy.self[4]);
    await tap(copy.ai[4]);
    await expect(screen).toContainText(copy.faster[0]);
    await expect(screen).not.toContainText(forbidden);
    await tap(copy.faster[1]);
    await expect(page).toHaveURL(/\/zone-of-genius\/entry\?mode=faster$/);
  });
}

for (const [name, door, ai, target] of [
  ["Guided", "guided", 2, /\/zone-of-genius\/assessment/],
  ["Faster", "faster", 4, /\/zone-of-genius\/entry\?mode=faster$/],
] as const) {
  test(`${name} protects a saved Zone of Genius result until confirmed`, async ({ page }) => {
    await signInAsMock(page);
    const profile = { id: "profile", last_zog_snapshot_id: "existing" };
    await page.route("**/rest/v1/game_profiles?*", r => r.fulfill({ json: profile }));
    await page.route("**/rest/v1/chest_keys*", r => r.fulfill({
      json: { profile_id: profile.id, self: 4, ai, answered_at: new Date().toISOString() },
    }));
    await page.goto("/game/chest");
    const start = page.getByText(chestKeyCopy.en[door][1], { exact: true });
    await start.click();
    const dialog = page.getByRole("alertdialog");
    await expect(dialog).toBeVisible();
    await dialog.getByText("Keep my current result").click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/\/game\/chest$/);
    await start.click();
    await dialog.getByText("Yes, start fresh").click();
    await expect(page).toHaveURL(target);
  });
}
