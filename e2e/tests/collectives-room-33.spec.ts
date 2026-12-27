import { expect, test } from "@playwright/test";
import en from "../../src/locales/en/common.json" with { type: "json" };
import ru from "../../src/locales/ru/common.json" with { type: "json" };
import es from "../../src/locales/es/common.json" with { type: "json" };
import { signInAsMock } from "../helpers/signedIn";

for (const [locale, { collectiveRoom: room }] of Object.entries({ en, ru, es })) {
  test(`Collectives house in ${locale}`, async ({ page }, testInfo) => {
    const width = testInfo.project.name === "phone" ? 390 : testInfo.project.name === "tablet" ? 360 : 1366;
    await page.setViewportSize({ width, height: 844 });
    // Signed in: a guest sees the empty state instead (collectives-pin-33.spec.ts).
    await signInAsMock(page);
    await page.addInitScript((lang) => localStorage.setItem("app-language", lang), locale);
    await page.goto("/village/collectives");
    await expect(page.getByRole("heading", { name: room.title })).toBeVisible();
    const main = page.getByRole("main").filter({ hasText: room.title }).last();
    for (const text of [room.line, room.example, room.members, room.build, room.guide, room.chat]) {
      await expect(main.getByText(text, { exact: true })).toBeVisible();
    }
    await expect(main.getByRole("listitem")).toHaveText(
      [room.maya, room.leo].map(({ name, part }) => `${name} — ${part}`),
    );
    const forum = main.getByRole("link", { name: room.forum });
    await expect(forum).toHaveAttribute("href", "/village/forum");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await forum.click();
    await expect(page).toHaveURL(/\/forum$/);
  });
}
