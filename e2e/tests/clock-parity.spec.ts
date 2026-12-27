import { expect, test, type Page } from "@playwright/test";

/**
 * Clock E (issue #783), §0.2 «Places»: every place renders the same BiologicClock. Guest view, no sign-in.
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-parity.spec.ts
 *
 * The places a guest can open: the Village `/village`, the stage `/equilibrium`, and the product page. `/build/equilibrium` sits behind the player gate (MeGate), so the
 * same page is opened through `/preview/equilibrium-v2` (App.tsx: the same EquilibriumV2Page, no gate). The character sheet `/game/me/overview` (ProfileClock) is behind
 * the gate too: it is covered by `src/components/game/__tests__/BiologicClock.parity.test.tsx` (every mount found by grep, same props, same markup).
 *
 * Fixed time, as the etalon picture (2026-12-05T17:27:00-07:00, America/Mazatlan), Moonlit. The dial's SVG is serialised in its own 200-unit coordinates, React ids renamed to
 * their order of appearance, numbers rounded to 2 decimals (the moon is drawn from the elongation at the millisecond), and compared with the Village's, at 390 and 1280.
 * Allowed differences, and nothing else (§0.2 + K-ONE-2): a) the dial's size in px (outside the SVG); b) centre words (`<text>`: font size and squeeze); c) the Year and Day
 * labels (none left); d) the crown's hit rect (44 … 56 × 64 CSS px); the guilloché rose, whose pitch is constant on screen by L-9; and L-17: the open icon is not on the stage.
 */
const FROZEN = new Date("2026-12-05T17:27:00-07:00");
const PLACES = [
  { name: "village", path: "/village", icon: true },
  { name: "stage", path: "/equilibrium", icon: false },
  { name: "product", path: "/preview/equilibrium-v2", icon: true },
] as const;

const serialise = (page: Page) =>
  page.evaluate(() => {
    const svg = document.querySelector(".bio-clock__dial")!.cloneNode(true) as Element;
    // Only the Village supplies onDialTap. Check its interaction separately from the drawing.
    svg.classList.remove("is-tappable");
    svg.removeAttribute("role");
    svg.querySelectorAll("text, .bio-clock__crown-hit, [data-guilloche], [class*=guilloche]").forEach((n) => n.remove());
    let html = svg.outerHTML.replace(/\s(style|class)=""/g, "");
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    ids.forEach((id, i) => {
      html = html.split(`"${id}"`).join(`"id${i}"`).split(`#${id})`).join(`#id${i})`).split(`"#${id}"`).join(`"#id${i}"`);
    });
    return html.replace(/-?\d+\.\d{3,}/g, (n) => String(Math.round(Number(n) * 100) / 100));
  });

for (const [width, height] of [[390, 844], [1280, 800]]) {
  test.describe(`${width}×${height}`, () => {
    test.use({ viewport: { width, height }, timezoneId: "America/Mazatlan" });

    test("every place draws the same clock; only the stage lacks the open icon (§0.2, L-17)", async ({ page, browser }) => {
      const drawn: Record<string, string> = {};
      const icons: Record<string, number> = {};
      for (const place of PLACES) {
        const ctx = await browser.newContext({ viewport: { width, height }, timezoneId: "America/Mazatlan", baseURL: test.info().project.use.baseURL });
        const p = await ctx.newPage();
        await p.clock.setFixedTime(FROZEN);
        await p.addInitScript(() => window.localStorage.setItem("bioclock-finish", "moonlit"));
        await p.goto(place.path, { waitUntil: "load" });
        await expect(p.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 25_000 });
        const dial = p.locator(".bio-clock__dial").first();
        const tappable = place.name === "village";
        await expect(dial).toHaveAttribute("role", tappable ? "button" : "group");
        expect(await dial.evaluate(el => el.classList.contains("is-tappable"))).toBe(tappable);
        await p.waitForTimeout(1200);
        drawn[place.name] = await serialise(p);
        icons[place.name] = await p.locator(".bio-clock__open").count();
        await expect(p.locator(".bio-clock__door"), `${place.name}: the pill is gone`).toHaveCount(0);
        await ctx.close();
      }
      void page;
      expect(drawn.village.length, "the village clock is drawn").toBeGreaterThan(5000);
      for (const place of PLACES.filter((x) => x.name !== "village")) {
        expect(drawn[place.name], `${place.name} draws the village's clock`).toBe(drawn.village);
      }
      for (const place of PLACES) expect(icons[place.name], `${place.name}: open icon count`).toBe(place.icon ? 1 : 0);
    });

    test("the open icon: 44 px hit, 28 px electrum circle at 5 o'clock, just outside the rim, opens /equilibrium, keyboard focus visible", async ({ page }) => {
      for (const path of ["/village", "/preview/equilibrium-v2"]) {
        await page.goto(path, { waitUntil: "load" });
        await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 25_000 });
        await page.waitForTimeout(600);
        const icon = page.locator(".bio-clock__open");
        await expect(icon, path).toHaveCount(1);
        await expect(icon).toHaveAttribute("href", "/equilibrium");
        await expect(icon).toHaveAttribute("aria-label", "Open Equilibrium");
        const hit = (await icon.boundingBox())!;
        expect(hit.width, `${path}: hit width`).toBeGreaterThanOrEqual(44);
        expect(hit.height, `${path}: hit height`).toBeGreaterThanOrEqual(44);
        const dial = (await page.locator(".bio-clock__stage").first().boundingBox())!;
        const dot = (await page.locator(".bio-clock__open-dot").boundingBox())!;
        expect(dot.width, `${path}: the circle seen`).toBeGreaterThanOrEqual(28 - 0.5);
        const R = dial.width / 2;
        const dx = dot.x + dot.width / 2 - (dial.x + R);
        const dy = dot.y + dot.height / 2 - (dial.y + R);
        expect((Math.atan2(dx, -dy) * 180) / Math.PI, `${path}: at 5 o'clock (150° clockwise from 12)`).toBeCloseTo(150, 0);
        expect(Math.hypot(dx, dy) - R, `${path}: just outside the rim`).toBeGreaterThan(dot.width / 2);
        expect(hit.x >= 0 && hit.x + hit.width <= width, `${path}: the hit is on screen`).toBe(true);
        await icon.focus();
        await expect(icon).toBeFocused();
        await expect(page.locator(".bio-clock__open-dot")).toHaveCSS("outline-style", "solid"); // keyboard focus is visible (the lit amber glow is in the same rule)
      }
    });

    test("the open icon opens the full page", async ({ page }) => {
      await page.goto("/village", { waitUntil: "load" });
      await expect(page.locator(".bio-clock__open")).toBeVisible({ timeout: 25_000 });
      await page.locator(".bio-clock__open").click();
      await expect(page).toHaveURL(/\/equilibrium$/);
      await expect(page.locator(".bio-clock__open")).toHaveCount(0); // and there it is not shown again
    });
  });
}
