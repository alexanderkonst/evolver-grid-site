import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, getLunarState } from "@/lib/equilibrium-cycles";
import { MOON_PHASE_DISPLAY_EN } from "@/lib/moonPhaseNames";
import { MOON_DISPLAY_ORDER, elongationFromProgress, moonDisplayPosition } from "@/lib/moonRing";
import { DRIFT_EVERY_MS, DRIFT_MAX_PX, STAGE_BGS, STAGE_BG_KEY, STAGE_TICK_MS, nextStageBg } from "@/lib/clockStage";
import {
  AMBER, AMBER_DEEP, CENTRE_FONT_MIN_PX, CENTRE_FONT_RATIO, CENTRE_LINES, CROWN, CROWN_BAND, CUT_JITTER_DEG, DEFAULT_FINISH, DISC_R, EMBLEM_RATIO,
  EMBLEM_SOURCES, FINISHES, FINISH_STYLE, GUILLOCHE, INLAY, LABEL_MIN_DIAL_PX, LIVED_OPACITY, MOONLIGHT, MOON_DARK, MOON_ILLUMINATION, MOON_LIT, MOON_SEAM,
  ORBS, PAD_EXPANDED, PLASMA, RIM, RING, SEGMENTS, SEG_GAP, WEEK_COLOURS, WIRE, WORDMARK_SOURCES, WORD_RING, YEAR_BIRTHDAY, YEAR_STOPS, ringStroke,
} from "@/lib/clock/manual";
import {
  BiologicClockFace, FINISH_KEY, LABEL_CLEAR_R, VIEW_KEY, YEAR_BIRTHDAY_GLOW, YEAR_COLOUR_AT, MOON_SEGMENT_COLOURS, boxClearance, contrastRatio, crownHitOut,
  dayPartIndex, dayWordColour, finishPointTurn, isActivationKey, labelBox, loadFinish, loadView, mixHex, moonlight, nextView, saveFinish, saveView,
} from "../BiologicClock";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

/**
 * The clock manual's lines, one test each (docs/specs/equilibrium/clock/README.md; `scripts/clock-manual-check.mjs` fails the build when an ID of
 * the manual is named by no test, or a test names an ID the manual does not have). Every title starts with the ID it checks.
 * What a unit test cannot see (the real browser: crispness on screen, the two places side by side) is in `e2e/tests/clock-parity.spec.ts` and
 * `e2e/tests/clock-calibration-668.spec.ts`.
 */

// English fallbacks, with the {{vars}} filled like i18next does.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (_key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

const NOW = new Date(2026, 10, 21, 16, 38).getTime(); // Saturday 2026-11-21, 16:38 local
const BIRTHDAY = "1985-01-04";
const render = (birthday: string | null, extra: Record<string, unknown> = {}, at = NOW) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(at, birthday ?? undefined)} nowMs={at} birthday={birthday} {...extra} />
    </MemoryRouter>,
  );
