import { expect, test } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";

const cases = [
  {
    path: "/path",
    heading: "Your line",
    myth: "What it is for",
    saved: "Now I can",
    mission: "Who it is for",
    shift: "Becomes: I can name the person",
    next: "Take the next step",
  },
  {
    path: "/ru/path",
    heading: "Твоя линия",
    myth: "Известно, ради чего",
    saved: "Теперь я могу",
    mission: "Известно, для кого",
    shift: "Стало: могу назвать человека",
    next: "Следующий шаг",
  },
  {
    path: "/es/path",
    heading: "Tu línea",
    myth: "Se sabe para qué",
    saved: "Ahora puedo",
    mission: "Se sabe para quién",
    shift: "Ahora: puedo nombrar a la persona",
    next: "Dar el siguiente paso",
  },
];

for (const copy of cases) {
  test(`saved myth and current mission on ${copy.path}`, async ({ page }, info) => {
    test.skip(!["phone", "desktop"].includes(info.project.name));
    if (info.project.name === "desktop") await page.setViewportSize({ width: 1280, height: 800 });
    await signInAsMock(page);
    await page.route("**/rest/v1/game_profiles?*", (route) =>
      route.request().method() === "GET"
        ? route.fulfill({ json: [{ id: "00000000-0000-0000-0000-000000008531" }] })
        : route.fallback(),
    );
    await page.route("**/rest/v1/zog_snapshots?*", (route) =>
      route.fulfill({ json: [{ id: "z1", archetype_title: "The Maker" }] }),
    );
    const sentence = "explain why my work matters";
    await page.route("**/rest/v1/module_choices?*", (route) =>
      route.fulfill({
        json: [{ step_id: "rite-myth-return", choice_text: sentence, created_at: "2026-12-10T12:00:00Z" }],
      }),
    );

    await page.goto(copy.path);
    const line = page.getByRole("region", { name: copy.heading });
    const myth = line.locator(".ul__node--shown").filter({ hasText: copy.myth });
    await expect(myth.locator(".ul__said")).toContainText(`${copy.saved} ${sentence}`, { timeout: 25000 });
    await expect(line.locator('[aria-current="step"]')).toContainText(copy.mission);
    await expect(line.locator(".ul__here-title")).toHaveText(copy.mission);
    await expect(myth.locator(".ul__said")).toBeVisible();
    await expect(line.locator(".ul__shift")).toBeVisible();
    await expect(line.locator(".ul__shift")).toContainText(copy.shift);
    const next = line.getByRole("link", { name: copy.next });
    await expect(next).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const box = await next.boundingBox();
    expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(44);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
    ).toBeLessThanOrEqual(1);
    expect(
      await line
        .locator("p, a")
        .evaluateAll((elements) =>
          elements
            .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
            .map((el) => el.textContent),
        ),
    ).toEqual([]);
  });
}
