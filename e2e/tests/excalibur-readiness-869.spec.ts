import { expect, test, type Locator, type Page, type Route } from "@playwright/test";
import { seriousAxe, shot } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #869 (roadmap row 4, step 4.1 items 4, 5b, 6): a player sends «Я готов вытащить меч», sees «Ожидайте ответа…»,
 * Sasha gets the notice, and his verdict shows on the stone.
 *
 *   1  a player with two signals logged walks the rite: five phrases, two signals prefilled, sends; the stone says
 *      «Ожидайте ответа. Мы пришлём уведомление вам на почту.»; the notice to Sasha is asked for once
 *   2  a second press in the same moon edits the same answers (one row) and asks for the notice again: the server
 *      turns it into «обновил ответы» only
 *   3  Sasha's «Да, готов»: the sword is out, the Built | PMF door opens, his line is shown word for word
 *   4  Sasha's «Пока нет»: his line, the pointed signal highlighted, no button until the next moon
 *   5  «Пока нет» from an earlier moon: the line stays, the button is back (one try per moon)
 *   6  RU: the same verdict in Russian (the rite and the verdict)
 *
 * The backend is answered here (the readiness table is a small in-memory one), nothing leaves the machine. Sasha's
 * side is simulated by setting the verdict on the stored row: the email itself and the admin list are covered by
 * unit tests (the edge functions need a live project).
 */

const USER_ID = "00000000-0000-0000-0000-000000000497";
const PROFILE_ID = "00000000-0000-0000-0000-0000000000a1";
const SNAPSHOT_ID = "00000000-0000-0000-0000-0000000000b1";
const ISO = "2026-12-20T00:00:00Z";

const EXCALIBUR = {
  businessIdentity: { name: "Voice Back Studio", tagline: "Your voice, back in the room" },
  essenceAnchor: { geniusAppleSeed: "Signal-to-Form Forging", primeDriver: "Clarity", archetype: "The Guide" },
  offer: { statement: "I help silenced experts speak again.", form: "Session", deliverable: "One spoken page" },
  idealClient: { profile: "Experts who lost their voice", problem: "They stopped speaking", aha: "I can say it" },
  transformationalPromise: { fromState: "Silent", toState: "Heard", journey: "Three sessions" },
  channels: { primary: "Referrals", secondary: "Talks", hook: "Say it once" },
  biggerArc: { vision: "A world that listens", moonshot: "Every voice heard" },
};

type Row = Record<string, unknown>;
interface World {
  readiness: Row[];
  notices: { cycle_start: string; lang: string }[];
  writes: string[];
}

const SIGNALS = [
  { user_id: USER_ID, signal: "A", evidence: "Helping doctors get their voice back", logged_at: ISO, updated_at: ISO },
  { user_id: USER_ID, signal: "C", evidence: "Anton asked the price", logged_at: ISO, updated_at: ISO },
];

const json = (route: Route, data: unknown) => {
  const wantsObject = (route.request().headers()["accept"] ?? "").includes("vnd.pgrst.object");
  const body = wantsObject ? (Array.isArray(data) ? (data[0] ?? null) : data) : data;
  return route.fulfill({
    status: 200,
    contentType: "application/json",
    headers: { "content-range": "0-0/1" },
    body: JSON.stringify(body),
  });
};

async function playerWorld(page: Page, seed: Row[] = []): Promise<World> {
  const world: World = { readiness: seed.map((r) => ({ ...r })), notices: [], writes: [] };
  await signInAsMock(page);
  const rest = (table: string, handler: (route: Route) => Promise<void> | void) =>
    page.route(new RegExp(`\\.supabase\\.co/rest/v1/${table}(\\?|$)`), handler);

  await rest("game_profiles", (r) =>
    json(r, { id: PROFILE_ID, user_id: USER_ID, first_name: "Smoke", last_zog_snapshot_id: SNAPSHOT_ID, first_time_actions: {}, zone_of_genius_completed: true }),
  );
  await rest("zog_snapshots", (r) => json(r, { id: SNAPSHOT_ID, profile_id: PROFILE_ID, appleseed_data: null, excalibur_data: EXCALIBUR }));
  await rest("excalibur_signals", (r) => json(r, SIGNALS));
  await rest("excalibur_readiness", async (route) => {
    const req = route.request();
    if (req.method() === "GET") return json(route, world.readiness);
    // the upsert of the rite: one row per player per moon; the database counts the edits
    const row = JSON.parse(req.postData() ?? "{}") as Row;
    world.writes.push(`${req.method()} ${row.cycle_start}`);
    const found = world.readiness.find((x) => Date.parse(String(x.cycle_start)) === Date.parse(String(row.cycle_start)));
    if (found) {
      Object.assign(found, row, { edit_count: Number(found.edit_count) + 1 });
      return json(route, found);
    }
    const made = { ...row, edit_count: 0, created_at: new Date().toISOString(), updated_at: new Date().toISOString(), notified_edit_count: null, verdict: null, verdict_line: "", verdict_signal: null, verdict_at: null };
    world.readiness.push(made);
    return json(route, made);
  });
  await page.route(/\.supabase\.co\/functions\/v1\/send-excalibur-readiness/, (route) => {
    const body = JSON.parse(route.request().postData() ?? "{}");
    world.notices.push(body);
    // what the server does: mark this edit as told
    for (const r of world.readiness) if (Date.parse(String(r.cycle_start)) === Date.parse(body.cycle_start)) r.notified_edit_count = r.edit_count;
    return route.fulfill({ json: { sent: world.notices.length === 1 ? "first" : "update" } });
  });
  return world;
}

