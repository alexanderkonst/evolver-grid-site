import { mockBackend, PASTE } from "../helpers/revealMock";
import { expect, test } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";
import { chestKeyCopy } from "../../src/data/chestKeyCopy";

const forbidden = /не готов|уровень|фильтр|доступ закрыт|not ready|level|filter|access (closed|denied)|no estás list[oa]|nivel|filtro|acceso (cerrado|denegado)/i;

for (const [lang, self, ai, door, target] of [
  ["ru", 3, 6, "prep", "/ru/game/chest?prepare=1"],
  ["en", 4, 2, "guided", "/zone-of-genius/assessment"],
  ["es", 5, 5, "open", null],
] as const) {
  test(`chest key · ${lang} · ${door}`, async ({ page, hasTouch }, info) => {
    const width = page.viewportSize()!.width;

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
      if (["phone", "tablet", "desktop"].includes(info.project.name) && ["prep", "preparation"].includes(step)) {
        await page.screenshot({ path: `artifacts/chest-904/${lang}-${width}-${step}.png` });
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
    // #960: the door shows at once and the answers are sent in the background, so wait for the send.
    await expect.poll(() => saved).toMatchObject({ profile_id: id, self, ai, answered_at: expect.any(String) });
    await page.reload();
    await expect(screen.getByText(copy[door][0])).toBeVisible();
    if (door === "guided") {
      await tap(copy.guided[1]);
      await expect(page).toHaveURL(/\/zone-of-genius\/assessment\?chest=1$/);
      await page.goBack();
      await expect(screen.getByText(copy.guided[0])).toBeVisible();
    } else if (target) {
      const link = screen.getByRole("link");
      await expect(link).toHaveAttribute("href", target);
      await link.click();
      await check("Подготовка", "preparation");
      await expect(screen.getByRole("link")).toHaveCount(6);
      await expect(screen.getByRole("link").first()).toHaveAttribute("href", "/ru/grow/activate-your-dormant-potential");
      await expect(screen.getByRole("link").nth(4)).toHaveAttribute("href", "/ru/quality-of-life-map/assessment");
      await screen.getByRole("link").last().click();
    }
    else await expect(screen.getByRole("button", { name: copy.open[1] })).toBeDisabled();
    await tap(copy.change);
    await tap(copy.self[4]);
    await tap(copy.ai[4]);
    await expect(screen).toContainText(copy.faster[0]);
    await expect(screen).not.toContainText(forbidden);
    await tap(copy.faster[1]);
    await expect(page).toHaveURL(/\/zone-of-genius\/entry\?mode=faster&chest=1$/);
  });
}

for (const [name, door, ai, target] of [
  ["Guided", "guided", 2, /\/zone-of-genius\/assessment/],
  ["Faster", "faster", 4, /\/zone-of-genius\/entry\?mode=faster&chest=1$/],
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

test("Faster continues with the talent and updated answers open the chest", async ({ page }) => {
  await mockBackend(page);
  await page.goto("/zone-of-genius/entry?mode=faster&chest=1");
  await page.getByRole("button", { name: "I've got my AI's answer" }).click({ force: true });
  await page.getByPlaceholder(/Paste your AI/i).fill(PASTE);
  await page.getByRole("button", { name: /Reveal my top talent/i }).click({ force: true });
  await page.getByRole("button", { name: "8", exact: true }).click();
  await page.getByTestId("reveal-continue").click();
  await expect(page.locator("blockquote")).toContainText("Signal-to-Form Forging");
  await page.getByRole("link", { name: "Update my answers" }).click();
  const copy = chestKeyCopy.en;
  await page.getByText(copy.self[4], { exact: true }).click();
  await page.getByText(copy.ai[5], { exact: true }).click();
  await expect(page.getByText(copy.open[0])).toBeVisible();
  await expect(page).toHaveURL(/\/game\/chest$/);
});

test("Faster fallback keeps the chest and return path after a failed reveal", async ({ page }) => {
  await mockBackend(page);
  await page.route("**/functions/v1/generate-appleseed", r => r.fulfill({ status: 500, json: {} }));
  await page.goto("/zone-of-genius/entry?mode=faster&chest=1&return=%2Fgame%2Fchest%3Fedit%3D1");
  await page.getByRole("button", { name: "I've got my AI's answer" }).click({ force: true });
  await page.getByPlaceholder(/Paste your AI/i).fill(PASTE);
  await page.getByRole("button", { name: /Reveal my top talent/i }).click({ force: true });
  await page.getByRole("button", { name: "Take the guided test instead" }).click();
  await expect(page).toHaveURL(url => url.pathname === "/zone-of-genius/assessment"
    && url.searchParams.get("chest") === "1" && url.searchParams.get("return") === "/game/chest?edit=1");
});

test("Faster to Guided carries the chest route through all four steps to the AI prompt", async ({ page }) => {
  await mockBackend(page);
  await page.route("**/functions/v1/generate-zog-snapshot", r => r.fulfill({
    json: { generatedText: "Archetype Title: Storyteller\n\nYour Top Talent Description: Making stories." },
  }));
  await page.goto("/zone-of-genius/entry?mode=faster&chest=1");
  await page.getByRole("button", { name: /guided assessment instead/i }).click();
  await expect(page).toHaveURL(url => url.pathname === "/zone-of-genius/assessment"
    && url.searchParams.get("chest") === "1");
  for (const count of [10, 3]) {
    const talents = page.locator(".grid.grid-cols-1 > button.text-left");
    for (let i = 0; i < count; i++) await talents.nth(i).click();
    await page.getByRole("button", { name: /^Continue/ }).first().click();
  }
  await page.getByRole("button", { name: /Generate My/ }).first().click();
  await expect(page.locator("blockquote")).toContainText("My top talent is Storyteller");
  await expect(page.getByRole("link", { name: "Update my answers" })).toHaveAttribute("href", "/game/chest?edit=1");
});
