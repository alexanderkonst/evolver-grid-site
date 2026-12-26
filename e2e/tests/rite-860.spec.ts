import { test, expect, type Page, type Route } from "@playwright/test";
import { seriousAxe, shot } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #860 (roadmap row 4, step 4.2): every level is an initiation, myth and mission first.
 *
 *   1  myth and mission each show three screens in order: Вход → Порог → Возвращение
 *   2  Вход: one question, one field, no navigation; «Не сейчас» is there; an empty answer is fine
 *   3  Порог: one act in life; «Сделано» marks it with today's date
 *   4  Возвращение: the rule-11 frame, «Теперь я могу…», one field; the sentence is kept
 *   5  the kept sentence appears on the Uniqueness line (/path), on its node
 *   6  EN / RU / ES; no sideways scroll; 44 px controls; no serious axe violation
 * Signed in with no network: every backend request is answered here, `module_choices` lives in memory.
 */

/** The kept sentence on /path. Not `.ul__said--ahead`: that is the stem «Теперь я могу…» on a rite not walked yet (#955). */
const KEPT = ".ul__said:not(.ul__said--ahead)";

type Row = { step_id: string; choice_text: string; created_at: string; user_id: string };

const SIZES = [
  { name: "390", viewport: { width: 390, height: 844 } },
  { name: "1280", viewport: { width: 1280, height: 800 } },
] as const;

/** An in-memory `module_choices`: GET filters by step_id (eq / in / like), POST inserts one row. */
async function choicesTable(page: Page): Promise<Row[]> {
  const rows: Row[] = [];
  await page.route(/\.supabase\.co\/rest\/v1\/module_choices/, async (route: Route) => {
    const req = route.request();
    const url = new URL(req.url());
    const wantsObject = (req.headers()["accept"] ?? "").includes("vnd.pgrst.object");
    if (req.method() === "POST") {
      const body = JSON.parse(req.postData() ?? "{}") as Omit<Row, "created_at">;
      const row = { ...body, created_at: new Date().toISOString() };
      rows.push(row);
      return route.fulfill({ status: 201, json: wantsObject ? row : [row] });
    }
    const step = url.searchParams.get("step_id") ?? "";
    const ids = step.startsWith("in.(") ? step.slice(4, -1).split(",").map((s) => s.replace(/"/g, "")) : step.startsWith("eq.") ? [step.slice(3)] : null;
    const out = ids ? rows.filter((r) => ids.includes(r.step_id)) : step.startsWith("like.") ? rows.filter((r) => r.step_id.startsWith(step.slice(5, -1))).reverse() : rows;
    return route.fulfill({ json: wantsObject ? (out[0] ?? null) : out, headers: { "content-range": `0-${out.length}/${out.length}` } });
  });
  return rows;
}

async function noSideScroll(page: Page) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "no sideways scroll").toBeLessThanOrEqual(1);
}

/** The beat is on screen and its slow fade-in has settled (axe and the eye read the screen at rest). */
async function beat(page: Page, name: string) {
  await expect(page.locator("main.rite")).toHaveAttribute("data-beat", name, { timeout: 20_000 });
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== "running"));
}

async function quiet(page: Page) {
  await expect(page.locator("nav"), "no navigation on a rite screen").toHaveCount(0);
  await expect(page.locator("[data-chat-launcher]"), "no chat launcher over the rite").toHaveCount(0);
  const outside = await page.evaluate(
    () => [...document.querySelectorAll("a, button")].filter((el) => !el.closest("main.rite") && (el as HTMLElement).offsetParent !== null).length,
  );
  expect(outside, "no link or button outside the rite (no home tile, no menu)").toBe(0);
  const text = (await page.locator("main.rite").textContent()) ?? "";
  expect(text).not.toMatch(/инициаци|посвящени|обряд|ритуал|initiation|ritual/i);
  for (const c of await page.locator("main.rite .rite__go, main.rite .rite__leave").all()) {
    expect((await c.boundingBox())!.height, "44 px control").toBeGreaterThanOrEqual(44);
  }
  await noSideScroll(page);
}

