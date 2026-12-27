import { test as base, expect as baseExpect, type Locator, type Page } from "@playwright/test";
import { coveredBy, expect, openGuest, seriousAxe, shot, test } from "../helpers/guest";
import { signInAsMock } from "../helpers/signedIn";

/**
 * #867 (roadmap row 4, step 4.5): one closed hall on the Village map, the Excalibur circle with Sasha.
 *
 *   1  a guest sees the hall on day one: at 1280 a pin on the map, at 390 a row in the place list; it reads «Not open yet»
 *   2  the twelve places (eleven, plus the Waterfall from #956) are all there, the hall is not one of them, and there is still exactly one «next» glow
 *   3  the door (pin or row) is at least 44 × 44 and opens a dialog: «Opens when the sword is drawn», the four
 *      signals A–D each «Not yet», and «Sign in to mark them» (to /auth, back to the Excalibur page)
 *   4  EN / RU / ES: the dialog speaks the reader's language («Открывается, когда меч вынут», «Se abre cuando se saca la espada»)
 *   5  Escape and the 44 px close button shut the door; no sideways scroll; no serious axe violation in the dialog
 *   6  reduced motion: the dialog and its veil have no animation
 *   7  signed in with A and B logged: two marked, the door stays closed and leads to the Excalibur page
 *   8  signed in with D logged: the pin reads «Door open» and the door opens onto the booking shared with 4.1
 *   9  never in the hall: XP, level, streak, points, rank, «!»
 *
 * Guest view writes nothing (helpers/guest.ts). The signed-in runs answer every backend request locally.
 */

const SIZES = [
  { name: "390", viewport: { width: 390, height: 844 }, phone: true },
  { name: "1280", viewport: { width: 1280, height: 800 }, phone: false },
] as const;

const BOOKING = "https://cal.com/aleksandrkonstantinov/fmf";

const WORDS = {
  en: {
    prefix: "",
    name: "Excalibur circle",
    closed: "Opens when the sword is drawn",
    signals: ["Mine", "Recognized", "Needed", "Exchange"],
    notYet: "Not yet",
    signIn: "Sign in to mark them",
    close: "Close",
  },
  ru: {
    prefix: "/ru",
    name: "Круг Экскалибура",
    closed: "Открывается, когда меч вынут",
    signals: ["Моё", "Узнали", "Нужно", "Обмен"],
    notYet: "Пока нет",
    signIn: "Войти, чтобы отметить",
    close: "Закрыть",
  },
  es: {
    prefix: "/es",
    name: "Círculo Excalibur",
    closed: "Se abre cuando se saca la espada",
    signals: ["Mío", "Reconocido", "Pedido", "Intercambio"],
    notYet: "Aún no",
    signIn: "Entra para marcarlas",
    close: "Cerrar",
  },
} as const;

/** The hall's door for this width: the map pin on a desktop, the list row on a phone. */
const door = (page: Page, phone: boolean, name: string): Locator =>
  phone
    ? page.getByTestId("hall-row").getByRole("button", { name: new RegExp(name) })
    : page.getByTestId("hall-door");

const dialog = (page: Page) => page.getByTestId("hall-dialog");

/**
 * Bring the door into view and open it. The desktop map drifts slowly (`.vl-drift`), so the pin never counts as
 * «stable» for Playwright: check that nothing covers it, then click without waiting for it to settle.
 */
async function reach(page: Page, d: Locator, phone: boolean): Promise<void> {
  if (phone) {
    await d.scrollIntoViewIfNeeded();
    return;
  }
  await baseExpect(d).toBeVisible({ timeout: 25_000 });
  baseExpect(await coveredBy(d), "nothing covers the hall's door on the map").toEqual([]);
}
const knock = (d: Locator, phone: boolean) => d.click(phone ? undefined : { force: true });

/** The door's short fade has finished, so a screenshot shows the dialog as the player sees it. */
const settled = (page: Page) =>
  page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => ((a.effect as KeyframeEffect | null)?.target as Element | null)?.closest?.(".vl-hall, .vl-hall-veil"))
        .map((a) => a.finished),
    ).then(() => undefined),
  );

async function noSideScroll(page: Page): Promise<void> {
  const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(over, "no sideways scroll").toBeLessThanOrEqual(1);
}

async function atLeast44(loc: Locator, what: string): Promise<void> {
  const b = (await loc.boundingBox())!;
  expect(b.height, `${what} is at least 44 px high`).toBeGreaterThanOrEqual(44);
  expect(b.width, `${what} is at least 44 px wide`).toBeGreaterThanOrEqual(44);
}

async function signalStates(page: Page): Promise<string[]> {
  return dialog(page).locator(".vl-hall__sign").evaluateAll((els) => els.map((e) => e.getAttribute("data-logged") ?? ""));
}

