import { expect, test, type Locator } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";

const labels = [
  {
    path: "/path", heading: "Your line", retry: "Try again", here: "You are here", step: "Gift named",
    shift: "Becomes: I can name my gift in one sentence and recognize myself in it; everything else starts from it",
    next: "Take the next step",
  },
  {
    path: "/ru/path", heading: "Твоя линия", retry: "Ещё раз", here: "Ты здесь", step: "Дар назван",
    shift: "Стало: могу назвать свой дар одним предложением и узнать себя в нём; с него начинается всё остальное",
    next: "Следующий шаг",
  },
  {
    path: "/es/path", heading: "Tu línea", retry: "Reintentar", here: "Estás aquí", step: "Don nombrado",
    shift: "Ahora: puedo nombrar mi don en una frase y reconocerme en ella; de ahí empieza todo lo demás",
    next: "Dar el siguiente paso",
  },
];

async function checkLayout(pageRoot: Locator, line: Locator, target: Locator) {
  await line.page().evaluate(() => document.fonts.ready);
  const box = await target.boundingBox();
  expect(box?.width).toBeGreaterThanOrEqual(44);
  expect(box?.height).toBeGreaterThanOrEqual(44);
  for (const element of [pageRoot, line]) {
    expect(await element.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(0);
  }
}

for (const width of [390, 1280]) {
  test.describe(`Uniqueness line at ${width}px`, () => {
    test.use({ viewport: { width, height: 844 } });

    for (const copy of labels) {
      test(`${copy.path} recovers the player's step and shift after retry`, async ({ page }) => {
        await signInAsMock(page);
        let unavailable = true;
        await page.route(/\.supabase\.co\/rest\/v1\/game_profiles/, route => {
          const request = route.request();
          const select = new URL(request.url()).searchParams.get("select");
          if (unavailable && request.method() === "GET" && select === "*") {
            return route.fulfill({ status: 403, json: { message: "Profile unavailable" } });
          }
          return route.fallback();
        });

        await page.goto(copy.path);
        const line = page.getByRole("region", { name: copy.heading, exact: true });
        const retry = line.getByRole("button", { name: copy.retry, exact: true });
        await expect(retry).toBeVisible();
        await expect(line.locator('[aria-current="step"]')).toHaveCount(0);
        await checkLayout(page.locator("html"), line, retry);

        unavailable = false;
        await retry.click();
        await expect(line.getByText(copy.here, { exact: true })).toBeVisible();
        await expect(line.locator(".ul__here-title")).toHaveText(copy.step);
        await expect(line.locator('[aria-current="step"]')).toContainText(copy.step);
        await expect(line.locator(".ul__shift")).toBeVisible();
        await expect(line.locator(".ul__shift")).toHaveText(copy.shift);
        const next = line.getByRole("link", { name: copy.next, exact: true });
        await expect(next).toBeVisible();
        await checkLayout(page.locator("html"), line, next);
      });
    }
  });
}