for (const size of SIZES) {
  test.describe(`rite · ${size.name}`, () => {
    test.use({ viewport: size.viewport });

    test("1-5: the myth in Russian, three screens in order, and the sentence on the line", async ({ page }, info) => {
      await signInAsMock(page);
      const rows = await choicesTable(page);
      await page.goto("/ru/rite/myth");

      await beat(page, "door");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("Во что ты веришь вразрез с общим мнением?");
      await expect(page.locator("main.rite textarea")).toHaveCount(1);
      await expect(page.getByRole("link", { name: "Не сейчас" })).toHaveAttribute("href", /\/path$/);
      await quiet(page);
      expect(await seriousAxe(page, "main.rite")).toEqual([]);
      await shot(page, info, `rite-myth-door-${size.name}`);
      await page.locator("main.rite textarea").fill("Деньги приходят к тем, кто отдаёт");
      await page.getByRole("button", { name: "Дальше" }).click();

      await beat(page, "threshold");
      await expect(page.getByText("Деньги приходят к тем, кто отдаёт")).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Что одно ты сделаешь в жизни");
      await quiet(page);
      await page.getByRole("textbox").fill("Помогу соседу с ремонтом");
      await shot(page, info, `rite-myth-threshold-${size.name}`);
      await page.getByRole("button", { name: "Сделано" }).click();

      await beat(page, "return");
      await expect(page.locator(".rite__date")).toContainText("Сделано");
      await expect(page.locator(".rite__frame")).toContainText("объяснять себя через биографию");
      await quiet(page);
      expect(await seriousAxe(page, "main.rite")).toEqual([]);
      await expect(page.getByRole("textbox")).toHaveValue("Теперь я могу…");
      await page.locator("main.rite textarea").fill("сказать, ради чего я работаю");
      await shot(page, info, `rite-myth-return-${size.name}`);
      await page.getByRole("button", { name: "Сохранить сдвиг" }).click();

      await beat(page, "done");
      await expect(page.getByText("Теперь я могу сказать, ради чего я работаю")).toBeVisible();
      await quiet(page);
      await shot(page, info, `rite-myth-done-${size.name}`);
      expect(rows.map((r) => r.step_id)).toEqual(["rite-myth-door", "rite-myth-act", "rite-myth-return"]);

      // 5: the sentence is on the Uniqueness line.
      await page.goto("/ru/path");
      const said = page.locator(KEPT);
      await expect(said).toContainText("Теперь я могу сказать, ради чего я работаю", { timeout: 20_000 });
      // The mission is not walked yet: its node carries the stem and leads to its rite.
      await expect(page.locator('[data-rite-hint="mission"]')).toHaveAttribute("href", /\/ru\/rite\/mission$/);
      await said.scrollIntoViewIfNeeded();
      await shot(page, info, `rite-myth-on-line-${size.name}`);
    });

    test("1, 6: the mission in English with an empty door answer, and in Spanish", async ({ page }, info) => {
      await signInAsMock(page);
      const rows = await choicesTable(page);
      await page.goto("/rite/mission");
      await beat(page, "door");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("What in the world do you want to change?");
      await shot(page, info, `rite-mission-door-${size.name}`);
      await page.getByRole("button", { name: "Next" }).click();
      await beat(page, "threshold");
      expect(rows).toHaveLength(0);
      await page.getByRole("textbox").fill("Ask a neighbour what would help");
      await page.getByRole("button", { name: "Come back later" }).click();
      await expect(page).toHaveURL(/\/path$/);
      await page.goto("/rite/mission");
      await beat(page, "threshold");
      await expect(page.getByRole("textbox")).toHaveValue("Ask a neighbour what would help");
      await shot(page, info, `rite-mission-threshold-${size.name}`);
      await page.getByRole("button", { name: "Done" }).click();
      await beat(page, "return");
      await shot(page, info, `rite-mission-return-${size.name}`);
      await page.locator("main.rite textarea").fill("name the one person my gift is for");
      await page.getByRole("button", { name: "Save the shift" }).click();
      await beat(page, "done");
      await expect(page.getByText("Now I can name the one person my gift is for")).toBeVisible();
      await quiet(page);
      await shot(page, info, `rite-mission-done-${size.name}`);

      await page.goto("/path");
      await expect(page.locator(KEPT)).toContainText("Now I can name the one person my gift is for");
      await expect(page.locator(".ul__said-date")).toHaveText(/\d/);
      await page.goto("/es/rite/myth");
      await beat(page, "door");
      await expect(page.getByRole("heading", { level: 1 })).toHaveText("¿Qué crees tú que la mayoría no cree?");
      await expect(page.getByRole("button", { name: "Siguiente" })).toBeVisible();
      await shot(page, info, `rite-myth-door-es-${size.name}`);
    });
  });
}

test("a guest can answer the first question and is asked to sign in before the act", async ({ page }) => {
  await page.route(/\.supabase\.co\//, route => route.fulfill({ json: [] }));
  await page.goto("/rite/myth");
  await beat(page, "door");
  await quiet(page);
  await page.getByRole("textbox").fill("Listening changes the conversation");
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.getByRole("link", { name: "Sign in to continue" })).toHaveAttribute("href", /redirect=%2Frite%2Fmyth/);
  await beat(page, "door");
});
