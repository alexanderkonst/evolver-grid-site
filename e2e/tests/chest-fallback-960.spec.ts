import { expect, test, type Page } from "@playwright/test";
import { signInAsMock } from "../helpers/signedIn";
import { chestKeyCopy } from "../../src/data/chestKeyCopy";

/**
 * Row 35 fix (#960, judge FAIL on #904): /game/chest shows its questions from the static in-code copy
 * whether or not the chest_keys table or the backend answers. Signed in and signed out, RU / EN / ES.
 * Nothing leaves the machine: every backend request is answered or refused here.
 */
const langs = [["ru", "/ru"], ["en", ""], ["es", "/es"]] as const;
const noErrorScreen = /Попробовать снова|Try again|Volver a intentar|error|ошибк/i;
// Self 4 + AI 2 routes to the guided Zone of Genius door, which needs no further backend.
const answers = { self: 4, ai: 2 };

const missingTable = { code: "PGRST205", message: "Could not find the table 'public.chest_keys' in the schema cache" };

async function answerBoth(page: Page, lang: (typeof langs)[number][0], touch: boolean) {
  const copy = chestKeyCopy[lang];
  const screen = page.locator("main").filter({ has: page.locator("h1[tabindex]") }).last();
  const tap = async (name: string) => {
    const button = screen.getByRole("button", { name, exact: true });
    if (touch) await button.tap();
    else await button.click();
  };
  await expect(screen.getByRole("heading", { name: copy.self[0], exact: true })).toBeVisible();
  await expect(screen.getByRole("button")).toHaveCount(7);
  await expect(screen).not.toContainText(noErrorScreen);
  await tap(copy.self[answers.self]);
  await expect(screen.getByRole("heading", { name: copy.ai[0], exact: true })).toBeVisible();
  await expect(screen.getByRole("button")).toHaveCount(7);
  await tap(copy.ai[answers.ai]);
  await expect(screen.getByRole("heading", { name: copy.guided[0], exact: true })).toBeVisible();
  await expect(screen).not.toContainText(noErrorScreen);
  return screen;
}

for (const [lang, prefix] of langs) {
  test(`signed out · ${lang} · questions show, answers survive a reload`, async ({ page, hasTouch }) => {
    // Guest: no session in storage. Any backend request is refused.
    await page.route(/\.supabase\.co\//, r => r.abort("internetdisconnected"));
    await page.goto(`${prefix}/game/chest`);
    await expect(page).toHaveURL(new RegExp(`${prefix}/game/chest$`));
    const screen = await answerBoth(page, lang, hasTouch);
    await page.reload();
    await expect(screen.getByRole("heading", { name: chestKeyCopy[lang].guided[0], exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: chestKeyCopy[lang].change, exact: true })).toBeVisible();
  });

  test(`signed in · ${lang} · the chest_keys table is missing`, async ({ page, hasTouch }) => {
    await signInAsMock(page, `${lang}@example.com`);
    await page.route("**/rest/v1/game_profiles?*", r => r.fulfill({ json: { id: `profile-${lang}` } }));
    await page.route("**/rest/v1/chest_keys*", r => r.fulfill({ status: 404, json: missingTable }));
    await page.goto(`${prefix}/game/chest`);
    const screen = await answerBoth(page, lang, hasTouch);
    // The player is told where the answers are, in plain words, not shown an error screen.
    await expect(screen.getByText(chestKeyCopy[lang].pending)).toBeVisible();
  });
}

test("signed in · airplane mode · questions show, answers are kept and sent when the backend answers", async ({ page, hasTouch }) => {
  await signInAsMock(page, "airplane@example.com");
  // Everything to the backend fails, as with no connection at all. Registered after the helper, so it wins.
  let online = false;
  let sent: Record<string, unknown> | undefined;
  await page.route(/\.supabase\.co\/rest\/v1\//, r => {
    if (!online) return r.abort("internetdisconnected");
    if (r.request().url().includes("/game_profiles")) return r.fulfill({ json: { id: "profile-airplane" } });
    if (r.request().method() === "POST") sent = r.request().postDataJSON();
    return r.fulfill({ json: [] });
  });
  await page.goto("/game/chest");
  const screen = await answerBoth(page, "en", hasTouch);
  await expect(screen.getByText(chestKeyCopy.en.pending)).toBeVisible();
  expect(sent).toBeUndefined();

  // The connection returns: the saved answers go to the backend by themselves.
  online = true;
  await page.evaluate(() => window.dispatchEvent(new Event("online")));
  await expect.poll(() => sent).toMatchObject({ profile_id: "profile-airplane", ...answers, answered_at: expect.any(String) });
  await expect(screen.getByText(chestKeyCopy.en.pending)).toBeHidden();
});
