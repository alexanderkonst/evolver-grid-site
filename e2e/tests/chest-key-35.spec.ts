import { expect, test } from "@playwright/test";
import { fileURLToPath } from "node:url";
import { signInAsMock } from "../helpers/signedIn";

const cases = [
  ["ru", 2, 7, "Базовый курс поможет заметить свои сильные стороны. Вернись через одну луну.", "/grow/activate-your-dormant-potential", "Изменить ответ"],
  ["en", 3, 2, "The guided Zone of Genius quiz helps you name your top talent without AI.", "/zone-of-genius/assessment", "Change my answer"],
  ["es", 4, 5, "El cofre te escucha.", null, "Cambiar mi respuesta"],
] as const;
const forbidden = /не готов|уровень|фильтр|доступ закрыт|not ready|level|filter|access (denied|closed)|no estás list|nivel|filtro|acceso (denegado|cerrado)/i;

for (const [lang, self, ai, line, path, edit] of cases) {
  test(`chest key · ${lang}`, async ({ page, hasTouch }, info) => {
    const width = hasTouch ? 390 : 1280;
    await page.setViewportSize({ width, height: hasTouch ? 844 : 900 });
    await signInAsMock(page, `chest-${lang}@example.com`);
    const profile = { id: `profile-${lang}` };
    let saved: { profile_id: string; self: number; ai: number; answered_at: string } | undefined;
    await page.route("**/rest/v1/game_profiles?*", r => r.fulfill({ json: profile }));
    await page.route("**/rest/v1/chest_keys?*", r => {
      if (r.request().method() === "POST") saved = r.request().postDataJSON();
      return r.fulfill({ json: saved ? [saved] : [] });
    });
    const prefix = lang === "en" ? "" : `/${lang}`;
    await page.goto(`${prefix}/game/chest`, { waitUntil: "domcontentloaded" });
    const main = page.getByRole("main");
    const buttons = main.getByRole("button");
    async function capture(name: string) {
      await expect(main).not.toContainText(forbidden);
      if (["phone", "desktop"].includes(info.project.name)) {
        const path = fileURLToPath(new URL(`../../docs/specs/chest-key/qa/${lang}-${width}-${name}.png`, import.meta.url));
        await page.screenshot({ path, fullPage: true });
      }
    }
    async function choose(n: number, name?: string) {
      await expect(buttons).toHaveCount(7);
      await expect(main).not.toContainText(/\d/);
      expect(await buttons.evaluateAll(bs => bs.every(b => b.getBoundingClientRect().height >= 44))).toBe(true);
      if (name) await capture(name);
      const choice = buttons.nth(n - 1);
      if (hasTouch) await choice.tap();
      else await choice.click();
    }
    await choose(self, "self");
    await choose(ai, "ai");
    await expect(main.getByRole("heading")).toHaveText(line);
    expect(saved).toMatchObject({ profile_id: profile.id, self, ai });
    expect(Date.parse(saved!.answered_at)).toBeGreaterThan(0);
    await capture("door");
    await page.reload({ waitUntil: "domcontentloaded" });
    await expect(main.getByRole("heading")).toHaveText(line);
    if (path) await expect(main.getByRole("link")).toHaveAttribute("href", prefix + path);
    else {
      await expect(main.getByRole("link")).toHaveCount(0);
      await expect(main).toContainText("El ritual se abrirá pronto");
    }
    await main.getByRole("button", { name: edit }).click();
    await choose(3);
    await choose(4);
    await expect(main.getByRole("link")).toHaveAttribute("href", prefix + "/zone-of-genius/entry?mode=faster");
    expect(saved).toMatchObject({ self: 3, ai: 4 });
  });
}
