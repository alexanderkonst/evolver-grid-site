import {
  box,
  coveredBy,
  expect,
  inflate,
  intersects,
  launcher,
  mapMove,
  openGuest,
  openPane,
  shot,
  test,
  visibleTextLines,
} from "../helpers/guest";

/**
 * GoBY §25 navigation DoD (epic #453), guest view. Each test name starts with the DoD row it checks,
 * so the PR comment table reads as the checklist. docs/templates/qa-pass.md §3.
 */

// Rooms every place must list (qa-pass §3). Update with the blueprint when a room is added or removed.
const ROOMS: Record<string, number> = { reception: 1, academy: 4, "quest-board": 10, house: 7 };

const closedLine = /^Opens when .+Inside: .+/;

test.describe("DoD 1 · one next-move glow", () => {
  test("/village shows exactly one next-move glow", async ({ page }, info) => {
    await openGuest(page, "/village");
    const move = await mapMove(page);

    // The map is the pins and the places list: each says `next` for one place only, and it is the card's place.
    const nexts = page.locator('section[aria-label="Digital Village map"] [data-place-state="next"]');
    expect(await nexts.count(), "a next-move glow on the map").toBeGreaterThan(0);
    // On a phone the pins are bare dots (no text); the places list carries the name.
    const texts = (await nexts.allTextContents()).map((t) => t.toLowerCase()).filter((t) => t.trim().length > 0);
    expect(texts.length, "a named next-move glow").toBeGreaterThan(0);
    for (const t of texts) expect(t, "every glow names the card's place").toContain(move.place.toLowerCase());
    // Each list (the pins, the places list) lights one place, never two.
    const perList = await page.evaluate(() =>
      Array.from(document.querySelectorAll('section[aria-label="Digital Village map"] ul, nav[aria-label="Places"] ul')).map(
        (ul) => Array.from(ul.children).filter((li) => li.getAttribute("data-place-state") === "next").length,
      ),
    );
    expect(perList.length, "the map has lists to check").toBeGreaterThan(0);
    for (const n of perList) expect(n, `one glow per list, got ${perList.join("/")}`).toBeLessThanOrEqual(1);
    await expect(page.locator(".vl-move__card")).toHaveCount(1);
    await shot(page, info, "village-one-glow");
  });
});

