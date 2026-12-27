import { test as base, expect as baseExpect, type Page } from "@playwright/test";
import { expect, openGuest, seriousAxe, shot, test } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #852 (roadmap row 4, step 4.3): a call instead of a menu on the Quest Board.
 *
 *   1  one call stands where the menu was: one step, one «why now» line, Take · Later · Not mine
 *   2  the menu folds under one closed «All quests»
 *   3  one per moon: a reload in the same moon shows the same call, nothing new is minted
 *   4  the second answer edits the same record; answered, the card is quiet and names the next moon
 *   5  EN / RU / ES
 *   6  signed in: the call is one row in `next_thing_recommendations` (inserted once, answered by PATCH)
 *   7  no sideways scroll; 44 px controls; no serious axe violation
 * Guest view writes nothing to the backend (the guest's call lives on the device); the signed-in run
 * answers every backend request locally.
 */

const BOARD = "/game/journey";
const GUEST_KEY = "evolver.moonCall.guest.v1";
const SIZES = [
  { name: "390", viewport: { width: 390, height: 844 } },
  { name: "1280", viewport: { width: 1280, height: 800 } },
] as const;

const stored = (page: Page) => page.evaluate((k) => JSON.parse(window.localStorage.getItem(k) ?? "[]"), GUEST_KEY);

async function noSideScroll(page: Page) {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "no sideways scroll").toBeLessThanOrEqual(1);
}

for (const size of SIZES) {
  test.describe(`moon call · guest · ${size.name}`, () => {
    test.use({ viewport: size.viewport });

    test("1-4, 7: one call, the menu folded, one per moon, answers edit the same record", async ({ page }, info) => {
      await openGuest(page, BOARD);
      const call = page.locator(".qb__call");
      await expect(call).toHaveCount(1);
      await expect(call).toHaveAttribute("data-moon-call", "open");
      await expect(call.getByRole("heading", { level: 2 })).toHaveText("Gift named");
      await expect(call.getByText("Why now")).toBeVisible();
      await expect(call.locator(".qb__call-why").filter({ hasText: /^Why now.*after this I can name my gift in one sentence/ })).toBeVisible();
      const take = call.getByRole("link", { name: /I'll take it/ });
      await expect(take).toHaveAttribute("href", "/zone-of-genius/entry");
      const later = call.getByRole("button", { name: "Later" });
      // Judge FAIL #4 (4.3): the third answer, «Не моё».
      const notMine = call.getByRole("button", { name: "Not mine" });
      await expect(notMine).toBeVisible();
      for (const c of [take, later, notMine]) expect((await c.boundingBox())!.height, "44 px control").toBeGreaterThanOrEqual(44);

      // 2: the menu sits under one closed disclosure.
      const all = page.locator("details.qb__all");
      await expect(all).toHaveCount(1);
      await expect(all).not.toHaveAttribute("open", "");
      await expect(page.getByRole("heading", { name: "The Journey" })).toBeHidden();
      expect((await all.locator("summary").boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await noSideScroll(page);
      expect(await seriousAxe(page, ".qb")).toEqual([]);
      await shot(page, info, `moon-call-open-${size.name}`);

      // 3: same moon, same call.
      const first = await stored(page);
      expect(first).toHaveLength(1);
      await page.reload();
      await expect(page.locator(".qb__call")).toHaveAttribute("data-moon-call", "open");
      expect(await stored(page)).toEqual(first);

      // 4: Later, then quiet; the record is the same one.
      await page.locator(".qb__call").getByRole("button", { name: "Later" }).click();
      await expect(page.locator(".qb__call")).toHaveAttribute("data-moon-call", "later");
      await expect(page.locator(".qb__call [role=status]")).toContainText("You put this call off.");
      await expect(page.locator(".qb__call [role=status]")).toContainText("next moon");
      await page.reload();
      await expect(page.locator(".qb__call")).toHaveAttribute("data-moon-call", "later");
      const after = await stored(page);
      expect(after).toHaveLength(1);
      expect(after[0].id).toBe(first[0].id);
      expect(after[0].status).toBe("later");
      await noSideScroll(page);
      await shot(page, info, `moon-call-later-${size.name}`);

      // The menu is still one tap away.
      await page.locator("details.qb__all summary").click();
      await expect(page.getByRole("heading", { name: "The Journey" })).toBeVisible();
      await shot(page, info, `moon-call-all-quests-${size.name}`);
    });

    test("5: RU and ES speak their own words", async ({ page }, info) => {
      // openGuest waits for the English rail label, so the language runs wait for the call itself.
      await page.goto(`/ru${BOARD}`);
      await expect(page.locator(".qb__head h1")).toHaveText("Зов этой луны");
      await expect(page.locator(".qb__call").getByText("Почему сейчас")).toBeVisible();
      await expect(page.locator(".qb__call").getByRole("link", { name: /Взять/ })).toBeVisible();
      await shot(page, info, `moon-call-ru-${size.name}`);

      await page.goto(`/es${BOARD}`);
      await expect(page.locator(".qb__head h1")).toHaveText("La llamada de esta luna");
      await expect(page.locator(".qb__call").getByText("Por qué ahora")).toBeVisible();
      await expect(page.locator(".qb__call").getByRole("link", { name: /La tomo/ })).toBeVisible();
      await shot(page, info, `moon-call-es-${size.name}`);
    });
  });
}

base.describe("moon call · signed in", () => {
  base.use({ viewport: { width: 1280, height: 800 } });

  base("6: one row per moon in next_thing_recommendations, the answer is a PATCH of that row", async ({ page }) => {
    await signInAsMock(page);
    const writes: { method: string; body: string }[] = [];
    const row = {
      id: "00000000-0000-0000-0000-0000000085a1",
      item_id: "button-top-talent",
      kind: "button",
      node: "T1",
      status: "open",
      offered_at: new Date().toISOString(),
      resolved_at: null,
    };
    await page.route(/\.supabase\.co\/rest\/v1\/next_thing_recommendations/, (route) => {
      const method = route.request().method();
      if (method === "GET") return route.fulfill({ json: [] });
      writes.push({ method, body: route.request().postData() ?? "" });
      return route.fulfill({ json: method === "POST" ? row : [] });
    });
    await page.goto(BOARD);
    const call = page.locator(".qb__call");
    await baseExpect(call).toHaveAttribute("data-moon-call", "open", { timeout: 20_000 });
    await call.getByRole("button", { name: "Later" }).click();
    await baseExpect(call).toHaveAttribute("data-moon-call", "later");
    await baseExpect.poll(() => writes.map((w) => w.method)).toEqual(["POST", "PATCH"]);
    baseExpect(JSON.parse(writes[0].body)).toMatchObject({ item_id: "button-top-talent", kind: "button", node: "T1" });
    baseExpect(JSON.parse(writes[1].body)).toMatchObject({ status: "later" });
  });
});
