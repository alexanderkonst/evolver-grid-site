import { expect, test } from "../helpers/guest";
import type { Page } from "@playwright/test";
import { LABEL_MIN_DIAL_PX } from "../../src/lib/clock/manual";

/**
 * Clock parity (clock manual §14 item 1; K-ONE-1, K-ONE-2, K-ONE-3).
 * One clock in three places: `/village` and `/equilibrium` must draw the same SVG, in the same 200-unit geometry, at a fixed time.
 *
 * Time is frozen (`page.clock.setFixedTime`, 2026-12-07 11:00 in America/Mazatlan), guest view. For each place and each of 390×844 and 1280×800,
 * in view 1 and in view 3 (a tap on the dial), every `svg` inside `.bio-clock` is serialised element by element (React ids normalised, numbers
 * rounded to 0.1) and the village is compared with the stage. The only differences allowed are the manual's K-ONE-2 list, written out below as
 * `ALLOWED`; anything else fails the test and names the element and the attribute.
 *
 * Runs in the desktop project only (it sets its own viewports).
 *   PREVIEW_URL=http://127.0.0.1:8080 npx playwright test tests/clock-parity.spec.ts --project=desktop
 */

const FROZEN = "2026-12-07T11:00:00-07:00";
const PLACES = ["/village", "/equilibrium"] as const;
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 1280, height: 800 },
] as const;

type Node = { path: string; tag: string; cls: string; attrs: Record<string, string>; text: string };
type Snapshot = { nodes: Node[]; dialPx: number };

/** Every svg of the clock, one record per element: path, tag, class, normalised attributes, own text. Ids and numbers are normalised here. */
const snapshot = async (page: Page): Promise<Snapshot> =>
  page.evaluate(() => {
    const clock = document.querySelector(".bio-clock");
    if (!clock) throw new Error("no .bio-clock on the page");
    const svgs = [...clock.querySelectorAll("svg")].filter((s) => !s.parentElement?.closest("svg"));
    // ids are numbered in document order (React's useId differs per place), longest first when substituting so one id never eats another
    const ids: string[] = [];
    svgs.forEach((s) => s.querySelectorAll("[id]").forEach((el) => ids.push(el.id)));
    const order = [...new Set(ids)];
    const bySize = [...order].sort((a, b) => b.length - a.length);
    const idIndex = (id: string) => `ID${order.indexOf(id)}`;
    const norm = (v: string) => {
      let out = v;
      for (const id of bySize) out = out.split(id).join(idIndex(id));
      return out.replace(/-?\d+\.\d+/g, (n) => {
        const r = (Math.round(parseFloat(n) * 10) / 10).toFixed(1);
        return r === "-0.0" ? "0.0" : r;
      });
    };
    const nodes: Array<{ path: string; tag: string; cls: string; attrs: Record<string, string>; text: string }> = [];
    const walk = (el: Element, path: string) => {
      const attrs: Record<string, string> = {};
      for (const a of el.getAttributeNames()) attrs[a] = norm(el.getAttribute(a) ?? "");
      const own = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent ?? "").join("");
      nodes.push({ path, tag: el.tagName.toLowerCase(), cls: el.getAttribute("class") ?? "", attrs, text: own.trim() });
      [...el.children].forEach((c, i) => walk(c, `${path}/${c.tagName.toLowerCase()}[${i}]`));
    };
    svgs.forEach((s, i) => walk(s, `svg[${i}]`));
    const stage = document.querySelector(".bio-clock__stage") as HTMLElement;
    const view3 = clock.getAttribute("data-view") === "3";
    const stagePx = stage.getBoundingClientRect().width;
    return { nodes, dialPx: view3 ? (stagePx * 200) / 276 : stagePx };
  });

type Diff = { path: string; what: string; village: string; stage: string; cls: string; tag: string; ancestors: string; names: string };

const diffSnapshots = (a: Snapshot, b: Snapshot): Diff[] => {
  const byPath = (s: Snapshot) => new Map(s.nodes.map((n) => [n.path, n]));
  const [ma, mb] = [byPath(a), byPath(b)];
  const out: Diff[] = [];
  const classOf = (m: Map<string, Node>, path: string) => {
    // the element's own class and its ancestors' classes: the allowlist asks «is this inside a label?»
    const parts = path.split("/");
    const chain: string[] = [];
    for (let i = 1; i <= parts.length; i++) {
      const n = m.get(parts.slice(0, i).join("/"));
      chain.push(`${n?.cls ?? ""}${n && n.attrs["data-plasma-label"] !== undefined ? " data-plasma-label" : ""}`);
    }
    return chain.join(" | ");
  };
  for (const [path, na] of ma) {
    const nb = mb.get(path);
    const ancestors = classOf(ma, path);
    if (!nb) {
      out.push({ path, what: "(only on the village)", village: na.tag, stage: "", cls: na.cls, tag: na.tag, ancestors, names: Object.keys(na.attrs).join(" ") });
      continue;
    }
    if (na.tag !== nb.tag) out.push({ path, what: "tag", village: na.tag, stage: nb.tag, cls: na.cls, tag: na.tag, ancestors, names: Object.keys(na.attrs).join(" ") });
    if (na.text !== nb.text) out.push({ path, what: "text", village: na.text, stage: nb.text, cls: na.cls, tag: na.tag, ancestors, names: Object.keys(na.attrs).join(" ") });
    for (const k of new Set([...Object.keys(na.attrs), ...Object.keys(nb.attrs)])) {
      if (na.attrs[k] !== nb.attrs[k]) out.push({ path, what: k, village: na.attrs[k] ?? "(none)", stage: nb.attrs[k] ?? "(none)", cls: na.cls, tag: na.tag, ancestors, names: Object.keys(na.attrs).join(" ") });
    }
  }
  for (const [path, nb] of mb) {
    if (!ma.has(path)) out.push({ path, what: "(only on the stage)", village: "", stage: nb.tag, cls: nb.cls, tag: nb.tag, ancestors: classOf(mb, path), names: Object.keys(nb.attrs).join(" ") });
  }
  return out;
};