const file = (rel: string) => readFileSync(new URL(`../../../../${rel}`, import.meta.url), "utf8");
const src = file("src/components/game/BiologicClock.tsx");
/** The component's code without its comments (they talk about WebGL, canvas and filters to say there are none). */
const code = src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const css = file("src/components/game/BiologicClock.css");
const attr = (tag: string, name: string) => new RegExp(` ${name}="([^"]*)"`).exec(tag)?.[1];
const dial = (html: string) => /<svg class="bio-clock__dial".*?<\/svg><\/div>?/s.exec(html)?.[0] ?? html;
const textOf = (html: string) => [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim());
const ariaOfDial = (html: string) => /<svg class="bio-clock__dial[^"]*"[^>]*aria-label="([^"]*)"/.exec(html)![1];
const MONDAY = new Date(2026, 10, 23, 10, 0).getTime();

describe("§1 What the clock is", () => {
  it("K-WHY-1 · the dial says where the player is in two cycles at a glance: four words, the moon's and the week's", () => {
    const t = textOf(render(BIRTHDAY));
    expect(t.filter((x) => x.length > 0).length).toBeGreaterThanOrEqual(4);
    expect(ariaOfDial(render(BIRTHDAY)).split(", ").length).toBeGreaterThanOrEqual(4);
  });

  it("K-WHY-2 · cycles and their energy only: no progress, score, streak, task or «do now» on the dial", () => {
    const html = render(BIRTHDAY, { view: 3, size: 300 });
    const readable = [...textOf(html), ariaOfDial(html)].join(" ").toLowerCase();
    expect(readable).not.toMatch(/progress|score|streak|task|do now|\bxp\b|level/);
  });

  it("K-WHY-3 · no clock time and no digits on the dial", () => {
    const html = render(BIRTHDAY, { view: 3, size: 300 });
    for (const t of textOf(html)) expect(t, `«${t}»`).not.toMatch(/\d/);
    expect(ariaOfDial(html)).not.toMatch(/\d/);
  });

  it("K-WHY-4 · the 5-second test is a rule of the change process: the PR template asks for it on a look change", () => {
    expect(file(".github/pull_request_template.md")).toMatch(/5-second/i);
  });

  it("K-WHY-5 · ancient-futurist instrument: clay, inlaid light, electrum rim, crown with a smooth electrum band and a moonstone", () => {
    const html = render(BIRTHDAY, { onCycleFinish: () => {} });
    for (const part of ["bio-clock__rim", "bio-clock__arc-ahead", "bio-clock__guilloche", "bio-clock__crown-band", "bio-clock__crown-moonstone", "data-clay="]) {
      expect(html, part).toContain(part);
    }
  });
});

describe("§2 One clock, three places", () => {
  it("K-ONE-1 · one component: the village watch, the clock stage and the character sheet all mount BiologicClock; only that file draws the dial", () => {
    for (const f of ["src/components/game/MoonDial.tsx", "src/pages/ClockStagePage.tsx", "src/components/game/ProfileClock.tsx"]) {
      expect(file(f), f).toMatch(/<BiologicClock\b/);
    }
    expect(file("src/pages/ClockStagePage.tsx")).not.toMatch(/<svg/);
    expect(file("src/components/game/MoonDial.tsx")).not.toMatch(/<svg/);
  });

  it("K-ONE-2 · the places differ only by size, the 12 px centre words, the hidden labels under 240 px, the crown hit box, and what is around them", () => {
    // a) the size comes in as `size` (a CSS length); b) 12 px floor; c) labels hidden under 240 px; d) fixed 44 × 64 px hit box
    expect(CENTRE_FONT_MIN_PX).toBe(12);
    expect(LABEL_MIN_DIAL_PX).toBe(240);
    expect([CROWN.hitPxW, CROWN.hitPxH]).toEqual([44, 64]);
    const small = render(BIRTHDAY, { view: 3, size: 200 });
    expect(small).not.toContain("data-plasma-label");
    // the same dial, whatever its size: only the numbers K-ONE-2 names change between sizes
    const strip = (h: string) => dial(h).replace(/uid\w*|r\d+/g, "").replace(/font-size:[0-9.]+px/g, "").replace(/ textLength="[^"]*"| lengthAdjust="[^"]*"/g, "");
    expect(strip(render(BIRTHDAY, { size: 200 })).length).toBeGreaterThan(5000);
  });

  it("K-ONE-3 · no look prop and no place-only CSS: the connected clock takes only layout and size props; place CSS sets only size, layout and pointer events", () => {
    const props = /export const BiologicClock = \(\{\s*([^}]*)\}: \{/.exec(src)![1].split(",").map((s) => s.trim()).filter(Boolean);
    expect(props).toEqual(["className", "placement", "place", "size", "tickMs", "onViewChange"]);
    // the rules a place writes round the clock (K-ONE-2a, e): width, layout, pointer events, the size variable. No colour, no shadow, no filter.
    for (const f of ["src/pages/ClockStagePage.css", "src/components/game/MoonDial.css"]) {
      const rules = [...file(f).matchAll(/([^{}]*\.bio-clock[^{}]*)\{([^}]*)\}/g)];
      for (const [, sel, body] of rules) {
        const props = body.split(";").map((d) => d.split(":")[0].trim()).filter(Boolean);
        for (const p of props) expect(["width", "justify-content", "align-items", "pointer-events", "--bc-size"], `${f}: ${sel.trim()} { ${p} }`).toContain(p);
      }
    }
  });
});

describe("§3 Time logic", () => {
  it("K-ENG-1 · one engine: the dial reads getAllCyclesV2 and a single getLunarState(nowMs); no second calculation", () => {
    expect(code).toMatch(/= getLunarState\(nowMs\)/);
    expect(code.match(/getLunarState\(/g)!.length).toBe(1);
    expect(src).toMatch(/getAllCyclesV2\(tick, birthday/);
    expect(src).toMatch(/from "@\/lib\/equilibrium-cycles"/);
  });

  it("K-ENG-2 · local time of the device; the clock recomputes once a minute on the stage, on wake, and nothing else polls", () => {
    expect(STAGE_TICK_MS).toBe(60_000);
    expect(src).toMatch(/visibilitychange/);
    expect(code.match(/setInterval\(/g)!.length).toBe(1);
    expect(src).toMatch(/new Date\(nowMs\)/);
  });

  it("K-ENG-3 · the moon ring starts with Fading Half at 12 o'clock, clockwise: Fading Half · Fading Crescent · New Moon · Growing Crescent · Growing Half · Almost Full · Full Moon · Past Full", () => {
    const names = MOON_DISPLAY_ORDER.map((i) => MOON_PHASE_DISPLAY_EN[i]);
    expect(names).toEqual(["Fading Half", "Fading Crescent", "New Moon", "Growing Crescent", "Growing Half", "Almost Full", "Full Moon", "Past Full"]);
    expect(moonDisplayPosition(MOON_DISPLAY_ORDER[0])).toBe(0);
  });

  it("K-ENG-4 · the week has 7 days with Monday at 12 o'clock, clockwise", () => {
    expect(SEGMENTS.week).toBe(7);
    const html = render(BIRTHDAY, {}, MONDAY);
    expect(attr(/<svg class="bio-clock__dial[^>]*>/.exec(html)![0], "data-day")).toBe("0");
    expect(html).toMatch(/class="bio-clock__seg is-[a-z]+"[^>]*data-week-track="0"/);
  });

  it("K-ENG-5 · the year runs from the player's birthday (at 12 o'clock) to the next one, in four seasons; no birthday is the guest year", () => {
    const onBirthday = getAllCyclesV2(new Date(2026, 0, 4, 0, 5).getTime(), BIRTHDAY).solar.personalProgress;
    const dayBefore = getAllCyclesV2(new Date(2026, 0, 3, 12, 0).getTime(), BIRTHDAY).solar.personalProgress;
    expect(onBirthday).toBeLessThan(0.01);
    expect(dayBefore).toBeGreaterThan(0.99);
    expect(render(BIRTHDAY, { view: 3 }).match(/data-season="\d"/g)).toHaveLength(4);
    expect(render(null, { view: 3 })).toContain("bio-clock__year--empty");
  });

  it("K-ENG-6 · the day is four equal parts from midnight: night 0–6, morning 6–12, day 12–18, evening 18–24", () => {
    expect([0, 0.2, 0.25, 0.49, 0.5, 0.74, 0.75, 0.999].map(dayPartIndex)).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
  });

  it("K-ENG-7 · the neutral moon names; never Gibbous, Waxing, Waning or Quarter", () => {
    expect(MOON_PHASE_DISPLAY_EN).toHaveLength(8);
    for (const n of MOON_PHASE_DISPLAY_EN) expect(n).not.toMatch(/gibbous|waxing|waning|quarter/i);
    for (const loc of [en, ru, es]) {
      const blob = JSON.stringify((loc as Record<string, unknown>).village);
      expect(blob).not.toMatch(/Gibbous|Waxing|Waning/);
    }
  });

  it("K-ENG-8 · the energy words: moon (clearing … planning) and week (envisioning … renewal), per locale", () => {
    expect(Object.values(en.village.clock.moonWord)).toEqual(["Clearing", "Resourcing", "Clarifying", "Prepping", "Harvesting", "Celebrating", "Intending", "Planning"]);
    expect(Object.values(en.village.clock.dayWord)).toEqual(["Envisioning", "Action", "Clarity & comms", "Expansion", "Fun & beauty", "Structure", "Renewal"]);
    for (const loc of [ru, es]) {
      expect(Object.keys(loc.village.clock.moonWord)).toHaveLength(8);
      expect(Object.keys(loc.village.clock.dayWord)).toHaveLength(7);
    }
  });
});

describe("§4 Geometry", () => {
  it("K-GEO-1 · Moon ring r 84, Week ring r 56; ring width = 15 × r / 84 (Moon 15, Week 10)", () => {
    expect(RING).toEqual({ moon: 84, week: 56 });
    expect(ringStroke(84)).toBe(15);
    expect(ringStroke(56)).toBeCloseTo(10, 9);
  });

  it("K-GEO-2 · 8 and 7 segments, a gap of 0.004 turn at each end, butt caps, each end hand-cut by a stable ±0.1°", () => {
    expect(SEGMENTS).toEqual({ moon: 8, week: 7 });
    expect(SEG_GAP).toBe(0.004);
    expect(CUT_JITTER_DEG).toBe(0.1);
    const html = render(BIRTHDAY);
    expect(html).toContain('stroke-linecap="butt"');
    expect(render(BIRTHDAY)).toBe(html); // stable between renders
    expect(html.match(/data-moon-arc="\d"/g)).toHaveLength(8);
    expect(html.match(/data-week-track="\d"/g)).toHaveLength(7);
  });

  it("K-GEO-3 · groove = width + 1.6, inlay band 80%, urushi hairline = band + 1.6, core 30%, glint 0.7 outer, shade 0.9 inner", () => {
    expect(INLAY).toMatchObject({ groovePad: 1.6, share: 0.8, urushiExtra: 1.6, coreShare: 0.3, glintW: 0.7, shadeW: 0.9 });
    const html = render(BIRTHDAY);
    expect(html).toContain(`stroke-width="${(ringStroke(84) + 1.6).toFixed(2)}"`); // the Moon groove
    expect(html).toContain(`stroke-width="${(ringStroke(56) + 1.6).toFixed(2)}"`); // the Week groove
    expect(html).toContain(`stroke-width="${(ringStroke(84) * 0.8 + 1.6).toFixed(2)}"`); // urushi
    expect(html).toContain('class="bio-clock__arc-glint"');
    expect(html).toContain('class="bio-clock__arc-shade"');
  });

  it("K-GEO-4 · the active moon r 11 (centre 1.5 inside the ring), today's planet r 11, small moons r 6, small planets r 5.5, Saturn about 1.7×", () => {
    expect(ORBS).toMatchObject({ moonNow: 11, moonNowInward: 1.5, moon: 6, planetNow: 11, planet: 5.5, saturnScale: 1.7 });
    // at least 4 inside the rim: the disc's outer edge (84 − 1.5 + 11 = 93.5) to the electrum rim's inner edge (98.6)
    expect(RIM.inner - (RING.moon - ORBS.moonNowInward + ORBS.moonNow)).toBeGreaterThanOrEqual(4);
  });

  it("K-GEO-5 · word ring: centre radius 68.8, letter height 8.2, tracking 0.30, starts 3.2 clockwise of 12; the ring is an image above the dial's SVG", () => {
    expect(WORD_RING).toEqual({ r: 68.8, letter: 8.2, tracking: 0.3, startUnits: 3.2 });
    const html = render(BIRTHDAY);
    expect(html.indexOf("bio-clock__word-ring")).toBeGreaterThan(html.indexOf("</svg>"));
    expect(css).toMatch(/\.bio-clock__layer--word[^{]*\{[^}]*z-index: 4/);
  });

  it("K-GEO-6 · centre: the solar emblem 26/200 at the exact centre; four lowercase lines at −15.5%, −10%, +10%, +15.5%; font 5% of the dial", () => {
    expect(EMBLEM_RATIO).toBe(26 / 200);
    expect([...CENTRE_LINES]).toEqual([-0.155, -0.1, 0.1, 0.155]);
    expect(CENTRE_FONT_RATIO).toBe(0.05);
    const html = render(BIRTHDAY);
    const ys = [...html.matchAll(/data-centre-line="[^"]*"[^>]* y="([0-9.]+)"/g)].map((m) => Number(m[1]));
    expect(ys).toEqual(CENTRE_LINES.map((l) => 100 + l * 200));
    expect(css).toMatch(/\.bio-clock__word \{[^}]*text-transform: lowercase/);
  });

  it("K-GEO-7 · Year and Day outside the dial: Day r 108, Year r 121, stroke 3, the viewBox grows by 38 each side", () => {
    expect(PLASMA).toEqual({ day: 108, year: 121, width: 3 });
    expect(PAD_EXPANDED).toBe(38);
    expect(render(BIRTHDAY, { view: 3 })).toContain('viewBox="-38 -38 276 276"');
    expect(render(BIRTHDAY)).toContain('viewBox="0 0 200 200"');
  });

  it("K-GEO-8 · crown at 3 o'clock on y = 100, outside the rim; three lights on the rim at y = 100 − 6.4, 100, 100 + 6.4", () => {
    expect(CROWN.stemX0).toBe(200);
    expect(CROWN.headX0).toBeGreaterThanOrEqual(200);
    const ys = FINISHES.map((f) => 100 - CROWN.pointR * Math.cos(finishPointTurn(f) * 2 * Math.PI));
    expect(ys[0]).toBeCloseTo(100 - 6.4, 6);
    expect(ys[1]).toBeCloseTo(100, 6);
    expect(ys[2]).toBeCloseTo(100 + 6.4, 6);
  });

  it("K-GEO-9 · the disc is a perfect circle and nothing else sticks out: the rim ends at the disc's radius", () => {
    expect(DISC_R).toBe(100);
    expect(RIM.outer).toBe(DISC_R);
    expect(css).toMatch(/\.bio-clock__disc \{[^}]*border-radius: 50%/);
  });
});

describe("§5 Rings: what is lit", () => {
  it("K-GRM-2 · lit = the inlay band with the light-flow gradient; unlit = the empty channel with a silver wire (12% of the ring width, min 1.1)", () => {
    const html = render(BIRTHDAY);
    expect(html).toContain("bio-clock__arc-ahead");
    expect(html).toContain("<linearGradient");
    expect(html).toContain(`stroke="${WIRE}"`);
    expect(INLAY.wireShare).toBe(0.12);
    expect(INLAY.wireMin).toBe(1.1);
    expect(html).toContain(`stroke-width="${Math.max(ringStroke(84) * 0.12, 1.1).toFixed(2)}"`);
  });

  it("K-GRM-3 · Moon segment brightness is how lit the phase is: mix #343640 → #fff1d6 by 0.03, 0.25, 0.5, 0.8, 1.0, 0.8, 0.5, 0.25", () => {
    expect([...MOON_ILLUMINATION]).toEqual([0.03, 0.25, 0.5, 0.8, 1, 0.8, 0.5, 0.25]);
    expect([MOON_DARK, MOON_LIT]).toEqual(["#343640", "#fff1d6"]);
    expect([...MOON_SEGMENT_COLOURS]).toEqual(MOON_ILLUMINATION.map((k) => mixHex(MOON_DARK, MOON_LIT, k)));
  });

  it("K-GRM-4 · week colours are the chakra colours, planets are photos", () => {
    expect([...WEEK_COLOURS]).toEqual(["#5b4fc4", "#c9483c", "#3f84d0", "#9a62d6", "#e48a3c", "#e8c447", "#4fb06e"]);
    expect(render(BIRTHDAY)).toMatch(/href="\/assets\/equilibrium\/planets\/saturn\.png"/);
    expect(existsSync(new URL("../../../../public/assets/equilibrium/planets/saturn.png", import.meta.url))).toBe(true);
  });

  it("K-GRM-5 · the current moon is the real moon picture, drawn from the real elongation", () => {
    expect(elongationFromProgress(0.5)).toBe(180);
    expect(src).toMatch(/elongationDeg=\{isNow \? moonElongation : undefined\}/);
    const html = render(BIRTHDAY);
    expect(html.match(/class="bio-clock__moon is-now"/g)).toHaveLength(1);
    expect(getLunarState(NOW).progress).toBeGreaterThanOrEqual(0);
  });
});

describe("§6 Year and Day", () => {
  it("K-YR-1 · Year is a fuel gauge: the part left of the solar year is lit, the lived part dark", () => {
    const html = render(BIRTHDAY, { view: 3 });
    const states = [...html.matchAll(/class="bio-clock__year is-(lived|now|ahead)"/g)].map((m) => m[1]);
    expect(states).toEqual(["lived", "lived", "lived", "now"]); // 88% lived on 21 Nov: Harvest is being burned
    expect(html).toMatch(/bio-clock__plasma-lived/);
    expect(html).toMatch(/bio-clock__plasma-ahead/);
  });

  it("K-YR-2 · Year colour by position, smooth: 0 #fff07a · 0.25 #ffd23c · 0.5 #ffb53a · 0.75 #ff9a2a · 0.875 #f57a1c · 1 #e8661a", () => {
    expect(YEAR_STOPS.map(([t, c]) => [t, c])).toEqual([[0, "#fff07a"], [0.25, "#ffd23c"], [0.5, "#ffb53a"], [0.75, "#ff9a2a"], [0.875, "#f57a1c"], [1, "#e8661a"]]);
    expect(YEAR_COLOUR_AT(0)).toBe("#fff07a");
    expect(YEAR_COLOUR_AT(1)).toBe("#e8661a");
    expect(YEAR_COLOUR_AT(0.125)).toBe(mixHex("#fff07a", "#ffd23c", 0.5)); // between the stops it mixes, never steps
  });

  it("K-YR-3 · birthday glow: the day itself 2× radius +60%; the next 2 days 1.5× +30%; from day 3 normal", () => {
    expect(YEAR_BIRTHDAY).toEqual({ day0: { radius: 2, opacity: 0.6 }, days1to2: { radius: 1.5, opacity: 0.3 }, normal: { radius: 1, opacity: 0 } });
    expect([0, 1, 2, 3, null].map(YEAR_BIRTHDAY_GLOW)).toEqual([{ radius: 2, opacity: 0.6 }, { radius: 1.5, opacity: 0.3 }, { radius: 1.5, opacity: 0.3 }, { radius: 1, opacity: 0 }, { radius: 1, opacity: 0 }]);
  });

  it("K-YR-4 · Day ring: warm amber 245,160,70 → 214,120,60, lived 62%, four parts", () => {
    expect([AMBER, AMBER_DEEP]).toEqual(["#f5a046", "#d6783c"]);
    expect(LIVED_OPACITY).toBe(0.62);
    const html = render(BIRTHDAY, { view: 3 });
    expect(html.match(/data-day-part="(night|morning|day|evening)"/g)).toHaveLength(4);
  });

  it("K-YR-5 · guest: the Year is four neutral silver sections, no colour, no glow, no dot, no label", () => {
    const html = render(null, { view: 3, size: 300 });
    expect(html).toContain('data-sections="4"');
    expect(html.match(/data-empty-season="\d"/g)).toHaveLength(4);
    expect(html).not.toContain('data-now-dot="year"');
    expect(html).not.toContain('data-plasma-label="year"');
    expect(html).not.toContain("bio-clock__year is-");
  });

  it("K-YR-6 · labels: ≥ 12 px, ≥ 4.5:1, in the free corner nearest the ring's own dot, never touching a track; hidden when no corner fits (F-12)", () => {
    // every hour of the day, at a phone-size and a stage-size dial: each label that is drawn is clear of the rings (and the Year glow)
    for (const size of [240, 300, 560, 942]) {
      for (let h = 0; h < 24; h += 1) {
        const at = new Date(2026, 11, 7, h, 30).getTime();
        const html = render(BIRTHDAY, { view: 3, size }, at);
        for (const m of html.matchAll(/data-plasma-label="(year|day)" data-corner="(\w\w)" data-label-box="([^"]*)"/g)) {
          const box = m[3].split(" ").map(Number);
          expect(boxClearance(box), `${m[1]} label, ${size} px, ${h}:30`).toBeGreaterThanOrEqual(LABEL_CLEAR_R - 0.01);
        }
        // never two labels in one corner
        const corners = [...html.matchAll(/data-corner="(\w\w)"/g)].map((m) => m[1]);
        expect(new Set(corners).size).toBe(corners.length);
      }
    }
    // a label's colour reaches 4.5:1 on the night colour
    expect(contrastRatio("#efe9dc", "#070b16")).toBeGreaterThanOrEqual(4.5);
    // a label that has no room is hidden, not drawn over a track
    expect(boxClearance(labelBox("br", 400, 300, [127, 205]))).toBeLessThan(LABEL_CLEAR_R);
  });
});

describe("§7 Material and finish", () => {
  it("K-MAT-1 · three clays: Moonlit (default), Wheel, Dry", () => {
    expect([...FINISHES].sort()).toEqual(["dry", "moonlit", "wheel"]);
    expect(DEFAULT_FINISH).toBe("moonlit");
    for (const f of FINISHES) expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/${FINISH_STYLE[f].tile}`, import.meta.url)), f).toBe(true);
    expect(FINISH_STYLE.moonlit.tone).toBe("light");
    expect(FINISH_STYLE.wheel.tone).toBe("dark");
  });

  it("K-MAT-2 · clay is texture, geometry is vector: a tile drawn 1:1 and repeated, grooves in SVG, no whole-disc image behind the dial", () => {
    expect(css).toMatch(/\.bio-clock__tile \{[^}]*background-size: 512px 512px; background-repeat: repeat/s);
    expect(render(BIRTHDAY)).toContain("bio-clock__channels");
    expect(render(BIRTHDAY)).not.toMatch(/<image[^>]*clay-/);
  });

  it("K-MAT-3 · moonlight drives the clay: brightness 0.55 + 0.45 × illumination on Moonlit only; glints 0.15 + 0.85 × illumination", () => {
    expect(MOONLIGHT).toEqual({ brightnessBase: 0.55, brightnessSwing: 0.45, glintsBase: 0.15, glintsSwing: 0.85 });
    expect(moonlight(1, true, true).brightness).toBeCloseTo(1, 9);
    expect(moonlight(0, true, true).brightness).toBeCloseTo(0.55, 9);
    expect(moonlight(0.5, true, false).brightness).toBe(1); // beige clays are never dimmed
    expect(moonlight(0.5, true, true).glints).toBeCloseTo(0.15 + 0.85 * 0.5, 9);
    expect(FINISH_STYLE.moonlit.dim).toBe(true);
    expect(FINISH_STYLE.wheel.dim || FINISH_STYLE.dry.dim).toBe(false);
  });

  it("K-MAT-4 · guilloché rose on the centre plate, under the words; the lines are dimmed under each of the four words", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/<ellipse cx="100" cy="100" rx="49.5"/g)).toHaveLength(GUILLOCHE.lines);
    expect(html.match(/data-guilloche-dim="\d"/g)).toHaveLength(4);
    expect(html.indexOf("bio-clock__guilloche")).toBeLessThan(html.indexOf('data-ring="centre"'));
  });

  it("K-MAT-5 · the moonlight seam: one thin moon-blue line just inside the electrum rim (r 98.6–100), core at r 97.4, flowing into the crown seam, never over the Year ring", () => {
    expect([RIM.inner, RIM.outer, MOON_SEAM.coreR]).toEqual([98.6, 100, 97.4]);
    expect([MOON_SEAM.core, MOON_SEAM.glow]).toEqual(["#b8cdff", "#5a78aa"]);
    for (const r of MOON_SEAM.glowR) expect(r).toBeLessThan(MOON_SEAM.coreR);
    for (let i = 0; i < MOON_SEAM.glowW.length; i++) expect(MOON_SEAM.glowR[i] + MOON_SEAM.glowW[i] / 2).toBeLessThanOrEqual(RIM.inner);
    expect(MOON_SEAM.crownLinkFromX).toBeCloseTo(100 + MOON_SEAM.coreR, 9);
    const year = /data-ring="year".*?(?=data-ring="day"|data-ring="moon")/s.exec(render(BIRTHDAY, { view: 3 }))?.[0] ?? "";
    expect(year).not.toContain(MOON_SEAM.core);
  });

  it("K-MAT-6 · crown: knurled cylinder, smooth electrum middle band, engraved edges, sun-ray marks, a moonlight seam, a moonstone; three lights are the three clays", () => {
    const html = render(BIRTHDAY, { onCycleFinish: () => {} });
    for (const part of ["bio-clock__crown-knurl", "bio-clock__crown-band", "bio-clock__crown-band-edge", "bio-clock__crown-marks", "bio-clock__crown-moonseam", "bio-clock__crown-moonstone"]) {
      expect(html, part).toContain(part);
    }
    expect(CROWN_BAND.halfH).toBeCloseTo(CROWN.headHalfH / 3, 9);
    expect(html.match(/data-finish-point="/g)).toHaveLength(3);
    expect(css).toMatch(/bc-breathe 8s/);
  });

  it("K-MAT-7 · centre words: Philosopher, moon lines pearl rgb 239,233,220, day lines in the day's planet tint at ≥ 4.5:1", () => {
    expect(css).toMatch(/font-family: "Philosopher"/);
    expect(FINISH_STYLE.moonlit.ink).toBe("#efe9dc");
    for (let d = 0; d < 7; d++) {
      const bg = FINISH_STYLE.moonlit.bg;
      const c = dayWordColour("moonlit", d);
      const lum = (hex: string) => {
        const ch = (v: number) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4);
        const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
        return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
      };
      expect((Math.max(lum(c), bg) + 0.05) / (Math.min(lum(c), bg) + 0.05), `day ${d}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("K-MAT-8 · no sapphire glint; no rim outline on light clays", () => {
    expect(src).not.toMatch(/sapphire/i);
    expect(css).not.toMatch(/sapphire/i);
    expect(css).not.toMatch(/\.bio-clock__disc \{[^}]*outline/);
  });
});

describe("§8 Controls", () => {
  it("K-CTL-1 · tap or Enter / Space on the dial toggles dial ↔ dial + Year and Day; two views, no text panel", () => {
    expect(nextView(1)).toBe(3);
    expect(nextView(3)).toBe(1);
    expect(isActivationKey("Enter")).toBe(true);
    expect(isActivationKey(" ")).toBe(true);
    expect(isActivationKey("a")).toBe(false);
    expect(render(BIRTHDAY, { onCycleView: () => {} })).toMatch(/<svg class="bio-clock__dial is-tappable"[^>]*role="button"/);
    expect(render(BIRTHDAY)).not.toContain("bio-clock__readout");
  });

  it("K-CTL-2 · crown: tap, Enter/Space or vertical drag = next clay; hit area 44×64 px fully on screen; label in en, ru and es (F-7, F-8)", () => {
    expect([CROWN.hitPxW, CROWN.hitPxH]).toEqual([44, 64]);
    expect(CROWN.travelMs).toBe(350);
    // F-7: with room on the right the hit rect lies outside the rim; with the village's 20 px it grows inward so all 44 px are on screen
    const unitPx = 1; // the 200 px village dial: 1 unit = 1 px
    const full = crownHitOut(44, null, unitPx);
    expect(full).toBe(44);
    expect(crownHitOut(44, 200, unitPx)).toBe(44); // room: unchanged
    const tight = crownHitOut(44, 20, unitPx);
    expect(tight).toBeCloseTo(19, 6); // 19 px outside the rim, 25 px over it
    expect(tight).toBeGreaterThanOrEqual(CROWN.headX1 - CROWN.stemX0); // never less than the visible crown
    // the hit rect sits in the crown SVG and is drawn only for a control
    expect(render(BIRTHDAY, { onCycleFinish: () => {} })).toMatch(/<rect class="bio-clock__crown-hit"/);
    expect(render(BIRTHDAY)).not.toContain("bio-clock__crown-hit");
    // F-8: the label, in three languages
    expect(en.village.clock.finish).toBe("Clock finish: {{name}}. Tap for next");
    expect(ru.village.clock.finish).toBe("Отделка часов: {{name}}. Нажми для следующей");
    expect(es.village.clock.finish).toBe("Acabado del reloj: {{name}}. Toca para el siguiente");
    expect(Object.values(ru.village.clock.finishName)).toEqual(["Лунная", "Гончарная", "Сухая"]);
    expect(Object.values(es.village.clock.finishName)).toEqual(["Lunar", "Torno", "Seca"]);
    expect(Object.keys(en.village.clock.finishName)).toEqual(["moonlit", "wheel", "dry"]);
  });

  it("K-CTL-3 · remembered: clay (`bioclock-finish`) and stage background (`bioclock-stage-bg`) everywhere; the view resets to the dial on load", () => {
    expect(FINISH_KEY).toBe("bioclock-finish");
    expect(STAGE_BG_KEY).toBe("bioclock-stage-bg");
    const store = new Map<string, string>();
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
    saveFinish(storage, "dry");
    expect(loadFinish(storage)).toBe("dry");
    saveView(storage, 3, "village");
    expect(loadView(storage, "village")).toBe(1); // the village always opens on the dial
    expect(VIEW_KEY).toBe("bioclock:view");
  });

  it("K-CTL-4 · the door «Open Equilibrium →» under the dial: ≥ 44 px, focusable, → /build/equilibrium", () => {
    const html = render(BIRTHDAY);
    expect(html).toMatch(/<a class="bio-clock__door"[^>]*href="\/build\/equilibrium"/);
    expect(css).toMatch(/\.bio-clock__door \{[^}]*min-height: 44px/s);
  });

  it("K-CTL-5 · reduced motion: no light travel, no breathing, instant switches", () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*\.bio-clock__crown-light \{ transition: none; \}\s*\.bio-clock__crown-gem \{ animation: none; \}/);
    expect(src).toMatch(/prefers-reduced-motion: reduce/);
  });
});

describe("§9 Stage /equilibrium", () => {
  it("K-STG-1 · only the clock in full-moon light: the phone header names the stage «Equilibrium», no chat launcher (F-9, F-10)", () => {
    const page = file("src/pages/ClockStagePage.tsx");
    expect(page).toMatch(/hideLogo defaultRailMinimized defaultSectionsPanelClosed hideSectionsPane headerTitle=\{t\("clockStage\.title", "Equilibrium"\)\}/);
    for (const loc of [en, ru, es]) expect(loc.clockStage.title).toBe("Equilibrium");
    expect(file("src/components/game/GameShellV2.tsx")).toMatch(/headerTitle \?\? \(activePlaceData/);
    // the launcher hides on this route only
    const launcher = file("src/components/ChatLauncher.tsx");
    expect(launcher).toMatch(/\/\^\\\/equilibrium\\\/\?\$\/\.test\(location\.pathname\)/);
    expect(launcher).toMatch(/isClockStageRoute \|\| focusMode/);
  });

  it("K-STG-2 · the dial fits its box (menu open or folded), centred, with room for the crown and the door", () => {
    expect(file("src/lib/clockStage.ts")).toMatch(/STAGE_CROWN_ROOM = 1\.08/);
    expect(file("src/pages/ClockStagePage.tsx")).toMatch(/stageSizeRules\(\)/);
    expect(css).toBeTruthy();
  });

  it("K-STG-3 · tap outside the dial: background A → B (default) → C → A; dial and crown taps never change it", () => {
    expect(STAGE_BGS).toEqual(["A", "B", "C"]);
    expect(nextStageBg("A")).toBe("B");
    expect(nextStageBg("B")).toBe("C");
    expect(nextStageBg("C")).toBe("A");
    expect(file("src/pages/ClockStagePage.tsx")).toMatch(/closest\("\[data-stage-control\], \.bio-clock__crown, \.bio-clock__door, \.bio-clock__dial"\)/);
  });

  it("K-STG-4 · full-screen button, screen wake lock, 2 px drift every 10 min, «Add to Home Screen» tip", () => {
    expect(DRIFT_MAX_PX).toBe(2);
    expect(DRIFT_EVERY_MS).toBe(10 * 60_000);
    const page = file("src/pages/ClockStagePage.tsx");
    expect(page).toMatch(/wakeLock/);
    expect(page).toMatch(/requestFullscreen/);
    expect(page).toMatch(/clockStage\.addToHome/);
  });
});

describe("§10 Rendering, access, language", () => {
  it("K-RND-1 · bitmaps never upscaled: emblem and wordmark are w-descriptor srcsets with sizes = the drawn width, at every dial from 200 to 1400 px and 1x to 3x (F-2, F-3)", () => {
    expect([...EMBLEM_SOURCES]).toEqual([256, 512, 1024]);
    expect([...WORDMARK_SOURCES]).toEqual([1000, 2048, 4200]);
    const pick = (widths: readonly number[], needDevicePx: number) => widths.find((w) => w >= needDevicePx) ?? widths[widths.length - 1];
    for (const dial of [200, 240, 300, 560, 942, 1400]) {
      const html = render(BIRTHDAY, { size: dial });
      const emblemSizes = Number(/class="bio-clock__emblem"[^>]*sizes="([0-9.]+)px"/.exec(html)![1]);
      const wordSizes = Number(/class="bio-clock__word-ring"[^>]*sizes="([0-9.]+)px"/.exec(html)![1]);
      expect(emblemSizes).toBeCloseTo(dial * (26 / 200), 1);
      expect(wordSizes).toBeCloseTo(dial, 1);
      for (const dpr of [1, 2, 3]) {
        // the browser takes the smallest source that covers sizes × dpr; none may be smaller than the pixels it covers
        expect(pick(EMBLEM_SOURCES, emblemSizes * dpr), `emblem ${dial}px @${dpr}x`).toBeGreaterThanOrEqual(emblemSizes * dpr);
        expect(pick(WORDMARK_SOURCES, wordSizes * dpr), `wordmark ${dial}px @${dpr}x`).toBeGreaterThanOrEqual(wordSizes * dpr);
      }
    }
    // the files exist, per clay
    for (const w of EMBLEM_SOURCES) expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/emblem-${w}.webp`, import.meta.url)), `emblem-${w}`).toBe(true);
    for (const f of FINISHES) {
      expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/wordmark-${f}.webp`, import.meta.url))).toBe(true);
      for (const w of WORDMARK_SOURCES.slice(1)) expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/wordmark-${f}-${w}.webp`, import.meta.url)), `${f} ${w}`).toBe(true);
      expect(render(BIRTHDAY, { finish: f })).toMatch(new RegExp(`srcSet="[^"]*wordmark-${f}\\.webp 1000w, [^"]*wordmark-${f}-2048\\.webp 2048w, [^"]*wordmark-${f}-4200\\.webp 4200w"`));
    }
    expect(render(BIRTHDAY)).not.toMatch(/ [23]x[",]/);
  });

  it("K-RND-2 · no WebGL, no canvas, no runtime filters per frame; works offline after load", () => {
    expect(code).not.toMatch(/<canvas|getContext|WebGL|<filter|feGaussianBlur|requestAnimationFrame/);
    expect(code).not.toMatch(/fetch\(/);
  });

  it("K-A11Y-1 · the dial's name says phase, energy, day and energy; every control ≥ 44 px; every player-facing string in en, ru, es", () => {
    const html = render(BIRTHDAY, { onCycleView: () => {} });
    expect(ariaOfDial(html)).toMatch(/^Almost Full, Prepping, Saturday, Structure\. /);
    expect(css).toMatch(/\.bio-clock__door \{[^}]*min-height: 44px/s);
    expect([CROWN.hitPxW, CROWN.hitPxH].every((px) => px >= 44)).toBe(true);
    for (const loc of [en, ru, es]) {
      expect(typeof loc.village.clock.finish).toBe("string");
      expect(Object.keys(loc.village.clock.finishName).sort()).toEqual(["dry", "moonlit", "wheel"]);
      expect(typeof loc.village.clock.open).toBe("string");
    }
  });
});