const WORDS = {
  en: {
    prefix: "",
    button: "I am ready to pull the sword",
    edit: "Edit my answers",
    next: "Next",
    send: "Send",
    saveChanges: "Save changes",
    waitTitle: "Wait for the reply.",
    waitBody: "We will send you a notice by email.",
    back: "Back to the stone",
    yes: "Yes, ready.",
    no: "Not yet.",
    door: "Open Built | PMF",
    retryNote: "You can try again in the new moon.",
    pointed: "Sasha is looking at the sign «Exchange».",
  },
  ru: {
    prefix: "/ru",
    button: "Я готов вытащить меч",
    edit: "Изменить ответы",
    next: "Дальше",
    send: "Отправить",
    saveChanges: "Сохранить изменения",
    waitTitle: "Ожидайте ответа.",
    waitBody: "Мы пришлём уведомление вам на почту.",
    back: "К камню",
    yes: "Да, готов.",
    no: "Пока нет.",
    door: "Открыть Built | PMF",
    retryNote: "Попробовать снова можно в новую луну.",
    pointed: "Саша смотрит на знак «Обмен».",
  },
} as const;

const FIVE = ["I can say the unsaid", "Voice is not volume", "Doctors who lost their voice", "Was silent, became heard", "I was silent for ten years"];

const stone = (page: Page) => page.getByTestId("excalibur-readiness");
const rite = (page: Page) => page.getByRole("dialog");

async function atLeast44(loc: Locator, what: string): Promise<void> {
  const b = (await loc.boundingBox())!;
  expect(b.height, `${what} is at least 44 px high`).toBeGreaterThanOrEqual(44);
  expect(b.width, `${what} is at least 44 px wide`).toBeGreaterThanOrEqual(44);
}

async function noSideScroll(page: Page): Promise<void> {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "no sideways scroll").toBeLessThanOrEqual(1);
}

/** Opens the page and waits for the readiness block to finish loading. */
async function openStone(page: Page, lang: keyof typeof WORDS = "en"): Promise<void> {
  await page.goto(`${WORDS[lang].prefix}/zone-of-genius/excalibur`);
  await expect(stone(page)).toBeVisible({ timeout: 30_000 });
  await expect(stone(page).getByText(/^(Opening…|Открываю…)$/)).toHaveCount(0, { timeout: 15_000 });
}

/** Walks the five screens with `phrases` and leaves the player on the evidence screen. */
async function fillFive(page: Page, lang: keyof typeof WORDS, phrases: readonly string[]): Promise<void> {
  const w = WORDS[lang];
  for (const phrase of phrases) {
    await rite(page).getByRole("textbox").fill(phrase);
    await rite(page).getByRole("button", { name: w.next }).click();
  }
}