/**
 * The allowlist: the manual's K-ONE-2, and nothing else. Each entry says which manual line allows it and when it applies.
 *  K-ONE-2b: centre words are never below 12 px, so on a dial under 240 px the font size is 12 px, not 5% of the dial, and a long name is squeezed
 *            sideways (`textLength`, `lengthAdjust`) to fit the Week ring; the guilloché's dim plates follow the words' size and width.
 *  K-ONE-2c: Year and Day labels are hidden under a 240 px dial.
 *  K-ONE-2d: the crown hit area is a fixed 44 × 64 px whatever the dial size (so its size in units differs; where it sits also follows the room on screen).
 */
const ALLOWED: Array<{ id: string; why: string; applies: (d: Diff, ctx: { villageDial: number; stageDial: number }) => boolean }> = [
  {
    id: "K-ONE-2b",
    why: "centre word font size and textLength / lengthAdjust",
    applies: (d) => d.cls.includes("bio-clock__word") && (d.what === "style" || d.what === "textLength" || d.what === "lengthAdjust"),
  },
  {
    id: "K-ONE-2b",
    why: "guilloché dim-plate rects (sized by the centre words)",
    applies: (d) => d.tag === "rect" && d.names.includes("data-guilloche-dim") && ["x", "y", "width", "height", "rx"].includes(d.what),
  },
  {
    id: "K-ONE-2c",
    why: "Year and Day labels under a 240 px dial",
    applies: (d, ctx) => Math.min(ctx.villageDial, ctx.stageDial) < LABEL_MIN_DIAL_PX && /plasma-label/.test(d.ancestors + d.cls),
  },
  {
    id: "K-ONE-2d",
    why: "crown hit rect",
    applies: (d) => d.cls.includes("bio-clock__crown-hit") && ["x", "y", "width", "height"].includes(d.what),
  },
];

const label = (d: Diff) => `${d.path} [${d.cls || d.tag}] ${d.what}: village=${JSON.stringify(d.village)} stage=${JSON.stringify(d.stage)}`;

test.describe("clock parity: the village and the stage draw the same SVG (K-ONE-1, K-ONE-2, K-ONE-3)", () => {
  // Playwright needs the fixtures pattern before `info`
  // eslint-disable-next-line no-empty-pattern
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== "desktop", "sets its own viewports: desktop project only");
  });
  test.use({ timezoneId: "America/Mazatlan" });

  for (const vp of VIEWPORTS) {
    for (const view of [1, 3] as const) {
      test(`K-ONE-1 · K-ONE-2 · K-ONE-3 · ${vp.width}×${vp.height}, view ${view}: only the K-ONE-2 differences`, async ({ browser }) => {
        const shots: Snapshot[] = [];
        for (const path of PLACES) {
          const ctx = await browser.newContext({ viewport: vp, timezoneId: "America/Mazatlan" });
          const page = await ctx.newPage();
          await page.clock.setFixedTime(FROZEN);
          await page.goto(path, { waitUntil: "load" });
          await expect(page.locator(".bio-clock__dial").first()).toBeVisible({ timeout: 25_000 });
          await page.evaluate(() => document.fonts.ready);
          if (view === 3) {
            await page.locator(".bio-clock__dial").first().click({ force: true, position: { x: 8, y: 8 } });
            await expect(page.locator(".bio-clock").first()).toHaveAttribute("data-view", "3");
          }
          await page.waitForTimeout(700); // textLength is set once the font is measured
          shots.push(await snapshot(page));
          await ctx.close();
        }
        const [village, stage] = shots;
        expect(village.nodes.length, "the village clock has SVG").toBeGreaterThan(50);
        const ctx = { villageDial: village.dialPx, stageDial: stage.dialPx };
        const diffs = diffSnapshots(village, stage);
        const unexpected = diffs.filter((d) => !ALLOWED.some((a) => a.applies(d, ctx)));
        expect(unexpected.map(label), `differences outside K-ONE-2 (${diffs.length - unexpected.length} allowed)`).toEqual([]);
      });
    }
  }
});