for (const size of SIZES) {
  test.describe(`excalibur hall · guest · ${size.name}`, () => {
    test.use({ viewport: size.viewport, hasTouch: size.phone });

    test("1-3, 5, 9: the hall stands closed on day one and its door shows the four signals", async ({ page }, info) => {
      const w = WORDS.en;
      await openGuest(page, "/village");

      // 1: the hall is there, closed.
      const pin = page.getByTestId("hall-pin");
      await expect(pin).toHaveCount(1);
      await expect(pin).toHaveAttribute("data-place-state", "closed");
      const d = door(page, size.phone, w.name);
      await reach(page, d, size.phone);
      await expect(d).toBeVisible();
      await expect(d).toContainText(w.name);
      // Judge FAIL #4: the chip tells what the door tells. Closed until the sword is drawn.
      await expect(d).toContainText("Closed");
      if (size.phone) await expect(page.getByTestId("hall-row")).toContainText(w.closed);

      // 2: the village's own places are untouched: twelve pins (the Waterfall, #956, is the twelfth), one glow, and the hall is not the glow.
      // The Town Hall pin (row 32 slice 2, .vl-townhall-pin) is a link to the Hall of Fame, and the Collectives pin (row 33 slice 2, .vl-collectives-pin) is a link to the Collectives house: neither is a place, so neither is counted.
      await expect(page.locator(".vl-pins > li:not(.vl-hall-pin):not(.vl-townhall-pin):not(.vl-collectives-pin)")).toHaveCount(12);
      await expect(page.locator('.vl-pins > li[data-place-state="next"]')).toHaveCount(1);
      await expect(pin).not.toHaveAttribute("data-place-state", "next");

      // 3: a 44 × 44 door that opens a dialog.
      await atLeast44(d, "the hall's door");
      await expect(d).toHaveAttribute("aria-haspopup", "dialog");
      await shot(page, info, `excalibur-hall-map-${size.name}`);
      await knock(d, size.phone);
      const dlg = dialog(page);
      await expect(dlg).toBeVisible();
      await expect(dlg).toHaveAttribute("role", "dialog");
      await expect(dlg.getByRole("heading", { name: w.name })).toBeVisible();
      await expect(dlg).toContainText(w.closed);
      await expect(dlg.locator(".vl-hall__sign")).toHaveCount(4);
      for (const [i, name] of w.signals.entries()) {
        await expect(dlg.locator(".vl-hall__sign").nth(i)).toContainText(name);
        await expect(dlg.locator(".vl-hall__sign").nth(i)).toContainText(w.notYet);
      }
      expect(await signalStates(page)).toEqual(["false", "false", "false", "false"]);
      const signIn = dlg.getByRole("link", { name: w.signIn });
      await expect(signIn).toHaveAttribute("href", "/auth?redirect=%2Fzone-of-genius%2Fexcalibur");
      await atLeast44(signIn, "«Sign in to mark them»");
      await expect(dlg.getByRole("link", { name: "Book the session" })).toHaveCount(0);

      // 9: plain words only.
      const text = (await dlg.innerText()).toLowerCase();
      for (const word of ["xp", "level", "streak", "points", "rank", "!"]) {
        expect(text, `the hall never says «${word}»`).not.toContain(word);
      }

      // 5: the dialog fits, passes axe, and closes with its 44 px button and with Escape.
      await noSideScroll(page);
      const box = (await dlg.boundingBox())!;
      expect(box.x, "the dialog starts inside the screen").toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, "the dialog ends inside the screen").toBeLessThanOrEqual(size.viewport.width);
      expect(await seriousAxe(page, "[data-testid=hall-dialog]")).toEqual([]);
      await settled(page);
      await shot(page, info, `excalibur-hall-door-guest-${size.name}`);
      const close = dlg.getByRole("button", { name: w.close });
      await atLeast44(close, "the close button");
      await close.click();
      await expect(dlg).toHaveCount(0);
      await knock(d, size.phone);
      await expect(dialog(page)).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(dialog(page)).toHaveCount(0);
    });

    for (const lang of ["ru", "es"] as const) {
      test(`4: ${lang.toUpperCase()} speaks its own words at the door`, async ({ page }, info) => {
        const w = WORDS[lang];
        await openGuest(page, `${w.prefix}/village`);
        const d = door(page, size.phone, w.name);
        await reach(page, d, size.phone);
        await expect(d).toContainText(w.name);
        await knock(d, size.phone);
        const dlg = dialog(page);
        await expect(dlg.getByRole("heading", { name: w.name })).toBeVisible();
        await expect(dlg).toContainText(w.closed);
        for (const [i, name] of w.signals.entries()) {
          await expect(dlg.locator(".vl-hall__sign").nth(i)).toContainText(name);
          await expect(dlg.locator(".vl-hall__sign").nth(i)).toContainText(w.notYet);
        }
        await expect(dlg.getByRole("link", { name: w.signIn })).toBeVisible();
        await expect(dlg.getByRole("button", { name: w.close })).toBeVisible();
        await noSideScroll(page);
        await settled(page);
        await shot(page, info, `excalibur-hall-door-${lang}-${size.name}`);
      });
    }
  });
}