test.describe("excalibur readiness · player flow", () => {
  test("1-2: sends, waits, Sasha is told once; a second press edits the same answers", async ({ page }, info) => {
    const w = WORDS.en;
    const world = await playerWorld(page);
    await openStone(page);

    const button = stone(page).getByRole("button", { name: w.button });
    await expect(button).toBeEnabled();
    await atLeast44(button, "«I am ready to pull the sword»");
    await shot(page, info, "excalibur-readiness-stone");
    await button.click();

    await expect(rite(page)).toBeVisible();
    await fillFive(page, "en", FIVE);
    // the evidence screen: the two logged signals are there word for word, the others empty
    await expect(rite(page).locator('[data-signal="A"] textarea')).toHaveValue("Helping doctors get their voice back");
    await expect(rite(page).locator('[data-signal="B"] textarea')).toHaveValue("");
    await expect(rite(page).locator('[data-signal="C"] textarea')).toHaveValue("Anton asked the price");
    await expect(rite(page).locator('[data-signal="D"] textarea')).toHaveValue("");
    const send = rite(page).getByRole("button", { name: w.send });
    await atLeast44(send, "«Send»");
    await noSideScroll(page);
    await shot(page, info, "excalibur-readiness-evidence");
    await send.click();

    // Sasha's words, verbatim, in the rite and on the stone behind it
    await expect(rite(page).getByRole("heading", { name: w.waitTitle })).toBeVisible();
    await expect(rite(page).getByText(w.waitBody)).toBeVisible();
    await rite(page).getByRole("button", { name: w.back }).click();
    await expect(stone(page).getByText(w.waitTitle)).toBeVisible();
    await expect(stone(page).getByText(w.waitBody)).toBeVisible();

    // one row stored, the notice to Sasha asked for once, with the moon and the player's language
    expect(world.readiness).toHaveLength(1);
    expect(world.readiness[0]).toMatchObject({ uniqueness: FIVE[0], crossing: FIVE[4], signal_a: "Helping doctors get their voice back", signal_c: "Anton asked the price" });
    await expect.poll(() => world.notices.length).toBe(1);
    expect(world.notices[0]).toEqual({ cycle_start: world.readiness[0].cycle_start, lang: "en" });

    // 2: the second press in the same moon: same row, the notice is asked for again (the server sends «обновил ответы» only)
    const edit = stone(page).getByRole("button", { name: w.edit });
    await atLeast44(edit, "«Edit my answers»");
    await edit.click();
    await expect(rite(page).getByRole("textbox")).toHaveValue(FIVE[0]);
    await rite(page).getByRole("textbox").fill("I can say what cannot be said");
    for (let i = 0; i < 5; i++) await rite(page).getByRole("button", { name: w.next }).click();
    await rite(page).getByRole("button", { name: w.saveChanges }).click();
    await expect(rite(page).getByRole("heading", { name: w.waitTitle })).toBeVisible();
    expect(world.readiness).toHaveLength(1);
    expect(world.readiness[0]).toMatchObject({ uniqueness: "I can say what cannot be said", edit_count: 1 });
    await expect.poll(() => world.notices.length).toBe(2);
    expect(new Set(world.notices.map((n) => n.cycle_start)).size, "both notices are about the same moon").toBe(1);
  });

  test("3: «Да, готов»: the sword is out and the Built | PMF door opens", async ({ page }, info) => {
    const w = WORDS.en;
    const world = await playerWorld(page);
    await openStone(page);
    await stone(page).getByRole("button", { name: w.button }).click();
    await fillFive(page, "en", FIVE);
    await rite(page).getByRole("button", { name: w.send }).click();
    await expect(rite(page).getByRole("heading", { name: w.waitTitle })).toBeVisible();

    // Sasha answers «Да, готов» with a line (the edge function writes it on the row)
    Object.assign(world.readiness[0], { verdict: "yes", verdict_line: "I see you. On to PMF.", verdict_at: ISO });
    await openStone(page);
    await expect(stone(page).getByText(w.yes)).toBeVisible();
    await expect(stone(page).getByText("I see you. On to PMF.")).toBeVisible();
    await expect(page.locator("[data-stone-state]").first()).toHaveAttribute("data-stone-state", "drawn");
    const door = page.getByTestId("excalibur-pmf-door");
    await expect(door).toHaveText(w.door);
    await expect(door).toHaveAttribute("href", "/products/pmf");
    await atLeast44(door, "the Built | PMF door");
    await expect(stone(page).getByRole("button", { name: w.button })).toHaveCount(0);
    await expect(stone(page).getByText(w.waitTitle)).toHaveCount(0);
    await noSideScroll(page);
    await shot(page, info, "excalibur-readiness-yes");
  });

  test("4: «Пока нет»: his line, the pointed signal highlighted, no button until the next moon", async ({ page }, info) => {
    const w = WORDS.en;
    const world = await playerWorld(page);
    await openStone(page);
    await stone(page).getByRole("button", { name: w.button }).click();
    await fillFive(page, "en", FIVE);
    await rite(page).getByRole("button", { name: w.send }).click();
    await expect(rite(page).getByRole("heading", { name: w.waitTitle })).toBeVisible();

    Object.assign(world.readiness[0], { verdict: "not_yet", verdict_line: "First an exchange.", verdict_signal: "D", verdict_at: ISO });
    await openStone(page);
    await expect(stone(page).getByText(w.no)).toBeVisible();
    await expect(stone(page).getByText("First an exchange.")).toBeVisible();
    await expect(stone(page).getByText(w.pointed)).toBeVisible();
    await expect(stone(page).getByText(w.retryNote)).toBeVisible();
    await expect(stone(page).getByRole("button")).toHaveCount(0);
    await expect(page.locator('[data-signal="D"]')).toHaveAttribute("data-pointed", "true");
    await expect(page.locator('[data-pointed="true"]')).toHaveCount(1);
    await expect(page.getByTestId("excalibur-pmf-door")).toHaveCount(0);
    await expect(page.locator("[data-stone-state]").first()).not.toHaveAttribute("data-stone-state", "drawn");
    await noSideScroll(page);
    await shot(page, info, "excalibur-readiness-not-yet");
  });

  test("5: «Пока нет» from an earlier moon: the line stays and the button is back", async ({ page }) => {
    const w = WORDS.en;
    await playerWorld(page, [
      {
        user_id: USER_ID, cycle_start: "2026-11-20T00:00:00.000Z",
        uniqueness: FIVE[0], myth: FIVE[1], tribe: FIVE[2], shift: FIVE[3], crossing: FIVE[4],
        signal_a: "", signal_b: "", signal_c: "", signal_d: "", why_now: "",
        edit_count: 0, created_at: "2026-11-21T00:00:00Z", updated_at: "2026-11-21T00:00:00Z", notified_edit_count: 0,
        verdict: "not_yet", verdict_line: "First an exchange.", verdict_signal: "D", verdict_at: "2026-11-22T00:00:00Z",
      },
    ]);
    await openStone(page);
    await expect(stone(page).getByText("First an exchange.")).toBeVisible();
    await expect(stone(page).getByText(w.retryNote)).toHaveCount(0);
    const button = stone(page).getByRole("button", { name: w.button });
    await expect(button).toBeEnabled();
    await button.click();
    // the new try starts from the answers Sasha read
    await expect(rite(page).getByRole("textbox")).toHaveValue(FIVE[0]);
  });

  test("6: Russian: the rite, the wait sentence and the verdict", async ({ page }, info) => {
    const w = WORDS.ru;
    const world = await playerWorld(page);
    await openStone(page, "ru");
    await stone(page).getByRole("button", { name: w.button }).click();
    await fillFive(page, "ru", ["Я слышу несказанное", "Голос не про громкость", "Врачи без голоса", "Был немой, стал слышен", "Я сам молчал десять лет"]);
    await rite(page).getByRole("button", { name: w.send }).click();
    await expect(rite(page).getByRole("heading", { name: w.waitTitle })).toBeVisible();
    await expect(rite(page).getByText(w.waitBody)).toBeVisible();
    await rite(page).getByRole("button", { name: w.back }).click();
    await expect.poll(() => world.notices.length).toBe(1);
    expect(world.notices[0].lang).toBe("ru");

    Object.assign(world.readiness[0], { verdict: "yes", verdict_line: "Вижу тебя.", verdict_at: ISO });
    await openStone(page, "ru");
    await expect(stone(page).getByText(w.yes)).toBeVisible();
    await expect(stone(page).getByText("Вижу тебя.")).toBeVisible();
    await expect(page.getByTestId("excalibur-pmf-door")).toHaveText(w.door);
    // the door keeps the language of the page (the router adds the /ru prefix)
    await expect(page.getByTestId("excalibur-pmf-door")).toHaveAttribute("href", "/ru/products/pmf");
    await shot(page, info, "excalibur-readiness-yes-ru");
  });

  test("a11y: no serious axe violation on the stone's waiting and verdict blocks", async ({ page }) => {
    // The rite's own screens (merged in #866, shared InitiationRite.css) are not part of this issue; this checks what #869 adds.
    const world = await playerWorld(page);
    await openStone(page);
    await stone(page).getByRole("button", { name: WORDS.en.button }).click();
    await fillFive(page, "en", FIVE);
    await rite(page).getByRole("button", { name: WORDS.en.send }).click();
    await expect(rite(page).getByRole("heading", { name: WORDS.en.waitTitle })).toBeVisible();
    await rite(page).getByRole("button", { name: WORDS.en.back }).click();
    await expect(stone(page).getByText(WORDS.en.waitTitle)).toBeVisible();
    expect(await seriousAxe(page, "[data-testid=excalibur-readiness]")).toEqual([]);
    Object.assign(world.readiness[0], { verdict: "not_yet", verdict_line: "First an exchange.", verdict_signal: "D", verdict_at: ISO });
    await openStone(page);
    await expect(stone(page).getByText("First an exchange.")).toBeVisible();
    expect(await seriousAxe(page, "[data-testid=excalibur-readiness]")).toEqual([]);
    Object.assign(world.readiness[0], { verdict: "yes" });
    await openStone(page);
    await expect(page.getByTestId("excalibur-pmf-door")).toBeVisible();
    expect(await seriousAxe(page, "[data-testid=excalibur-readiness]")).toEqual([]);
  });
});
