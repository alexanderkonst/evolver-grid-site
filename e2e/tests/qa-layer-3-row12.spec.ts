import { expect, test } from "../helpers/guest";

/**
 * Row 12, layer 3 (issue #974, judge FAIL #1 on row 12): the findings layer 2 left open, one check each,
 * at the two widths the QA run used (390 and 1366), guest view. Desktop project only: it sets its own widths.
 * Red on the code before the layer-3 fixes, green after (qa-pass §8, §12).
 */
const WIDTHS = [
  { name: "390", width: 390, height: 844 },
  { name: "1366", width: 1366, height: 900 },
] as const;

test.beforeEach(({}, info) => {
  test.skip(info.project.name !== "desktop", "sets its own viewports (390 and 1366)");
});

async function open(page: import("@playwright/test").Page, path: string, size: (typeof WIDTHS)[number]) {
  await page.setViewportSize({ width: size.width, height: size.height });
  await page.goto(path, { waitUntil: "domcontentloaded" });
}

for (const size of WIDTHS) {
  // Untranslated body on /es/game/meet: no English Café line under a Spanish rail.
  const CAFE = {
    es: { has: ["Círculos que organizan los vecinos", "Próximos", "Pasados"], gone: ["Circles hosted by villagers", "Upcoming", "No circles"] },
    ru: { has: ["Круги, которые собирают жители деревни", "Скоро", "Прошедшие"], gone: ["Circles hosted by villagers", "Upcoming", "No circles"] },
  } as const;
  for (const lang of ["es", "ru"] as const) {
    test(`L3 · /${lang}/game/meet: the Café speaks ${lang.toUpperCase()} at ${size.name}`, async ({ page }) => {
      await open(page, `/${lang}/game/meet`, size);
      // `main` is the rooms pane first on a phone, so read the whole page body.
      const main = page.locator("body");
      await expect(main).toContainText(CAFE[lang].has[0]);
      const text = (await main.textContent()) ?? "";
      for (const word of CAFE[lang].has) expect(text, word).toContain(word);
      for (const english of CAFE[lang].gone) expect(text, `no English «${english}»`).not.toContain(english);
    });
  }

  // «No circles yet this week» above a listed circle: the empty line points at the event listed under it.
  test(`L3 · /game/meet: the empty line does not contradict the listed event at ${size.name}`, async ({ page }) => {
    await open(page, "/game/meet", size);
    const main = page.locator("body");
    await expect(main).toContainText("The next event is below");
    await expect(main).not.toContainText("No circles yet this week");
  });

  // Generic and English tab titles.
  const TITLES: [string, RegExp][] = [
    ["/es/game/meet", /Café/],
    ["/ru/game/meet", /Кафе/],
    ["/game/stone", /The Stone/],
    ["/es/game/stone", /La piedra/],
    ["/ru/game/stone", /Камень/],
    ["/equilibrium", /Equilibrium/],
    ["/ru/equilibrium", /Эквилибриум/],
    ["/es/equilibrium", /Equilibrio/],
  ];
  for (const [path, re] of TITLES) {
    test(`L3 · ${path}: the tab title names the place at ${size.name}`, async ({ page }) => {
      await open(page, path, size);
      await expect.poll(() => page.title()).toMatch(re);
      expect(await page.title()).not.toBe("Find Your Top Talent");
    });
  }

  // Overlapping glyph links: in the rail no link's box may cover more than a sliver of a place chip.
  test(`L3 · /equilibrium: no rail link sits on a place chip at ${size.name}`, async ({ page }) => {
    // At 390 the rail is a closed drawer; the collapsed 72 px rail is the 1366 case.
    test.skip(size.width < 1024, "the rail is a drawer on a phone");
    await open(page, "/equilibrium", size);
    await expect(page.getByRole("button", { name: "Entry Portal" }).first()).toBeVisible();
    const overlaps = await page.evaluate(() => {
      const chips = [...document.querySelectorAll<HTMLElement>("nav button[data-place]")];
      const links = [...document.querySelectorAll<HTMLElement>("nav a")];
      const out: string[] = [];
      for (const chip of chips) {
        const c = chip.getBoundingClientRect();
        if (!c.width) continue;
        for (const link of links) {
          const l = link.getBoundingClientRect();
          if (!l.width) continue;
          const w = Math.min(c.right, l.right) - Math.max(c.left, l.left);
          const h = Math.min(c.bottom, l.bottom) - Math.max(c.top, l.top);
          if (w > 1 && h > 1 && !link.closest("[data-place]")) out.push(`${link.getAttribute("aria-label")} over ${chip.getAttribute("data-place")}: ${Math.round(w)}x${Math.round(h)}`);
        }
      }
      return out;
    });
    // At 1366 on /equilibrium the rail is collapsed (72 px); that is where the 24 px sign used to sit on the chip.
    expect(overlaps, overlaps.join("; ")).toEqual([]);
  });

  // The moon-dial label names Equilibrium in the reader's script.
  const DIAL = { ru: "Эквилибриум", es: "Equilibrio" } as const;
  for (const lang of ["ru", "es"] as const) {
    test(`L3 · /${lang}/village: the moon-dial label says ${DIAL[lang]} at ${size.name}`, async ({ page }) => {
      await open(page, `/${lang}/village`, size);
      const dial = page.locator("aside.moon-dial").first();
      await expect(dial).toBeAttached();
      const label = (await dial.getAttribute("aria-label")) ?? "";
      expect(label).toContain(DIAL[lang]);
      expect(label).not.toContain("Equilibrium");
    });
  }
}