test.describe("DoD 2 · map, rail chip and pane row name the same move", () => {
  test("after Later the mounted rail agrees with the map and pane", async ({ page }, info) => {
    await openGuest(page, "/game/journey");
    const chips = page.locator('nav[aria-label="Village"] button[data-place-state="next"]');
    await expect(chips.first()).toBeAttached();
    const call = page.locator(".qb__call");
    await call.getByRole("button", { name: "Later" }).click();
    await expect(call).toHaveAttribute("data-moon-call", "later");
    // Read the persistent rail before loading a fresh map from the saved answer.
    const rail = await chips.evaluateAll((els) => els.map((el) => el.getAttribute("aria-label")?.toLowerCase()));
    await openGuest(page, "/village");
    const move = await mapMove(page);
    expect([...new Set(rail)]).toEqual([move.place.toLowerCase()]);
    await shot(page, info, "map-after-later");

    const href = await page.locator('nav[aria-label="Places"] [data-place-state="next"] a').first().getAttribute("href");
    await openGuest(page, href!);
    await openPane(page);
    const row = page.locator('#vl-rooms .vl-rooms__row[data-room-state="next"]');
    await expect(row).toHaveCount(1);
    expect((await row.innerText()).replace(/\s+/g, " ").toLowerCase()).toContain(move.title.toLowerCase());
  });

  test("map card, rail chip and pane row agree", async ({ page }, info) => {
    await openGuest(page, "/village");
    const move = await mapMove(page);
    // The place the move leads to: the glowing entry in the places list links to its scene.
    const placeHref = await page.locator('nav[aria-label="Places"] [data-place-state="next"] a').first().getAttribute("href");
    expect(placeHref, "the glowing place links to its scene").toMatch(/^\/village\//);

    // Rail chip (the rail lives on /game/*; the same save, the same selector).
    await openGuest(page, "/game/journey");
    const chips = page.locator('nav[aria-label="Village"] button[data-place-state="next"]');
    expect(await chips.count(), "the rail glows for one place").toBeGreaterThan(0);
    const chipNames = new Set((await chips.evaluateAll((els) => els.map((e) => e.getAttribute("aria-label") ?? ""))).map((s) => s.toLowerCase()));
    expect([...chipNames], "one rail chip name").toEqual([move.place.toLowerCase()]);
    await shot(page, info, "rail-chip");

    // Pane row on the place the move leads to.
    await openGuest(page, placeHref!);
    await openPane(page);
    const rows = page.locator('#vl-rooms .vl-rooms__row[data-room-state="next"]');
    await expect(rows, "the pane glows for one row").toHaveCount(1);
    const rowText = ((await rows.innerText()) ?? "").replace(/\s+/g, " ").toLowerCase();
    expect(rowText, "the pane row names the card's move").toContain(move.title.toLowerCase());
    await expect(page.locator(".vl-place.is-on h2")).toHaveText(new RegExp(`^${move.place}$`, "i"));
    await shot(page, info, "pane-next-row");
  });
});

test.describe("DoD 3 · where / next / home inside the first screen (3-second test)", () => {
  const FIRST_SCREEN_MS = Number(process.env.E2E_FIRST_SCREEN_MS ?? 3000);

  // Poll inside the same budget: the place copy re-flows once when the save lands (the title moves, the
  // element can be re-mounted for a frame), so a single read can hit a moment with no box. The test is
  // «all three are inside the first screen within FIRST_SCREEN_MS», not «at the first instant».
  const inViewport = async (page: import("@playwright/test").Page, sel: string, what: string) => {
    const loc = page.locator(sel).first();
    await expect(loc, `${what} visible within ${FIRST_SCREEN_MS} ms`).toBeVisible({ timeout: FIRST_SCREEN_MS });
    const vp = page.viewportSize()!;
    await expect
      .poll(
        async () => {
          const b = await loc.boundingBox();
          if (!b) return "no box yet";
          const out: string[] = [];
          if (b.x < 0) out.push(`left ${Math.round(b.x)}`);
          if (b.y < 0) out.push(`top ${Math.round(b.y)}`);
          if (b.x + b.width > vp.width) out.push(`right ${Math.round(b.x + b.width)} > ${vp.width}`);
          if (b.y + b.height > vp.height) out.push(`bottom ${Math.round(b.y + b.height)} > ${vp.height}`);
          return out.length ? out.join(", ") : "inside";
        },
        { message: `${what} inside the first screen`, timeout: FIRST_SCREEN_MS },
      )
      .toBe("inside");
  };

  test("/village answers where, next move, home", async ({ page }, info) => {
    await page.goto("/village", { waitUntil: "domcontentloaded" });
    await inViewport(page, "h1", "where: «The Digital Village»");
    await inViewport(page, ".vl-move__card a.vl-move__enter", "next move: ENTER on the card");
    await expect(page.locator(".vl-move__card .vl-move__result, .vl-move__card .vl-move__where").first()).toBeVisible();
    // Home on every width (GoBY §25.12): «← Title» in the corner, a compact «←» in the top bar on a phone.
    await inViewport(page, "a.vl-corner", "home: «← Title»");
    await shot(page, info, "village-first-screen");
  });

  // Decision (Hark, delegated by Sasha, 2026-11-25): phone /village has a way back to Title.
  test("/village: home is a 44x44 «Back to title» link that nothing covers", async ({ page }, info) => {
    await openGuest(page, "/village");
    const home = page.getByRole("link", { name: "Back to title" });
    await expect(home, "one home link with the name «Back to title»").toHaveCount(1);
    await expect(home).toBeVisible();
    await expect(home, "it goes to the title").toHaveAttribute("href", "/");
    const b = await box(home);
    expect(b.right - b.left, "target width").toBeGreaterThanOrEqual(44);
    expect(b.bottom - b.top, "target height").toBeGreaterThanOrEqual(44);
    expect(await coveredBy(home), "what covers home").toEqual([]);

    if (info.project.name === "phone") {
      // A compact «←» icon (no «Title» word) that clears the other top-bar controls.
      await expect(home, "icon only, no word").toHaveText("←", { useInnerText: true });
      const vp = page.viewportSize()!;
      expect(vp.width, "this check is for the phone width").toBeLessThan(768);
      const others: [string, import("@playwright/test").Locator][] = [
        ["the language chip", page.getByRole("button", { name: "Language" })],
        ["the moon medallion", page.getByRole("link", { name: "Back to village" })],
      ];
      for (const [name, loc] of others) {
        if (!(await loc.count())) continue; // the chip is guest-only and loads after the session check
        if (!(await loc.first().isVisible())) continue;
        expect(intersects(b, inflate(await box(loc.first()), 4)), `home meets ${name}`).toBe(false);
      }
    } else {
      await expect(home, "wide screens keep the word").toContainText(/title/i, { useInnerText: true });
    }
    await shot(page, info, "village-home");
  });

  // «Rooms» lives on a place, where home is «← Village»; the Title link must not sit under it or show there.
  test("/village/reception: «Back to title» is not shown over the place", async ({ page }) => {
    await openGuest(page, "/village/reception");
    await expect(page.getByRole("link", { name: "Back to title" })).toBeHidden();
  });

  for (const place of ["reception", "quest-board"]) {
    test(`/village/${place} answers where, next move, home`, async ({ page }, info) => {
      await page.goto(`/village/${place}`, { waitUntil: "domcontentloaded" });
      await inViewport(page, ".vl-place.is-on h2", "where: the place title");
      // Next: ENTER on an open place; on a closed one the enabled «Your next move» (DoD 6).
      await inViewport(page, ".vl-place .vl-enter", "next move: ENTER or «Your next move»");
      await inViewport(page, ".vl-place a.vl-back", "home: «← Village»");
      await shot(page, info, `${place}-first-screen`);
    });
  }
});

test.describe("DoD 4 · rooms pane lists all rooms, one line each", () => {
  for (const [place, count] of Object.entries(ROOMS)) {
    test(`/village/${place} lists ${count} room(s), each with one line`, async ({ page }, info) => {
      await openGuest(page, `/village/${place}`);
      await openPane(page);
      const rows = page.locator("#vl-rooms .vl-rooms__row");
      await expect(rows).toHaveCount(count);
      for (let i = 0; i < count; i++) {
        const row = rows.nth(i);
        await expect(row.locator(".vl-rooms__line"), `row ${i + 1} has exactly one line`).toHaveCount(1);
        expect(((await row.locator(".vl-rooms__line").textContent()) ?? "").trim().length, `row ${i + 1} line is not empty`).toBeGreaterThan(0);
      }
      await shot(page, info, `${place}-rooms`);
    });
  }
});

test.describe("DoD 5 · closed rooms are aria-disabled with a lock line", () => {
  for (const place of ["quest-board", "house"]) {
    test(`/village/${place}: every closed room is aria-disabled and says what opens it`, async ({ page }, info) => {
      await openGuest(page, `/village/${place}`);
      await openPane(page);
      const closed = page.locator('#vl-rooms .vl-rooms__row[data-room-state="closed"]');
      expect(await closed.count(), "a guest sees closed rooms here").toBeGreaterThan(0);
      for (let i = 0; i < (await closed.count()); i++) {
        const row = closed.nth(i);
        const a = row.locator("a");
        await expect(a, `closed row ${i + 1} is aria-disabled`).toHaveAttribute("aria-disabled", "true");
        await expect(a, `closed row ${i + 1} is not a link`).not.toHaveAttribute("href", /.*/);
        const line = ((await row.locator(".vl-rooms__line").textContent()) ?? "").trim();
        expect(line, `closed row ${i + 1}: «Opens when … Inside: …»`).toMatch(closedLine);
      }
      await shot(page, info, `${place}-closed-rooms`);
    });
  }
});

test.describe("DoD 6 · «Your next move» on a closed place is enabled and states its result", () => {
  // The Quest Board is not here: it is open to every guest (row 5, #923), so it has ENTER, not a closed place's next move.
  for (const place of ["workshop", "house"]) {
    test(`/village/${place}`, async ({ page }, info) => {
      await openGuest(page, `/village/${place}`);
      const move = page.locator(".vl-place a.vl-newcomer");
      await expect(move, "the one enabled next move").toHaveCount(1);
      await expect(move).toBeVisible();
      await expect(move).toContainText(/^(Your next move|This moon's call): .+/);
      await expect(move, "it goes somewhere").toHaveAttribute("href", /^\/\S+/);
      const disabledAncestor = await move.evaluate((el) => !!el.closest('[aria-disabled="true"]') || el.getAttribute("aria-disabled") === "true");
      expect(disabledAncestor, "no aria-disabled on it or above it").toBe(false);
      // It states what it gives (§25.6), tied to the link for screen readers.
      const id = await move.getAttribute("aria-describedby");
      expect(id, "the result line is described-by the link").toBeTruthy();
      const gives = (await page.locator(`[id="${id}"]`).textContent())?.trim() ?? "";
      expect(gives.length, "the result line is not empty").toBeGreaterThan(0);
      await shot(page, info, `${place}-next-move`);
    });
  }
});

test.describe("Row 5 · the Quest Board is open to a guest and the move has one name", () => {
  test("/village: the Quest Board station is a link, not «Not open yet»", async ({ page }) => {
    await openGuest(page, "/village");
    // A wide screen draws pins, a phone the list; one of them shows the station.
    const door = page.locator('.vl-pins a[href="/village/quest-board"], .vl-list a[href="/village/quest-board"]').locator("visible=true");
    await expect(door).toHaveCount(1);
    await expect(door).not.toHaveAttribute("aria-disabled", "true");
    await expect(door).not.toContainText(/not open yet/i);
    await expect(door.locator("xpath=ancestor::li[1]")).not.toHaveAttribute("data-place-state", "closed");
  });

  test("/village/quest-board: ENTER is enabled and goes to the move; the pane row, the pin and the card share one name", async ({ page }) => {
    await openGuest(page, "/village/quest-board");
    const enter = page.locator(".vl-place .vl-enter");
    await expect(enter).toHaveCount(1);
    await expect(enter).not.toHaveAttribute("aria-disabled", "true");
    await expect(enter).toHaveAttribute("href", /^\/\S+/);
    await openPane(page);
    const next = page.locator('#vl-rooms .vl-rooms__row[data-room-state="next"]');
    await expect(next, "one glowing row").toHaveCount(1);
    const name = ((await next.locator(".vl-rooms__label").textContent()) ?? "").trim();
    expect(name.length, "the row has a name").toBeGreaterThan(0);
    await expect(page.locator(".vl-place h2"), "the place scene is headed by the same name").toHaveText(name);
  });
});

test.describe("DoD 7 · no pane text under the Hide toggle or the «Chat with us» launcher", () => {
  // The pane is open on load on a wide screen and on the Quest Board; a phone opens the rest by hand.
  for (const place of ["quest-board", "reception"]) {
    test(`/village/${place}: no text under Hide or the launcher, at every scroll position`, async ({ page }, info) => {
      await openGuest(page, `/village/${place}`);
      await openPane(page);
      const hide = await box(page.locator("#vl-rooms .vl-rooms__hide"));
      const chat = await box(launcher(page));
      const pane = await box(page.locator("#vl-rooms"));
      await shot(page, info, `${place}-overlaps-top`);

      // The pane's edge keeps a gap above the launcher wherever they share a column.
      const offenders: string[] = [];
      const sharesColumn = pane.left < chat.right && pane.right > chat.left;
      if (sharesColumn && chat.top - pane.bottom < 8) {
        offenders.push(`pane edge ${Math.round(chat.top - pane.bottom)}px above the launcher (needs 8px)`);
      }

      // The title shares a row with Hide: they sit side by side, never one over the other.
      for (const l of await visibleTextLines(page, "#vl-rooms .vl-rooms__head", "#vl-rooms .vl-rooms__head", ".vl-rooms__hide")) {
        if (intersects(l, hide)) offenders.push(`head: «${l.text}» under Hide`);
      }

      // The rows scroll under the header: check each scroll position, top to bottom, so the line that arrives last is checked too.
      const body = page.locator("#vl-rooms .vl-rooms__body");
      const max = await body.evaluate((el) => el.scrollHeight - el.clientHeight);
      for (let y = 0; ; y += 120) {
        const at = Math.min(y, max);
        await body.evaluate((el, top) => { el.scrollTop = top; }, at);
        const lines = await visibleTextLines(page, "#vl-rooms .vl-rooms__body", "#vl-rooms .vl-rooms__body", ".vl-rooms__hide");
        for (const l of lines) {
          if (intersects(l, hide)) offenders.push(`scroll ${at}: «${l.text}» under Hide`);
          if (intersects(l, inflate(chat, 8))) offenders.push(`scroll ${at}: «${l.text}» within 8px of the launcher`);
        }
        if (at >= max) break;
      }
      if (max > 0) await shot(page, info, `${place}-overlaps-bottom`);
      expect(offenders, "pane text meeting a control").toEqual([]);
    });
  }

  // Seen in the same screenshots: the global language chip (fixed, top-right) sat on «Hide», and on a phone on «Rooms».
  for (const place of ["quest-board", "reception"]) {
    test(`/village/${place}: nothing covers the Hide / Rooms toggle`, async ({ page }, info) => {
      await openGuest(page, `/village/${place}`);
      // Closed pane first (a phone starts that way on the Reception): the «Rooms» control.
      const toggle = page.locator(".vl-rooms__toggle");
      if (await toggle.count()) {
        expect(await coveredBy(toggle), "what covers «Rooms»").toEqual([]);
        await toggle.click();
      }
      await openPane(page);
      expect(await coveredBy(page.locator("#vl-rooms .vl-rooms__hide")), "what covers «Hide»").toEqual([]);
      await shot(page, info, `${place}-controls`);
    });
  }
});
