import { expect, test } from "../helpers/guest";

/**
 * Row 12, layer 2 (issue #989): the first five fixes from docs/02-strategy/qa-layer-1-2026-12.md (Top 10),
 * one check per fix, at the two widths the QA run used: 390 and 1366. Guest view, no sign-in.
 * Runs in the `desktop` project only: it sets its own widths, so the other three projects would repeat it.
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
  // Fix 1: the village medallion and the home mark, top-left of the home screen, are 44 x 44 or larger.
  for (const lang of ["", "/ru", "/es"]) {
    test(`fix 1 · ${lang || "/en"} home: medallion and home mark are 44 px targets at ${size.name}`, async ({ page }) => {
      await open(page, `${lang}/`, size);
      const links = page.locator("[data-brand-lockup] a");
      await expect(links.first()).toBeVisible();
      const count = await links.count();
      expect(count, "the lockup holds the medallion and the home mark").toBeGreaterThanOrEqual(2);
      for (let i = 0; i < count; i++) {
        const box = await links.nth(i).boundingBox();
        if (!box) continue; // a hidden twin
        expect(box.width, `link ${i} width`).toBeGreaterThanOrEqual(44);
        expect(box.height, `link ${i} height`).toBeGreaterThanOrEqual(44);
      }
    });
  }

  // Fix 2: the five elements under START are in the reader's language.
  const ELEMENTS = {
    ru: { heading: "Ты — пятый элемент", words: ["Тело", "Земля", "Жизненная сила и опора", "Эмоции", "Вода", "Уникальность", "Эфир", "Ум", "Воздух", "Дух", "Огонь"] },
    es: { heading: "Eres el quinto elemento", words: ["Cuerpo", "Tierra", "Vitalidad y cimiento", "Emociones", "Agua", "Unicidad", "Éter", "Mente", "Aire", "Espíritu", "Fuego"] },
  } as const;
  for (const lang of ["ru", "es"] as const) {
    test(`fix 2 · /${lang} home: the five elements speak ${lang.toUpperCase()} at ${size.name}`, async ({ page }) => {
      await open(page, `/${lang}/`, size);
      const section = page.locator("#fifth");
      await expect(section.locator("h2")).toHaveText(ELEMENTS[lang].heading);
      // textContent, not innerText: the elements sit far below the fold and are CSS-uppercased.
      const text = (await section.textContent()) ?? "";
      for (const word of ELEMENTS[lang].words) expect(text, word).toContain(word);
      for (const english of ["Fifth Element", "Vitality and foundation", "Mastery of inner weather", "Clarity and perception", "The fire that moves you", "Earth", "Water", "Ether"]) {
        expect(text, `no English «${english}» left`).not.toContain(english);
      }
    });
  }
  test(`fix 2 · /en home keeps its English at ${size.name}`, async ({ page }) => {
    await open(page, "/", size);
    await expect(page.locator("#fifth h2")).toHaveText("You Are The Fifth Element");
    await expect(page.locator("#fifth")).toContainText("Vitality and foundation");
  });

  // Fix 4: /stone leads to the stone instead of the 404 page.
  for (const lang of ["", "/ru", "/es"]) {
    test(`fix 4 · ${lang || "/en"}/stone opens the stone, not the 404, at ${size.name}`, async ({ page }) => {
      await open(page, `${lang}/stone`, size);
      await expect(page).toHaveURL(new RegExp(`${lang}/game/stone$`));
      await expect(page.getByTestId("stone-page")).toBeVisible();
      await expect(page.getByTestId("excalibur-stone")).toBeVisible();
      await expect(page.getByText("404", { exact: true })).toHaveCount(0);
    });
  }

  // Fix 5: the task under «La piedra» is Spanish; EN and RU stay as they were.
  const STONE = {
    "/es": { title: "La piedra", lead: "Una espada en una piedra. Cada señal que marques abre una grieta en ella.", state: "La piedra está entera." },
    "/ru": { title: "Камень", lead: "Меч в камне. Каждый знак, который ты отметишь, открывает в камне трещину.", state: "Камень цел." },
    "": { title: "The stone", lead: "A sword in a stone. Each sign you mark opens one crack in it.", state: "The stone is whole." },
  } as const;
  for (const lang of ["/es", "/ru", ""] as const) {
    test(`fix 5 · ${lang || "/en"}/game/stone shows its own task line at ${size.name}`, async ({ page }) => {
      await open(page, `${lang}/game/stone`, size);
      const stone = page.getByTestId("excalibur-stone");
      await expect(stone).toBeVisible();
      await expect(stone.locator("h2")).toHaveText(STONE[lang].title);
      await expect(stone).toContainText(STONE[lang].lead);
      await expect(stone).toContainText(STONE[lang].state);
      if (lang === "/es") {
        const text = (await stone.textContent()) ?? "";
        for (const english of ["A sword in a stone", "Mine", "Recognized", "Needed", "Exchange", "Mark it", "Not yet"]) {
          expect(text, `no English «${english}» left`).not.toContain(english);
        }
      }
    });
  }
}

// Fix 3: on the desktop map every place link is a 44 px target, and it still opens where its label is.
test("fix 3 · /village at 1366: every pin link is at least 44 px tall and a click on its label reaches it", async ({ page }) => {
  await open(page, "/village", WIDTHS[1]);
  await expect(page.locator(".vl-root")).toHaveAttribute("data-progress", "ready");
  const links = page.locator(".vl-pin__link");
  await expect(links.first()).toBeVisible();
  const count = await links.count();
  expect(count).toBeGreaterThanOrEqual(10);
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    const box = await link.boundingBox();
    if (!box) continue;
    expect(box.height, `pin link ${i} «${(await link.textContent())?.trim()}»`).toBeGreaterThanOrEqual(44);
    // The label (the visible name chip) still belongs to its own link: the topmost element at its centre is inside it.
    const name = link.locator(".vl-pin__name");
    if (!(await name.count())) continue;
    const nb = await name.boundingBox();
    if (!nb) continue;
    const owner = await page.evaluate(
      ([x, y]) => document.elementFromPoint(x, y)?.closest(".vl-pin__link")?.textContent ?? null,
      [nb.x + nb.width / 2, nb.y + nb.height / 2],
    );
    expect(owner, `label of «${(await name.textContent())?.trim()}» is covered by another link`).toBe(await link.textContent());
  }
});

test("fix 3 · /village at 390: the phone list is untouched by the desktop pin rule", async ({ page }) => {
  await open(page, "/village", WIDTHS[0]);
  await expect(page.locator(".vl-root")).toHaveAttribute("data-progress", "ready");
  const pinStyle = await page.locator(".vl-pin__link").first().evaluate((el) => getComputedStyle(el).pointerEvents);
  expect(pinStyle, "on a phone the map pins stay inert; the list carries the links").toBe("none");
});