test.describe("excalibur hall · reduced motion", () => {
  test.use({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });

  test("6: the door opens without animation", async ({ page }) => {
    await openGuest(page, "/village");
    await page.getByTestId("hall-door").click();
    await expect(dialog(page)).toBeVisible();
    const names = await page.evaluate(() =>
      [".vl-hall", ".vl-hall-veil"].map((s) => getComputedStyle(document.querySelector(s)!).animationName),
    );
    expect(names, "no animation on the dialog or its veil under reduced motion").toEqual(["none", "none"]);
  });
});

/** Signed in, with the 4.1 record answered locally: `signals` are the rows the player has logged. */
async function signedInWith(page: Page, signals: string[]): Promise<string[]> {
  await signInAsMock(page);
  // Registered after signInAsMock's catch-all, so it wins for the signals table.
  await page.route(/\.supabase\.co\/rest\/v1\/excalibur_signals/, (route) =>
    route.request().method() === "GET"
      ? route.fulfill({
          json: signals.map((signal) => ({
            signal,
            evidence: `evidence ${signal}`,
            logged_at: "2026-12-20T12:00:00Z",
            updated_at: "2026-12-20T12:00:00Z",
          })),
        })
      : route.fallback(),
  );
  const writes: string[] = [];
  page.on("request", (r) => {
    if (/\.supabase\.co\/rest\/v1\/excalibur_signals/.test(r.url()) && !["GET", "HEAD"].includes(r.method())) writes.push(`${r.method()} ${r.url()}`);
  });
  return writes;
}

base.describe("excalibur hall · signed in", () => {
  for (const size of SIZES) {
    base.describe(size.name, () => {
      base.use({ viewport: size.viewport, hasTouch: size.phone });

      base(`7: A and B logged: two marked, the door stays closed and leads to the Excalibur page (${size.name})`, async ({ page }) => {
        const writes = await signedInWith(page, ["A", "B"]);
        await page.goto("/village");
        const pin = page.getByTestId("hall-pin");
        await baseExpect(pin).toHaveAttribute("data-place-state", "closed", { timeout: 25_000 });
        const d = door(page, size.phone, WORDS.en.name);
        await reach(page, d, size.phone);
        await baseExpect(d).toContainText("Closed", { timeout: 25_000 });
        await knock(d, size.phone);
        const dlg = dialog(page);
        await baseExpect(dlg).toContainText(WORDS.en.closed);
        await baseExpect.poll(() => signalStates(page)).toEqual(["true", "true", "false", "false"]);
        await baseExpect(dlg.locator(".vl-hall__sign").nth(0)).toContainText("Marked");
        await baseExpect(dlg.locator(".vl-hall__sign").nth(2)).toContainText("Not yet");
        await baseExpect(dlg.getByRole("link", { name: "Mark them on the Excalibur page" })).toHaveAttribute("href", "/zone-of-genius/excalibur");
        await baseExpect(dlg.getByRole("link", { name: "Book the session" })).toHaveCount(0);
        baseExpect(writes, "the hall only reads the record").toEqual([]);
      });

      base(`8: D logged: the door opens onto the booking shared with 4.1 (${size.name})`, async ({ page }, info) => {
        const writes = await signedInWith(page, ["A", "B", "C", "D"]);
        await page.goto("/village");
        const pin = page.getByTestId("hall-pin");
        await baseExpect(pin).toHaveAttribute("data-place-state", "open", { timeout: 25_000 });
        const d = door(page, size.phone, WORDS.en.name);
        await reach(page, d, size.phone);
        await baseExpect(d).toContainText("Door open");
        await atLeast44(d, "the open door");
        await shot(page, info, `excalibur-hall-map-open-${size.name}`);
        await knock(d, size.phone);
        const dlg = dialog(page);
        await baseExpect(dlg).toHaveAttribute("data-hall-state", "open");
        await baseExpect(dlg).toContainText("The door is open. Book your session with Sasha.");
        await baseExpect(dlg).not.toContainText(WORDS.en.closed);
        baseExpect(await signalStates(page)).toEqual(["true", "true", "true", "true"]);
        const book = dlg.getByRole("link", { name: "Book the session" });
        await baseExpect(book).toHaveAttribute("href", BOOKING);
        await baseExpect(book).toHaveAttribute("target", "_blank");
        await baseExpect(book).toHaveAttribute("rel", /noopener/);
        await atLeast44(book, "«Book the session»");
        baseExpect(await seriousAxe(page, "[data-testid=hall-dialog]")).toEqual([]);
        baseExpect(writes, "the hall only reads the record").toEqual([]);
        await settled(page);
        await shot(page, info, `excalibur-hall-door-open-${size.name}`);
      });
    });
  }
});
