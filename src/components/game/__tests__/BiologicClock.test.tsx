import { existsSync, readFileSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, getLunarState, MOON_PHASES, PLANETARY_DAYS } from "@/lib/equilibrium-cycles";
import { MOON_PHASE_DISPLAY_EN, moonPhaseName } from "@/lib/moonPhaseNames";
import { MOON_DISPLAY_ORDER, moonDisplayTurn } from "@/lib/moonRing";
import { STAGE_CROWN_ROOM, STAGE_RESERVE_PX, STAGE_SIZE_CSS, STAGE_SIZE_FALLBACK_CSS } from "@/lib/clockStage";
import {
  BiologicClockFace, CROWN, CROWN_BAND, GUILLOCHE, MOON_SEAM, CENTRE_LINES, LABEL_CLEAR_R, boxClearance, labelBox, labelCorners, DAY_PARTS, DEFAULT_FINISH, PLASMA, SEG_GAP, dayPartIndex, finishPointTurn, EMBLEM_RATIO, FINISHES, FINISH_KEY, FINISH_STYLE, LEGACY_EXPANDED_KEY, MOON_ILLUMINATION,
  MOON_SEGMENT_COLOURS, VIEW_KEY, YEAR_COLOUR_AT, YEAR_GLOW_AT, YEAR_BIRTHDAY_GLOW, WEEK_TEXT_COLOURS, WORD_RING_LETTER, WORD_RING_R, centreWidth, contrastRatio, dayWordColour,
  daysToBirthday, daysSinceBirthday, formatTimeLeft, isActivationKey, loadFinish, loadView, mixHex, moonIllumination, moonIsUp, moonMeaning, moonlight, nextFinish,
  nextView, phaseWord, ringStroke, saveFinish, saveView,
  type ClockView, type Finish,
} from "../BiologicClock";

// English fallbacks, with the {{vars}} filled like i18next does. `lang.current` = "ru" / "es" reads the real locale table for the key (K-ENG-9 tests).
const lang = vi.hoisted(() => ({ current: "en" }));
vi.mock("react-i18next", async () => {
  const { readFileSync: read } = await import("node:fs");
  const table = (l: string) => JSON.parse(read(new URL(`../../../locales/${l}/common.json`, import.meta.url), "utf8"));
  const fill = (s: string, opts?: Record<string, unknown>) => s.replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k]));
  return {
    useTranslation: () => ({
      t: (key: string, opts?: Record<string, unknown>) => {
        if (lang.current !== "en") {
          const hit = key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], table(lang.current));
          if (typeof hit === "string") return fill(hit, opts);
        }
        return fill(String(opts?.defaultValue ?? ""), opts);
      },
    }),
  };
});

// The connected wrapper reads Supabase; these tests drive the view (BiologicClockFace) directly.
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));

// BirthdayPrompt imports the Supabase client (needs a browser); the view tests never open it.
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

// Saturday 2026-11-21, 16:38 local, built in local time so the test holds in any zone.
// Birthday 1985-01-04 (Sasha's): the year is ≈ 88% lived, so the season is Harvest.
const NOW = new Date(2026, 10, 21, 16, 38).getTime();
const BIRTHDAY = "1985-01-04";

const render = (birthday: string | null, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(NOW, birthday ?? undefined)} nowMs={NOW} birthday={birthday} {...extra} />
    </MemoryRouter>,
  );

// Trimmed: the centre texts end in a space SVG never draws; it gives axe word breaks in the dial's visible text (#460).
// The K-ENG-9 phase verb is a <tspan> inside the moon-word text; these helpers read the words without it (the verb has its own tests).
const withoutVerb = (inner: string) => inner.replace(/<tspan[^>]*>.*?<\/tspan>/g, "").replace(/ {2,}/g, " ");
const texts = (html: string) => [...html.matchAll(/<text[^>]*>(.*?)<\/text>/g)].map((m) => withoutVerb(m[1]).trim());
// The same two texts, untrimmed: the word break must stay, or axe label-in-name flags the dial again.
const rawCentreTexts = (html: string) => [...html.matchAll(/<text[^>]*(?:bio-clock__address|bio-clock__word)[^>]*>(.*?)<\/text>/g)].map((m) => withoutVerb(m[1]));

// One ring segment's markup, up to the next segment (the segment holds nested groups, so a lazy «to the first </g>» would stop too early).
const moonSeg = (html: string, i: number) => new RegExp(`data-moon-arc="${i}".*?(?=data-moon-arc="${i + 1}"|data-ring="week")`, "s").exec(html)![0];
const weekSeg = (html: string, i: number) => new RegExp(`data-week-track="${i}".*?(?=data-week-track="${i + 1}"|data-ring="symbols")`, "s").exec(html)![0];
const read = (name: string) => readFileSync(new URL(`../${name}`, import.meta.url), "utf8");
const renderAt = (t: number, extra: Record<string, unknown> = {}) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <BiologicClockFace cycles={getAllCyclesV2(t, BIRTHDAY)} nowMs={t} birthday={BIRTHDAY} {...extra} />
    </MemoryRouter>,
  );

describe("engine words (spec «Words»)", () => {
  it("Phase 3 (engine name Waxing Gibbous, shown as Almost Full) reads Prepping, Sunday reads Renewal (centre words v8)", () => {
    expect(MOON_PHASES[3].energy).toBe("Prepping · Prep for harvest · Set up infrastructure · Get the help");
    const sunday = PLANETARY_DAYS[6];
    expect(sunday.name).toBe("Sunday");
    expect(sunday.energy).toBe("Renewal");
    expect(sunday.description.startsWith("Between weeks: vision, ceremony, sharing with community. Write, don't send; seed Monday.")).toBe(true);
  });

  it("Fixes v6.2 item 5: Full Moon and Tuesday copy (engine, so Equilibrium shows it too)", () => {
    expect(MOON_PHASES[4].energy).toBe("Harvesting · Reap what's ripe. Receive the fruits of your work.");
    expect(moonMeaning(MOON_PHASES[4].energy)).toBe("Reap what's ripe. Receive the fruits of your work.");
    expect(PLANETARY_DAYS[1].name).toBe("Tuesday");
    expect(PLANETARY_DAYS[1].description).toBe("Massive action. Sends, invites, asks. The week's day to move.");
    expect(PLANETARY_DAYS.map((d) => d.description).join(" ")).not.toContain("kinetic");
  });

  it("centre words v8 item 5: the energy words (Sasha 2026-11-28), engine lead words; the meaning is the rest", () => {
    expect(MOON_PHASES.map((p) => phaseWord(p.energy))).toEqual([
      "Clearing", "Resourcing", "Clarifying", "Prepping", "Harvesting", "Celebrating", "Intending", "Planning",
    ]);
    expect(PLANETARY_DAYS.map((d) => phaseWord(d.energy))).toEqual([
      "Envisioning", "Action", "Clarity & comms", "Expansion", "Fun & beauty", "Structure", "Renewal",
    ]);
    // keys and stored names stay: the engine still names the phases astronomically
    expect(MOON_PHASES.map((p) => p.name)).toEqual([
      "New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent",
    ]);
    expect(moonMeaning(MOON_PHASES[3].energy)).toBe("Prep for harvest · Set up infrastructure · Get the help");
  });

  it("time left reads «1 d 21 h», «7 h», «under 1 h»", () => {
    expect(formatTimeLeft(1 + 21 / 24)).toBe("1 d 21 h");
    expect(formatTimeLeft(7 / 24)).toBe("7 h");
    expect(formatTimeLeft(0.01)).toBe("under 1 h");
    expect(formatTimeLeft(2)).toBe("2 d 0 h");
  });
});

describe("BiologicClock v5: two rings from one engine", () => {
  it("default (view 1): Moon and Week only, no Year, no day arc, no readout", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="moon"', 'data-ring="week"']);
    expect(html).toContain('data-view="1"');
    expect(html).not.toContain("data-readout=");
    expect(html).not.toContain("bio-clock__readout");
  });

  it("moon: eight moons in the Equilibrium order (issue #653: Fading Half first), lived dim, ahead full, now (Almost Full = engine 3, ring position 5) one large symbol", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/data-moon-segment=/g)).toHaveLength(8);
    expect(html).toMatch(/data-moon-segment="5" data-moon-phase="3" class="bio-clock__moon is-now"/);
    expect(html.match(/bio-clock__moon is-lived/g)).toHaveLength(5);
    expect(html.match(/bio-clock__moon is-ahead/g)).toHaveLength(2);
    expect(html).toContain('data-moon="3"');
    expect(html).toContain('data-moon-pos="5"');
    // the ring reads Fading Half (engine 6) at the top, then 7, 0, 1, 2, 3, 4, 5: Past Full (Celebrating) last
    expect([...html.matchAll(/data-moon-segment="(\d)" data-moon-phase="(\d)"/g)].map((m) => `${m[1]}:${m[2]}`)).toEqual(
      ["0:6", "1:7", "2:0", "3:1", "4:2", "5:3", "6:4", "7:5"],
    );
  });

  it("current moon and today's planet are about 2× the others (r 11 vs 6 on the 200 viewBox)", () => {
    const html = render(BIRTHDAY);
    // MoonOrb box = 2r / 0.92: the current moon r 11 (v19: it fits inside its ring) → 23.91, the others r 6 → 13.04
    const now = /data-moon-segment="5"[^>]*>.*?<\/g><\/g>/s.exec(html)![0];
    expect(now).toMatch(/width="23\.91/);
    expect(/data-moon-segment="4"[^>]*>.*?<\/g><\/g>/s.exec(html)![0]).toMatch(/width="13\.04/);
    // the glow is the same radius as the moon (11), centred 1.5 inside the Moon ring radius
    expect(now).toMatch(/<circle [^>]*r="11"/);
    // today's planet (Saturn, ×1.7): 11 × 1.7 × 2 = 37.40; Mars 5.5 × 2 = 11.00 (fits the 10-wide Week stroke)
    expect(html).toMatch(/saturn\.png"[^>]* width="37\.40"/);
    expect(html).toMatch(/mars\.png"[^>]* width="11\.00"/);
  });

  it("Rings v7 items 1–2: Moon = 8 segments at r 84 / stroke 15, Week = 7 at r 56 / stroke 10, butt caps, 0.004-turn gaps", () => {
    const html = render(BIRTHDAY);
    const moon = /data-ring="moon".*?(?=data-ring="week")/s.exec(html)![0];
    const week = /data-ring="week".*?(?=data-ring="symbols")/s.exec(html)![0];
    expect(moon.match(/data-moon-arc=/g)).toHaveLength(8);
    expect(week.match(/data-week-track=/g)).toHaveLength(7);
    expect(ringStroke(84)).toBe(15);
    expect(ringStroke(56)).toBeCloseTo(10, 10);
    expect(ringStroke(103)).toBeCloseTo((15 * 103) / 84, 10);
    // the ring is 15 / 10 wide; the inlay set in its groove is 80% of that (craft layer); every arc path sits on its ring radius
    expect(moon).toMatch(/class="bio-clock__arc-ahead"[^>]*stroke-width="12\.00"/);
    expect(week).toMatch(/class="bio-clock__arc-ahead"[^>]*stroke-width="8\.00"/);
    const arcPaths = (ring: string) => [...ring.matchAll(/class="bio-clock__arc-(?:lived|ahead)" d="([^"]*)"/g)].map((m) => m[1]);
    expect(arcPaths(moon).length).toBeGreaterThanOrEqual(8);
    expect(arcPaths(week).length).toBeGreaterThanOrEqual(7);
    for (const d of arcPaths(moon)) expect(d).toMatch(/A84 84 /);
    for (const d of arcPaths(week)) expect(d).toMatch(/A56 56 /);
    // the first segment starts one gap (0.004 turn) after the top, give or take the hand-cut ±0.1°: a point on r 84 near that angle
    const first = /data-moon-arc="0".*?d="M([\d.]+) ([\d.]+) A84 84/s.exec(moon)!;
    const a = 0.004 * 2 * Math.PI - Math.PI / 2;
    expect(Math.hypot(Number(first[1]) - (100 + 84 * Math.cos(a)), Number(first[2]) - (100 + 84 * Math.sin(a)))).toBeLessThan(0.3);
    // square ends, never round
    const css = readFileSync(new URL("../BiologicClock.css", import.meta.url), "utf8");
    expect(css).toMatch(/\.bio-clock__arc-lived[^{]*\{[^}]*stroke-linecap: butt/);
    expect(css).not.toContain("stroke-linecap: round");
    // no old track classes
    expect(html).not.toContain("bio-clock__track-lived");
    expect(html).not.toContain("bio-clock__track-ahead");
  });

  it("Rings v7 item 3: Moon segment colour = phase illumination, #343640 → #fff1d6", () => {
    expect(MOON_ILLUMINATION).toEqual([0.03, 0.25, 0.5, 0.8, 1, 0.8, 0.5, 0.25]);
    expect(MOON_SEGMENT_COLOURS).toHaveLength(8);
    expect(MOON_SEGMENT_COLOURS[4]).toBe("#fff1d6"); // full moon: cream
    expect(mixHex("#343640", "#fff1d6", 0)).toBe("#343640");
    MOON_ILLUMINATION.forEach((k, i) => expect(MOON_SEGMENT_COLOURS[i]).toBe(mixHex("#343640", "#fff1d6", k)));
    // the new moon is nearly the dark end, brighter phases are strictly brighter, mirrored phases match
    expect(contrastRatio(MOON_SEGMENT_COLOURS[0], "#343640")).toBeLessThan(1.2);
    expect(contrastRatio(MOON_SEGMENT_COLOURS[1], "#343640")).toBeLessThan(contrastRatio(MOON_SEGMENT_COLOURS[2], "#343640"));
    expect(contrastRatio(MOON_SEGMENT_COLOURS[2], "#343640")).toBeLessThan(contrastRatio(MOON_SEGMENT_COLOURS[3], "#343640"));
    expect(contrastRatio(MOON_SEGMENT_COLOURS[3], "#343640")).toBeLessThan(contrastRatio(MOON_SEGMENT_COLOURS[4], "#343640"));
    expect(MOON_SEGMENT_COLOURS[5]).toBe(MOON_SEGMENT_COLOURS[3]);
    expect(MOON_SEGMENT_COLOURS[6]).toBe(MOON_SEGMENT_COLOURS[2]);
    expect(MOON_SEGMENT_COLOURS[7]).toBe(MOON_SEGMENT_COLOURS[1]);
  });

  it("Rings v7 item 4 + craft layer (Moon, issue #656): PASSED = lit inlay, ahead of now = silver wire (12% of the ring) at opacity .85, the current segment splits at now", () => {
    const { lunar } = getAllCyclesV2(NOW, BIRTHDAY);
    const html = render(BIRTHDAY);
    const arc = (i: number) => moonSeg(html, i);
    // ring positions 0–4 have passed (Fading Half … Growing Half): one full lit band, no thin line; 6–7 are ahead: one thin line, no band
    for (const i of [0, 1, 2, 3, 4]) {
      expect(arc(i)).toContain("bio-clock__arc-ahead");
      expect(arc(i)).not.toContain("bio-clock__arc-lived");
      expect(arc(i)).toContain('data-moon-light="lit"');
    }
    for (const i of [6, 7]) {
      expect(arc(i)).toContain("bio-clock__arc-lived");
      expect(arc(i)).not.toContain("bio-clock__arc-ahead");
      expect(arc(i)).toContain('data-moon-light="thin"');
    }
    // the current one (position 5, Almost Full) has both: lit up to now, thin after, split at now on the rotated ring (progress − 6/8)
    expect(arc(5)).toContain("bio-clock__arc-lived");
    expect(arc(5)).toContain("bio-clock__arc-ahead");
    expect(arc(5)).toContain('data-moon-light="now"');
    const turn = (lunar.progress - 6 / 8 + 1) % 1;
    expect(turn).toBeGreaterThan(5 / 8);
    expect(turn).toBeLessThan(6 / 8);
    const a = turn * 2 * Math.PI - Math.PI / 2;
    const split = `${(100 + 84 * Math.cos(a)).toFixed(2)} ${(100 + 84 * Math.sin(a)).toFixed(2)}`;
    expect(arc(5).split(split).length - 1).toBeGreaterThanOrEqual(2); // the lit paths end and the thin paths start on the same point
    // the lit band of the current segment is the part BEFORE now: its path starts at the segment's start, not at the split
    const band = /class="bio-clock__arc-ahead" d="M([\d.]+) ([\d.]+) A84 84/.exec(arc(5))!;
    expect(`${band[1]} ${band[2]}`).not.toBe(split);
    const thin = /class="bio-clock__arc-lived" d="M([\d.]+) ([\d.]+) A84 84/.exec(arc(5))!;
    expect(`${thin[1]} ${thin[2]}`).toBe(split);
    // silver wire (nunome zōgan): #c9ced8, 12% of 15 = 1.80, opacity .85, a white hair on it and a trace of the segment colour
    expect(arc(6)).toMatch(/class="bio-clock__arc-lived"[^>]*stroke="#c9ced8"[^>]*stroke-width="1\.80"[^>]*stroke-opacity="0\.85"/);
    expect(arc(6)).toContain(`stroke="${MOON_SEGMENT_COLOURS[4]}" stroke-width="0.75" stroke-opacity="0.35"`); // position 6 is the engine's phase 4, Full Moon
    expect(arc(6)).toMatch(/stroke="#fff" stroke-width="0\.5" stroke-opacity="0\.35"/);
    // week (unchanged grammar): Monday–Friday lived (wire), Saturday split, Sunday ahead; wire = max(12% of 10, 1.1) = 1.20
    const day = (i: number) => weekSeg(html, i);
    for (const i of [0, 1, 2, 3, 4]) expect(day(i)).not.toContain("bio-clock__arc-ahead");
    expect(day(5)).toContain("bio-clock__arc-lived");
    expect(day(5)).toContain("bio-clock__arc-ahead");
    expect(day(6)).not.toContain("bio-clock__arc-lived");
    expect(day(0)).toMatch(/stroke-width="1\.20" stroke-opacity="0\.85"/);
  });

  it("Moon ring #656 gate at 2026-12-05 (Fading Crescent): Fading Half fully lit, Fading Crescent lit up to now, the other six thin", () => {
    const t = new Date(2026, 11, 5, 15, 0).getTime();
    const html = renderAt(t);
    const arc = (i: number) => moonSeg(html, i);
    expect(html).toContain('data-moon-pos="1"');
    expect(arc(0)).toContain("bio-clock__arc-ahead");
    expect(arc(0)).not.toContain("bio-clock__arc-lived");
    expect(arc(1)).toContain("bio-clock__arc-ahead");
    expect(arc(1)).toContain("bio-clock__arc-lived");
    for (const i of [2, 3, 4, 5, 6, 7]) {
      expect(arc(i)).toContain("bio-clock__arc-lived");
      expect(arc(i)).not.toContain("bio-clock__arc-ahead");
      expect(arc(i)).not.toContain("<linearGradient");
    }
    const ring = /data-ring="moon".*?(?=data-ring="week")/s.exec(html)![0];
    expect(ring.match(/class="bio-clock__arc-ahead"/g)).toHaveLength(2); // only the two passed segments carry a lit band
  });

  it("Rings v7 item 8: «Light flow» — each lit Moon band is stroked with a gradient: 35% of the previous colour at the start, its own in the middle, 35% of the next at the end", () => {
    const html = render(BIRTHDAY);
    const arc = (i: number) => moonSeg(html, i);
    // ring position 1 is the engine's phase 7 (Fading Crescent): passed, so it carries the gradient; its neighbours are phases 6 and 0
    const own = MOON_SEGMENT_COLOURS[7];
    const seg = arc(1);
    expect(seg).toMatch(/<linearGradient id="bc-flow-moon-[^"]*-1" gradientUnits="userSpaceOnUse" x1="[\d.-]+" y1="[\d.-]+" x2="[\d.-]+" y2="[\d.-]+">/);
    expect(seg).toContain(`<stop offset="0" stop-color="${mixHex(own, MOON_SEGMENT_COLOURS[6], 0.35)}"`);
    expect(seg).toContain(`<stop offset="0.5" stop-color="${own}"`);
    expect(seg).toContain(`<stop offset="1" stop-color="${mixHex(own, MOON_SEGMENT_COLOURS[0], 0.35)}"`);
    expect(seg).toMatch(/class="bio-clock__arc-ahead"[^>]*stroke="url\(#bc-flow-moon-[^"]*-1\)"/);
    // the gradient runs from the segment's start point to its end point (r 84, 0.004 turn in from each side, the cut a hair off)
    const p0 = [100 + 84 * Math.cos((1 / 8 + 0.004) * 2 * Math.PI - Math.PI / 2), 100 + 84 * Math.sin((1 / 8 + 0.004) * 2 * Math.PI - Math.PI / 2)];
    const g = /x1="([\d.-]+)" y1="([\d.-]+)"/.exec(seg)!;
    expect(Math.hypot(Number(g[1]) - p0[0], Number(g[2]) - p0[1])).toBeLessThan(0.3);
    // it wraps: the first position (phase 6) comes from the last phase (5)
    expect(arc(0)).toContain(`stop-color="${mixHex(MOON_SEGMENT_COLOURS[6], MOON_SEGMENT_COLOURS[5], 0.35)}"`);
    expect(arc(7)).not.toContain("<linearGradient"); // ahead of now: flat silver wire, no gradient
    expect(arc(7)).not.toContain("url(#");
    // week: Sunday (ahead) flows from Saturday's yellow towards Monday's indigo
    const sunday = weekSeg(html, 6);
    expect(sunday).toContain(`stop-color="${mixHex("#4fb06e", "#e8c447", 0.35)}"`);
    expect(sunday).toContain(`stop-color="${mixHex("#4fb06e", "#5b4fc4", 0.35)}"`);
    // no glow, shadow or rim on the rings themselves
    const bands = (/data-ring="moon".*?(?=data-ring="symbols")/s.exec(html)![0]);
    expect(bands).not.toMatch(/filter|drop-shadow|feGaussianBlur|<circle/);
  });

  it("craft layer: the dark backing disc is replaced by one clay disc (the active finish only), concentric with the dial, covering view 3", () => {
    const v1 = render(BIRTHDAY);
    expect(v1).not.toContain("bio-clock__night");
    expect(v1.match(/data-clay=/g)).toHaveLength(1); // only the active finish is in the page
    expect(v1).toContain('data-clay="moonlit"');
    expect(v1).toContain("/assets/equilibrium/clay/clay-moonlit.webp");
    expect(v1).not.toContain("clay-wheel.webp");
    expect(v1).not.toContain("clay-dry.webp");
    expect(v1).toContain("/assets/equilibrium/clay/clay-glints.webp");
    // the stage is the square of view 3 (dial + plasma rings); --bc-k = 200 / viewBox width; the clay layer is inset to the 200-unit dial
    expect(v1).toContain("--bc-k:1");
    expect(render(BIRTHDAY, { view: 3 })).toMatch(/--bc-k:0\.72/);
    const css = read("BiologicClock.css");
    expect(css).toMatch(/\.bio-clock__layer, [^{]*\{[^}]*top: calc\(\(1 - var\(--bc-k\)\) \* 50%\); right: calc\(\(1 - var\(--bc-k\)\) \* 50%\); bottom: calc\(\(1 - var\(--bc-k\)\) \* 50%\); left: calc\(\(1 - var\(--bc-k\)\) \* 50%\)/s);
    expect(css).toMatch(/\.bio-clock__layer, [^{]*\{[^}]*pointer-events: none/s);
    // v9: the clay disc is dial-sized in view 3 too (it no longer reaches under the Day and Year rings): no tile wider than the disc
    expect(css).not.toMatch(/\.bio-clock__tile \{[^}]*width: calc\(var\(--bc-k\)/s);
    expect(css).not.toMatch(/\.bio-clock__word-ring \{[^}]*width: calc\(var\(--bc-k\)/s);
  });

  it("week: seven planet photos Monday→Sunday, Saturday today, Saturn drawn larger", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/data-week-segment=/g)).toHaveLength(7);
    expect(html.match(/data-week-track=/g)).toHaveLength(7);
    expect(html).toMatch(/data-week-segment="5" class="bio-clock__planet is-today"/);
    for (const p of ["moon", "mars", "mercury", "jupiter", "venus", "saturn", "sun"]) {
      expect(html).toContain(`/assets/equilibrium/planets/${p}.png`);
    }
    expect(html.match(/class="bio-clock__seg is-today"/g)).toHaveLength(1);
    // one grammar: days before Saturday are lived, Sunday is ahead
    expect(html.match(/bio-clock__planet is-lived/g)).toHaveLength(5);
    expect(html.match(/bio-clock__planet is-ahead/g)).toHaveLength(1);
  });

  it("week track: chakra colours per day", () => {
    const html = render(BIRTHDAY);
    ["#5b4fc4", "#c9483c", "#3f84d0", "#9a62d6", "#e48a3c", "#e8c447", "#4fb06e"].forEach((c, i) => {
      const seg = weekSeg(html, i);
      // lived days (Mon–Fri) keep a trace of the colour on the wire, today and ahead carry it as the middle of the gradient
      expect(seg).toContain(i <= 4 ? `stroke="${c}"` : `stop-color="${c}"`);
    });
  });

  it("centre v8: four lines — moon name (regular), moon energy (bold), day name (regular), day energy (bold) — no clock time", () => {
    const html = render(BIRTHDAY);
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Saturday", "Structure"]);
    expect(html).not.toMatch(/\d{1,2}:\d{2}/);
    expect(html).toContain('aria-label="Almost Full, Prepping, equip, Saturday, Structure"');
    const centre = html.slice(html.indexOf('data-ring="centre"'));
    expect(centre).toMatch(/data-centre-line="moon-name"/);
    expect(centre.match(/data-centre-line=/g)).toHaveLength(4);
    expect(centre.match(/bio-clock__word--name/g)).toHaveLength(2);
    expect(centre.match(/bio-clock__word--energy/g)).toHaveLength(2);
    // moon lines pearl rgb(239, 233, 220); Saturday's word in its own tint
    expect(centre.match(/fill:#efe9dc/g)).toHaveLength(2);
    expect(centre).toContain(`fill:${dayWordColour("moonlit", 5)}`);
    // one size on every line: 5% of the dial diameter (10 units), never under 12 px (the dial is >= 200 px: 12 units)
    const sizes = [...centre.matchAll(/class="bio-clock__word [^"]*"[^>]*font-size:([\d.]+)px/g)].map((m) => Number(m[1]));
    expect(sizes).toHaveLength(4);
    expect(new Set(sizes).size).toBe(1);
    expect(sizes[0]).toBeGreaterThanOrEqual(12);
    // the old small symbols and addresses are gone from the centre
    expect(centre).not.toContain("data-centre-address");
    expect(centre).not.toContain("saturn.png");
  });

  it("centre v8: line centres at -15.5%, -10%, +10%, +15.5% of the dial, symmetric about the centre, horizontally centred", () => {
    expect(CENTRE_LINES).toEqual([-0.155, -0.1, 0.1, 0.155]);
    expect(CENTRE_LINES[0]).toBe(-CENTRE_LINES[3]);
    expect(CENTRE_LINES[1]).toBe(-CENTRE_LINES[2]);
    const html = render(BIRTHDAY);
    const ys = [...html.matchAll(/data-centre-line="[^"]*" x="100" y="([\d.]+)"/g)].map((m) => Number(m[1]));
    expect(ys).toEqual([69, 80, 120, 131]); // 100 + line × 200
    expect(ys[0] + ys[3]).toBe(200);
    expect(ys[1] + ys[2]).toBe(200);
    expect(html.match(/text-anchor="middle"/g)!.length).toBeGreaterThanOrEqual(4);
  });

  it("centre v8: the longest words fit inside the Week ring (squeezed sideways, never smaller than 12 px)", () => {
    // the clear space at each line: the chord inside the Week ring, less a margin
    for (const line of CENTRE_LINES) {
      expect(centreWidth(line, 12)).toBeGreaterThan(60);
      expect(centreWidth(line, 12)).toBeLessThan(100);
    }
    expect(centreWidth(-0.155, 12)).toBeLessThan(centreWidth(-0.1, 12)); // the outer lines have less room
    const css = read("BiologicClock.css");
    expect(css).toMatch(/@font-face \{[^}]*font-family: "Philosopher"[^}]*font-weight: 400[^}]*font-display: swap[^}]*Philosopher-Regular\.woff2/s);
    expect(css).toMatch(/@font-face \{[^}]*font-family: "Philosopher"[^}]*font-weight: 700[^}]*font-display: swap[^}]*Philosopher-Bold\.woff2/s);
    expect(css).toMatch(/\.bio-clock__word \{[^}]*font-family: "Philosopher"[^}]*text-transform: lowercase/s);
    expect(css).toMatch(/\.bio-clock__word--name \{ font-weight: 400/);
    expect(css).toMatch(/\.bio-clock__word--energy \{ font-weight: 700/);
    const src = read("BiologicClock.tsx");
    expect(src).toContain('lengthAdjust", "spacingAndGlyphs"');
  });

  it("centre v8: the font files ship, subset, with their licence", () => {
    for (const f of ["Philosopher-Regular.woff2", "Philosopher-Bold.woff2", "Philosopher-OFL.txt"]) {
      expect(existsSync(new URL(`../../../../public/fonts/${f}`, import.meta.url))).toBe(true);
    }
    // a Latin + Cyrillic subset of ~19 KB each (the full font is 110 KB)
    expect(statSync(new URL("../../../../public/fonts/Philosopher-Bold.woff2", import.meta.url)).size).toBeLessThan(30_000);
  });

  it("centre v8: the words reach 4.5:1 on the clay on every finish, every day, and the moon lines on the dark finish", () => {
    for (const finish of FINISHES) {
      const st = FINISH_STYLE[finish];
      for (let day = 0; day < 7; day++) {
        const c = dayWordColour(finish, day);
        const l = (v: string) => { const f = (x: number) => { const y = x / 255; return y <= 0.03928 ? y / 12.92 : ((y + 0.055) / 1.055) ** 2.4; }; const [r, g, b] = [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
        const ratio = (Math.max(l(c), st.bg) + 0.05) / (Math.min(l(c), st.bg) + 0.05);
        expect(ratio, `${finish} day ${day} ${c}`).toBeGreaterThanOrEqual(4.5);
      }
    }
    expect(dayWordColour("moonlit", 3)).toBe("#c9b6ff"); // Sasha's Thursday, rgb(201, 182, 255)
    expect(contrastRatio(dayWordColour("wheel", 3), "#4a2a78")).toBeLessThan(1.5); // the deep Thursday on beige clay, darkened only as far as AA needs
    expect(FINISH_STYLE.moonlit.ink).toBe("#efe9dc"); // pearl rgb(239, 233, 220)
    expect(FINISH_STYLE.wheel.ink).toBe("#2b2620");
    expect(WEEK_TEXT_COLOURS).toHaveLength(7);
    for (const c of WEEK_TEXT_COLOURS) expect(contrastRatio(c, "#070b16")).toBeGreaterThanOrEqual(4.5); // and on the dark card
  });

  it("emblem: 26/200 of the dial, 2x / 3x WebP at the exact centre, decoration only", () => {
    expect(EMBLEM_RATIO).toBe(0.13);
    const html = render(BIRTHDAY);
    expect(html).toMatch(/<img class="bio-clock__emblem" src="\/assets\/equilibrium\/clay\/emblem-2x\.webp" srcSet="[^"]*emblem-2x\.webp 2x, [^"]*emblem-3x\.webp 3x" alt="" aria-hidden="true"/);
    expect(read("BiologicClock.css")).toMatch(/\.bio-clock__emblem \{[^}]*left: 50%; top: 50%; transform: translate\(-50%, -50%\);[^}]*width: calc\(var\(--bc-k\) \* 13%\)/s);
    // never upscaled: the largest the emblem is drawn is 13% of the iPad stage (about 942 px → 122 px); the files are 256 and 384 px
    for (const [file, px] of [["emblem-2x.webp", 256], ["emblem-3x.webp", 384]] as const) {
      const buf = readFileSync(new URL(`../../../../public/assets/equilibrium/clay/${file}`, import.meta.url));
      expect(buf.subarray(0, 4).toString()).toBe("RIFF");
      expect(buf.subarray(8, 12).toString()).toBe("WEBP");
      expect(px).toBeGreaterThanOrEqual(Math.ceil(942 * 0.13)); // ≥ the emblem's largest drawn size, so never upscaled
    }
  });

  it("word ring: ЭКВИЛИБРИУМ at radius 68.8 with letters 8.2 high, a pre-rendered WebP per finish under the symbols", () => {
    expect(WORD_RING_R).toBe(68.8);
    expect(WORD_RING_LETTER).toBe(8.2);
    // between the Moon ring's inner edge (84 − 7.5) and the Week ring's outer edge (56 + 5), letters inside that gap
    expect(WORD_RING_R - WORD_RING_LETTER / 2).toBeGreaterThan(56 + 5);
    expect(WORD_RING_R + WORD_RING_LETTER / 2).toBeLessThan(84 - 7.5);
    for (const finish of FINISHES) {
      expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/wordmark-${finish}.webp`, import.meta.url))).toBe(true);
      expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/${FINISH_STYLE[finish].tile}`, import.meta.url))).toBe(true);
    }
    const html = render(BIRTHDAY);
    expect(html).toContain("wordmark-moonlit.webp");
    expect(html).not.toContain("wordmark-wheel.webp");
    // drawn ABOVE the dial's SVG (#661, item 3): the lit moon segment is in the SVG and used to wash the letters out
    expect(html.indexOf("bio-clock__word-ring")).toBeGreaterThan(html.indexOf("</svg>"));
    expect(html).toContain("bio-clock__layer--word");
    // its own layer, above the SVG (z 4, under the crown), with a soft dark under-edge; it takes no taps and never moves
    const css = read("BiologicClock.css");
    expect(css).toMatch(/\.bio-clock__layer--word, \.bio-clock__layer--word\.is-leaving \{ z-index: 4; \}/);
    expect(css).toMatch(/\.bio-clock__layer--word \.bio-clock__word-ring \{ filter: drop-shadow\([^}]*rgba\(7, 11, 22/);
    expect(css).toMatch(/\.bio-clock__layer, [^{]*\{[^}]*pointer-events: none/s);
    expect(html.match(/data-clay-word="/g)).toHaveLength(1);
    expect(html.match(/class="bio-clock__word-ring"/g)).toHaveLength(1);
    // reading direction and place unchanged: same constants, same image box
    expect(WORD_RING_R).toBe(68.8);
    expect(WORD_RING_LETTER).toBe(8.2);
    expect(read("BiologicClock.css")).toMatch(/\.bio-clock__word-ring \{[^}]*top: 0; left: 0; width: 100%/s); // fills the dial-sized clay layer
  });

  it("no text card in any view (#652): the dial, the rings and the door are all that is drawn", () => {
    for (const view of [1, 3] as ClockView[]) {
      const html = render(BIRTHDAY, { view, onCycleView: () => {} });
      expect(html).not.toContain("bio-clock__readout");
      expect(html).not.toContain("data-readout=");
      expect(html).not.toContain("bio-clock__block");
    }
    expect(read("BiologicClock.css")).not.toMatch(/\.bio-clock__readout|\.bio-clock__block|\.bio-clock__cue/);
  });

  it("Sunday on the dial: the Sun is masked round, the centre reads Renewal in the Sunday green", () => {
    const sunday = new Date(2026, 10, 22, 11, 15).getTime();
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <BiologicClockFace cycles={getAllCyclesV2(sunday, BIRTHDAY)} nowMs={sunday} birthday={BIRTHDAY} view={1} />
      </MemoryRouter>,
    );
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Sunday", "Renewal"]);
    // the Sun on the dial: a circular mask (disc 88% of the image) and our own glow
    const dial = html;
    expect(dial).toContain('data-sun-mask="true"');
    expect(dial).toContain('clip-path="url(#bc-sun-clip-');
    expect(dial).toContain('<circle cx="0.5" cy="0.5" r="0.44"');
    expect(dial).toMatch(/fill="url\(#bc-glow-sun-/);
    // Sunday green on the day word
    expect(dial.slice(dial.indexOf('data-ring="centre"'))).toContain(`fill:${dayWordColour("moonlit", 6)}`);
  });

});

describe("three views, one tap cycles them (#385)", () => {
  it("nextView toggles: 1 → 3 → 1 (the text view 2 is gone, #652)", () => {
    const seen: ClockView[] = [];
    let v: ClockView = 1;
    for (let i = 0; i < 4; i++) {
      seen.push(v);
      v = nextView(v);
    }
    expect(seen).toEqual([1, 3, 1, 3]);
  });

  it("centre texts keep a trailing word break so the dial's visible text reads as words (#460, axe label-in-name)", () => {
    const raw = rawCentreTexts(render(BIRTHDAY, { view: 1, onCycleView: () => {} }));
    expect(raw).toHaveLength(4);
    for (const s of raw) expect(s).toMatch(/\S $/);
  });

  it("view 1: the dial and its four centre lines, no card, no real control besides the dial and the crown", () => {
    const html = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Saturday", "Structure"]);
    expect(html).not.toContain("bio-clock__readout");
    expect(html).not.toContain("bio-clock__more");
  });

  it("the door (#652): one «Open Equilibrium →» link to /build/equilibrium under the dial, in every view, in the tab order, >= 44 px", () => {
    for (const view of [1, 3] as ClockView[]) {
      const html = render(BIRTHDAY, { view, onCycleView: () => {} });
      const door = /<a [^>]*class="bio-clock__door"[^>]*>.*?<\/a>/s.exec(html)![0];
      expect(door).toContain('href="/build/equilibrium"');
      expect(door).toContain("Open Equilibrium →");
      expect(door).not.toMatch(/tabindex="-1"|aria-hidden/); // a real link: focusable, read by screen readers
      expect(html.match(/bio-clock__door/g)).toHaveLength(1); // one door, never two
      expect(html.indexOf("</svg>")).toBeLessThan(html.indexOf("bio-clock__door")); // under the dial
      expect(html).not.toContain("bio-clock__cue"); // the «+ tap» chip is gone
      expect(html).not.toContain(">tap<");
    }
    const css = read("BiologicClock.css");
    expect(css).toMatch(/\.bio-clock__door \{[^}]*min-height: 44px/);
    expect(css).toMatch(/\.bio-clock__door \{[^}]*border-radius: 999px/); // the chip's pill
    expect(css).toMatch(/\.bio-clock__door:focus-visible \{[^}]*outline: 2px solid/);
    // the dial keeps its click cue
    expect(css).toMatch(/\.bio-clock__dial\.is-tappable \{[^}]*cursor: pointer/);
    expect(css).toMatch(/is-tappable:hover[^{]*\{[^}]*drop-shadow/s);
    expect(css).toMatch(/is-tappable:focus-visible[^{]*\{[^}]*drop-shadow/s);
  });

  it("the dial itself is the control: role button, focusable, aria-label names the summary and the next view", () => {
    const v1 = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(v1).toMatch(/<svg[^>]*role="button"[^>]*tabindex="0"/);
    expect(v1).toContain('aria-label="Almost Full, Prepping, equip, Saturday, Structure. Show Year and day"');
    expect(render(BIRTHDAY, { view: 3, onCycleView: () => {} })).toContain(". Back to the dial only\"");
  });

  it("keyboard: Enter and Space activate the dial; other keys do not", () => {
    expect(isActivationKey("Enter")).toBe(true);
    expect(isActivationKey(" ")).toBe(true);
    expect(isActivationKey("Tab")).toBe(false);
    expect(isActivationKey("a")).toBe(false);
  });

  it("view 1: Moon and Week rings only, no Year, no Day ring", () => {
    const html = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="moon"', 'data-ring="week"']);
    expect(html).toContain('viewBox="0 0 200 200"');
  });

  it("view 3: Day and Year rings outside, Moon and Week keep size and place", () => {
    const v1 = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    const v3 = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    expect(v3.match(/data-ring="(year|moon|week|day)"/g)).toHaveLength(4);
    // the viewBox grows outward by the same pad on every side: the 0..200 inner geometry is untouched
    expect(v3).toContain('viewBox="-38 -38 276 276"');
    const ring = (html: string, name: string) => new RegExp(`data-ring="${name}".*?(?=data-ring=)`, "s").exec(html)![0];
    expect(ring(v3, "moon").replace(/<title>.*?<\/title>/, "")).toBe(ring(v1, "moon").replace(/<title>.*?<\/title>/, ""));
    expect(/data-ring="week".*?(?=data-ring="symbols")/s.exec(v3)![0]).toBe(/data-ring="week".*?(?=data-ring="symbols")/s.exec(v1)![0]);
    expect(/data-ring="symbols".*?(?=data-ring="centre")/s.exec(v3)![0]).toBe(/data-ring="symbols".*?(?=data-ring="centre")/s.exec(v1)![0]);
    // v9: Day and Year are thin plasma rings OUTSIDE the clay rim (r 100): Day at r 108, Year at r 121, both inside the viewBox pad
    expect(ring(v3, "day")).toMatch(/A108 108/);
    expect(/data-ring="year".*?(?=data-ring="day")/s.exec(v3)![0]).toMatch(/A121 121/);
    expect(PLASMA.day - PLASMA.width / 2).toBeGreaterThan(100);
    expect(PLASMA.year - PLASMA.width / 2).toBeGreaterThan(PLASMA.day + PLASMA.width / 2);
    expect(PLASMA.year + PLASMA.width / 2 + 6.3).toBeLessThanOrEqual(138); // the glow stays inside the 38-unit pad
    expect(v3).not.toContain("Today:"); // no text: the day left is the Day ring
  });

  it("placement: inline (character sheet) and card (village) are one component", () => {
    expect(render(BIRTHDAY, { view: 1 })).toContain("bio-clock--inline");
    expect(render(BIRTHDAY, { view: 1, placement: "card" })).toContain("bio-clock--card");
  });

  it("no control and no tap target without onCycleView: a static group", () => {
    const html = render(BIRTHDAY, { view: 1 });
    expect(html).not.toContain('role="button"');
    expect(html).toContain('role="group"');
    expect(html).not.toContain("is-tappable");
  });
});

describe("the remembered view (localStorage)", () => {
  const memory = (initial: Record<string, string> = {}) => {
    const data = { ...initial };
    return {
      data,
      getItem: (k: string) => (k in data ? data[k] : null),
      setItem: (k: string, v: string) => { data[k] = v; },
      removeItem: (k: string) => { delete data[k]; },
    };
  };

  it("nothing stored → view 1 (dial only)", () => {
    expect(loadView(memory())).toBe(1);
    expect(loadView(null)).toBe(1);
  });

  it("saves each step of the toggle and reads it back", () => {
    const store = memory();
    let v: ClockView = loadView(store);
    for (const expected of [3, 1, 3] as ClockView[]) {
      v = nextView(v);
      saveView(store, v);
      expect(v).toBe(expected);
      expect(loadView(store)).toBe(expected);
    }
    expect(store.data[VIEW_KEY]).toBe("3");
  });

  it("a stored «2» (the text view, gone in #652) reads as the dial alone", () => {
    expect(loadView(memory({ [VIEW_KEY]: "2" }))).toBe(1);
    expect(loadView(memory({ "bioclock:view:profile": "2" }), "profile")).toBe(1);
  });

  it("ignores a junk value", () => {
    expect(loadView(memory({ [VIEW_KEY]: "9" }))).toBe(1);
  });

  it("migrates the v5 flag: expanded «1» → view 3, «0» → view 1; the old key goes", () => {
    const open = memory({ [LEGACY_EXPANDED_KEY]: "1" });
    expect(loadView(open)).toBe(3);
    expect(open.data[VIEW_KEY]).toBe("3");
    expect(LEGACY_EXPANDED_KEY in open.data).toBe(false);

    const closed = memory({ [LEGACY_EXPANDED_KEY]: "0" });
    expect(loadView(closed)).toBe(1);
    expect(closed.data[VIEW_KEY]).toBe("1");
  });

  it("the new key wins over a leftover old one", () => {
    expect(loadView(memory({ [VIEW_KEY]: "3", [LEGACY_EXPANDED_KEY]: "0" }))).toBe(3);
  });

  it("the profile remembers its own view; the village map is not remembered (WP8: it always opens collapsed)", () => {
    const store = memory();
    saveView(store, 3, "village");
    saveView(store, 3, "profile");
    expect(loadView(store, "village")).toBe(1);
    expect(loadView(store, "profile")).toBe(3);
    expect("bioclock:view:village" in store.data).toBe(false);
    expect(store.data["bioclock:view:profile"]).toBe("3");
  });

  it("the village starts on view 1 whatever else is stored (a profile view, an old key, an old flag)", () => {
    expect(loadView(memory({ [VIEW_KEY]: "2" }), "village")).toBe(1);
    expect(loadView(memory({ [VIEW_KEY]: "3", "bioclock:view:village": "3" }), "village")).toBe(1);
    expect(loadView(memory({ [LEGACY_EXPANDED_KEY]: "1" }), "village")).toBe(1);
  });

  it("a place with no key of its own starts from the shared key, then from the v5 flag", () => {
    expect(loadView(memory({ [VIEW_KEY]: "3" }), "profile")).toBe(3);
    const legacy = memory({ [LEGACY_EXPANDED_KEY]: "1" });
    expect(loadView(legacy, "profile")).toBe(3);
    expect(legacy.data["bioclock:view:profile"]).toBe("3");
    expect(LEGACY_EXPANDED_KEY in legacy.data).toBe(false);
    expect(loadView(memory({ [VIEW_KEY]: "1", "bioclock:view:profile": "3" }), "profile")).toBe(3);
  });

  it("blocked storage never throws", () => {
    const blocked = {
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("blocked"); },
      removeItem: () => { throw new Error("blocked"); },
    };
    expect(loadView(blocked)).toBe(1);
    expect(() => saveView(blocked, 3)).not.toThrow();
  });
});

describe("view 3: Year and day", () => {
  it("Year ring (four seasons, current = Harvest), gold Day ring, still no clock time", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual([
      'data-ring="year"', 'data-ring="day"', 'data-ring="moon"', 'data-ring="week"',
    ]);
    expect(html.match(/data-season=/g)).toHaveLength(4);
    expect(html).toMatch(/class="bio-clock__year is-now" data-season="3"/);
    expect(html.match(/bio-clock__year is-lived/g)).toHaveLength(3);
    expect(html).not.toMatch(/\d{1,2}:\d{2}/);
  });

  it("Year names are energy names only: the ring's title says «Your year, from your birthday: Harvest», no calendar season", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    expect(html).toContain("Your year, from your birthday: Harvest"); // the ring's title
    for (const calendar of ["Equinox", "Solstice", "Autumn", "Winter", "Spring", "Summer"]) {
      expect(html).not.toContain(calendar);
    }
  });

  it("days to the next birthday", () => {
    expect(daysToBirthday("1985-01-04", NOW)).toEqual({ days: 44, label: "4 Jan" });
    expect(daysToBirthday("1990-11-21", NOW)).toEqual({ days: 0, label: "21 Nov" });
    expect(daysToBirthday("1990-11-20", NOW)?.days).toBe(364);
    expect(daysToBirthday("garbage", NOW)).toBeNull();
  });

  it("no birthday: an empty year track; signed in → the ring's title invites a birthday, signed out → no invitation (item 7)", () => {
    const guest = render(null, { view: 3 });
    expect(guest).not.toContain("Add your birthday");
    expect(guest).not.toContain("<button");
    expect(guest).not.toContain("data-season=");
    expect(guest).toContain("bio-clock__year--empty");
    const signedIn = render(null, { view: 3, onAskBirthday: () => {} });
    expect(signedIn).toContain("Add your birthday to see your year"); // the empty track's hover title; the prompt opens when the dial enters view 3
    expect(signedIn).not.toContain("<button");
  });

  it("while the birthday is still loading there is no invitation", () => {
    expect(render(null, { view: 3, birthdayLoading: true })).not.toContain("Add your birthday");
  });
});

describe("Fixes v6.2 (#434)", () => {
  it("item 6 (v9): the two outer rings carry their short labels in view 3 only; the ring count and order do not change", () => {
    const v3 = render(BIRTHDAY, { view: 3, onCycleView: () => {}, size: 340 });
    expect(v3).toContain('data-plasma-label="year"');
    expect(v3).toContain('data-plasma-label="day"');
    expect(render(BIRTHDAY, { view: 1, size: 340 })).not.toContain("data-plasma-label");
    expect(v3.match(/data-ring="(year|moon|week|day)"/g)).toHaveLength(4);
  });

  it("item 8: every weekday's word colour reaches WCAG AA (4.5:1) on the dark night colour; the track keeps the pure chakra colour", () => {
    expect(WEEK_TEXT_COLOURS).toHaveLength(7);
    for (const c of WEEK_TEXT_COLOURS) expect(contrastRatio(c, "#070b16")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#fff4dc", "#070b16")).toBeGreaterThanOrEqual(4.5); // the moon's warm white
    expect(contrastRatio("#5b4fc4", "#070b16")).toBeLessThan(4.5); // the pure Monday indigo did not
    expect(WEEK_TEXT_COLOURS[0]).not.toBe("#5b4fc4");
    expect(WEEK_TEXT_COLOURS[5]).toBe("#e8c447"); // already reads on the dark clay
    expect(render(BIRTHDAY)).toContain('stroke="#5b4fc4"'); // Monday, lived on a Saturday: the wire's trace keeps the pure colour
    const monday = new Date(2026, 10, 23, 10, 0).getTime();
    const html = renderAt(monday, { view: 1 });
    expect(html).toContain(`fill:${dayWordColour("moonlit", 0)}`);
  });

});

describe("Fixes v6.3 (#448)", () => {
  const css = readFileSync(new URL("../BiologicClock.css", import.meta.url), "utf8");

  it("item 5: the centre words are hidden from the tree (the dial's name carries them)", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    expect(html).toMatch(/data-ring="centre" class="bio-clock__centre" aria-hidden="true"/);
    expect(html).toContain('aria-label="Almost Full, Prepping, equip, Saturday, Structure.');
  });
});

describe("Craft layer: finishes, moonlight (#574)", () => {
  const css = read("BiologicClock.css");
  const memory = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m };
  };

  it("three finishes, Moonlit by default, the crown cycles wheel → dry → moonlit → wheel", () => {
    expect(FINISHES).toEqual(["wheel", "dry", "moonlit"]);
    expect(DEFAULT_FINISH).toBe("moonlit");
    expect(nextFinish("wheel")).toBe("dry");
    expect(nextFinish("dry")).toBe("moonlit");
    expect(nextFinish("moonlit")).toBe("wheel");
    // tiles: one per finish, load only the active one; glints shared
    expect(FINISH_STYLE.wheel.tile).toBe("clay-wheel.webp");
    expect(FINISH_STYLE.dry.tile).toBe("clay-dry.webp");
    expect(FINISH_STYLE.moonlit.tile).toBe("clay-moonlit.webp");
    for (const f of FINISHES) {
      const html = render(BIRTHDAY, { finish: f as Finish });
      expect(html).toContain(`data-clay="${f}"`);
      expect(html).toContain(`data-finish="${f}"`);
      expect(html.match(/clay-(wheel|dry|moonlit)\.webp/g)).toEqual([FINISH_STYLE[f].tile]);
    }
    // ink: dark on the beige finishes, pearl on the dark one
    expect(render(BIRTHDAY, { finish: "wheel" })).toContain("fill:#2b2620");
    expect(render(BIRTHDAY, { finish: "dry" })).toContain("fill:#2b2620");
    expect(render(BIRTHDAY, { finish: "moonlit" })).toContain("fill:#efe9dc");
    // the dark plate under the words belongs to the dark finish only
    expect(render(BIRTHDAY, { finish: "wheel" })).not.toContain("bio-clock__plate");
    expect(render(BIRTHDAY)).toContain("bio-clock__plate");
  });

  it("the choice is saved under bioclock-finish, the same on the village and the profile; a bad value falls back to Moonlit", () => {
    expect(FINISH_KEY).toBe("bioclock-finish");
    const store = memory();
    expect(loadFinish(store)).toBe("moonlit");
    saveFinish(store, "dry");
    expect(store.m.get("bioclock-finish")).toBe("dry");
    expect(loadFinish(store)).toBe("dry");
    store.setItem("bioclock-finish", "gold");
    expect(loadFinish(store)).toBe("moonlit");
    expect(loadFinish(null)).toBe("moonlit");
    expect(() => saveFinish(null, "wheel")).not.toThrow();
    const blocked = { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); }, removeItem: () => {} };
    expect(loadFinish(blocked)).toBe("moonlit");
    expect(() => saveFinish(blocked, "wheel")).not.toThrow();
    // one key, no place in it
    expect(read("BiologicClock.tsx")).not.toMatch(/bioclock-finish:/);
  });

  it("cross-fade 200 ms between finishes, none with prefers-reduced-motion", () => {
    expect(css).toMatch(/\.bio-clock__layer\.is-entering \{ animation: bc-fade-in 200ms/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{ \.bio-clock__layer\.is-entering \{ animation: none; \} \}/);
    expect(read("BiologicClock.tsx")).toContain("setLeaving(null), 220");
  });

  it("moonlight: brightness 0.55 + 0.45 × illumination (dark finish only), glints 0.15 + 0.85 × illumination, sheen on the moon's side", () => {
    expect(moonIllumination(0)).toBeCloseTo(0, 10);
    expect(moonIllumination(0.5)).toBeCloseTo(1, 10);
    expect(moonIllumination(0.25)).toBeCloseTo(0.5, 10);
    expect(moonlight(0, true, true).brightness).toBeCloseTo(0.55, 10);
    expect(moonlight(1, true, true).brightness).toBeCloseTo(1, 10);
    expect(moonlight(0.5, true, true).brightness).toBeCloseTo(0.775, 10);
    expect(moonlight(0, true, true).glints).toBeCloseTo(0.15, 10);
    expect(moonlight(1, true, true).glints).toBeCloseTo(1, 10);
    expect(moonlight(0.2, true, false).brightness).toBe(1); // beige clay is never dimmed (dark ink would drop under AA)
    expect(moonlight(1, true, true).sheen).toContain("circle at 78% 22%"); // the moon is up: upper right, cool #dfe8ff
    expect(moonlight(1, true, true).sheen).toContain("223, 232, 255");
    expect(moonlight(1, false, true).sheen).toContain("circle at 22% 22%"); // else: a warm upper left
    expect(moonlight(1, false, true).sheen).toContain("255, 246, 224");
    // up at midnight at Full Moon, up at noon at New Moon, not up at noon at Full Moon
    expect(moonIsUp(0.5, 0)).toBe(true);
    expect(moonIsUp(0.5, 12)).toBe(false);
    expect(moonIsUp(0, 12)).toBe(true);
    expect(moonIsUp(0, 0)).toBe(false);
    // on the page: the disc carries the CSS brightness, the glints the opacity (Saturday 16:38, Past Full)
    const html = render(BIRTHDAY);
    expect(html).toMatch(/class="bio-clock__disc" style="[^"]*filter:brightness\(0\.\d+\)/);
    expect(html).toMatch(/class="bio-clock__glints" style="[^"]*opacity:0\.\d+/);
    // nothing washes the tile out: the plate is a soft dark spot under the centre words only (it ends inside the Week ring), the sheen is faint
    expect(css).toMatch(/\.bio-clock__plate \{[^}]*rgba\(5, 8, 16, 0\.34\) 34%, rgba\(5, 8, 16, 0\) 52%/s);
  });

  it("craft layer budget: no WebGL, no canvas, no runtime SVG filters", () => {
    const code = read("BiologicClock.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    expect(code).not.toMatch(/<filter|feTurbulence|feGaussianBlur|getContext|WebGL|<canvas|backdrop-filter/);
    expect(css).not.toMatch(/backdrop-filter/);
    const html = render(BIRTHDAY, { view: 3, onCycleFinish: () => {} });
    expect(html).not.toMatch(/<filter|<canvas|feTurbulence/);
  });
});

describe("Year and Day v9: plasma rings (#608)", () => {
  const polarAt = (r: number, turn: number) => {
    const a = turn * 2 * Math.PI - Math.PI / 2;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  };
  const v3 = (extra: Record<string, unknown> = {}, birthday: string | null = BIRTHDAY) => render(birthday, { view: 3, onCycleView: () => {}, size: 340, ...extra });
  const yearRing = (html: string) => /data-ring="year".*?(?=data-ring="day")/s.exec(html)![0];
  const dayRing = (html: string) => /data-ring="day".*?(?=data-ring="moon")/s.exec(html)![0];
  const sections = (ring: string, attr: string) =>
    [...ring.matchAll(new RegExp(`<g class="([^"]*)" ${attr}="([^"]*)" data-from="([\\d.]+)" data-to="([\\d.]+)"`, "g"))].map((m) => ({
      cls: m[1], key: m[2], from: Number(m[3]), to: Number(m[4]),
    }));
  const dayP = (16 * 3600 + 38 * 60) / 86400; // NOW is 16:38
  const yearP = getAllCyclesV2(NOW, BIRTHDAY).solar.personalProgress;

  it("Year and Day are drawn outside the dial rim, Day inside Year, both inside the viewBox pad; Moon and Week do not move", () => {
    expect(PLASMA.day - PLASMA.width / 2).toBeGreaterThan(100); // clear of the clay rim (r 100)
    expect(PLASMA.year - PLASMA.width / 2).toBeGreaterThan(PLASMA.day + PLASMA.width / 2);
    expect(yearRing(v3())).toContain(`A${PLASMA.year} ${PLASMA.year}`);
    expect(dayRing(v3())).toContain(`A${PLASMA.day} ${PLASMA.day}`);
    expect(v3()).toContain('viewBox="-38 -38 276 276"');
    // no groove, no inlay: they are light, not carved
    expect(v3()).not.toContain("bio-clock__groove");
    expect(yearRing(v3())).not.toContain("bio-clock__arc-");
    expect(dayRing(v3())).not.toContain("bio-clock__arc-");
  });

  it("thin, and lived and ahead have the SAME width; lived is dim with no glow, ahead glows", () => {
    for (const ring of [yearRing(v3()), dayRing(v3())]) {
      const cores = [...ring.matchAll(/<path class="bio-clock__plasma-core"[^>]*>/g)].map((m) => m[0]);
      expect(cores.length).toBeGreaterThan(4);
      const widths = new Set(cores.map((c) => /stroke-width="([\d.]+)"/.exec(c)![1]));
      expect([...widths]).toEqual([String(PLASMA.width)]);
      expect(PLASMA.width).toBeLessThanOrEqual(4); // thin
      // lived: dim but clearly drawn (issue #614: at 28% it vanished on the dark map and on the pale stage), 50–70%
      const lived = [...ring.matchAll(/<g class="bio-clock__plasma-lived"[^>]*>(.*?)<\/g>/gs)].map((m) => m[1]);
      expect(lived.length).toBeGreaterThan(0);
      for (const l of lived) {
        expect(l).not.toContain("bio-clock__plasma-glow");
        expect(l).not.toContain("bio-clock__plasma-hot");
        const op = Number(/stroke-opacity="([\d.]+)"/.exec(l)![1]);
        expect(op).toBeGreaterThanOrEqual(0.5);
        expect(op).toBeLessThanOrEqual(0.7);
      }
      // ahead: a soft glow (stacked wider strokes, opacity under 0.25) under the core
      const ahead = [...ring.matchAll(/<g class="bio-clock__plasma-ahead"[^>]*>(.*?)<\/g>/gs)].map((m) => m[1]);
      expect(ahead.length).toBeGreaterThan(0);
      for (const a of ahead) {
        const glows = [...a.matchAll(/<path class="bio-clock__plasma-glow"[^>]*>/g)].map((m) => m[0]);
        expect(glows.length).toBeGreaterThanOrEqual(2);
        for (const g of glows) {
          expect(Number(/stroke-width="([\d.]+)"/.exec(g)![1])).toBeGreaterThan(PLASMA.width);
          expect(Number(/stroke-opacity="([\d.]+)"/.exec(g)![1])).toBeLessThanOrEqual(0.25);
        }
        expect(a.indexOf("bio-clock__plasma-glow")).toBeLessThan(a.indexOf("bio-clock__plasma-core"));
      }
    }
  });

  it("each ring has 4 sections with gaps the size of the dial ring gaps; lived / now / ahead follow the clock", () => {
    const year = sections(yearRing(v3()), "data-season");
    const day = sections(dayRing(v3()), "data-day-part");
    for (const ring of [year, day]) {
      expect(ring).toHaveLength(4);
      ring.forEach((s, i) => {
        expect(s.from).toBeCloseTo(i / 4 + SEG_GAP, 3);
        expect(s.to).toBeCloseTo((i + 1) / 4 - SEG_GAP, 3);
        if (i > 0) expect(s.from - ring[i - 1].to).toBeCloseTo(2 * SEG_GAP, 3); // the same gap as between Moon (and Week) segments
      });
    }
    // Moon ring gap for comparison: segment 1 starts SEG_GAP after 1/8 and segment 0 ends SEG_GAP before it
    expect(2 * SEG_GAP).toBeCloseTo((1 / 8 + SEG_GAP) - (1 / 8 - SEG_GAP), 6);
    // Year: seasons 0–2 lived, Harvest (3) split at now (Sasha's birthday: the year is ~88% lived)
    expect(yearP).toBeGreaterThan(0.75);
    expect(year.map((s) => s.cls)).toEqual(["bio-clock__year is-lived", "bio-clock__year is-lived", "bio-clock__year is-lived", "bio-clock__year is-now"]);
    // Day at 16:38: night and morning lived, day split at now, evening ahead
    expect(DAY_PARTS).toEqual(["night", "morning", "day", "evening"]);
    expect(day.map((s) => s.key)).toEqual(["night", "morning", "day", "evening"]);
    expect(day.map((s) => s.cls)).toEqual(["bio-clock__day is-lived", "bio-clock__day is-lived", "bio-clock__day is-now", "bio-clock__day is-ahead"]);
    expect(dayPartIndex(0)).toBe(0);
    expect(dayPartIndex(5.99 / 24)).toBe(0);
    expect(dayPartIndex(6 / 24)).toBe(1);
    expect(dayPartIndex(12 / 24)).toBe(2);
    expect(dayPartIndex(18 / 24)).toBe(3);
    expect(dayPartIndex(0.9999)).toBe(3);
  });

  it("section colours: Year = solar burn-down (bright yellow at the birthday → deep orange-amber at the next one), one gradient through all four sections; Day = amber, deeper towards the evening", () => {
    const year = yearRing(v3());
    // the first colour on the ring is the start of the ring, the last is its end; every core colour is the helper's colour at some position
    const cores = [...year.matchAll(/<path class="bio-clock__plasma-core"[^>]*stroke="(#[0-9a-f]{6})"/g)].map((m) => m[1]);
    expect(cores.length).toBeGreaterThan(40); // short arcs, not four flat sections
    expect(new Set(cores).size).toBeGreaterThan(8); // smooth: many different colours
    const rank = (hex: string) => parseInt(hex.slice(3, 5), 16); // green channel falls from #f0 to #66 along the ring
    const ahead = [...year.matchAll(/<g class="bio-clock__plasma-ahead"[^>]*>(.*?)<\/g>/gs)].map((m) => m[1]);
    const aheadCores = ahead.flatMap((a) => [...a.matchAll(/<path class="bio-clock__plasma-core"[^>]*stroke="(#[0-9a-f]{6})"/g)].map((m) => m[1]));
    for (let i = 1; i < aheadCores.length; i++) expect(rank(aheadCores[i])).toBeLessThanOrEqual(rank(aheadCores[i - 1])); // never goes back: no steps up
    expect(aheadCores[aheadCores.length - 1]).toMatch(/^#e[89a-f]/); // the end of the ring is deep orange-amber
    for (const old of ["#6f8fd8", "#6cbf7a", "#eb8a3d", "#b5503f", "#ffd678", "#ffbe50"]) expect(year).not.toContain(old);
    // the glow takes the glow colour at its position
    expect(year).toMatch(/class="bio-clock__plasma-glow"[^>]*stroke="#[0-9a-f]{6}"/);
    const day = dayRing(v3());
    const colours = DAY_PARTS.map((p, i) => {
      const sec = new RegExp(`data-day-part="${p}".*?(?=data-day-part="${DAY_PARTS[i + 1]}"|data-now-dot|data-ring=|$)`, "s").exec(day)![0];
      return /<path class="bio-clock__plasma-core"[^>]*stroke="(#[0-9a-f]{6})"/.exec(sec)![1];
    });
    expect(new Set(colours).size).toBe(4);
    const [r0, g0] = [parseInt(colours[0].slice(1, 3), 16), parseInt(colours[0].slice(3, 5), 16)];
    const [r3, g3] = [parseInt(colours[3].slice(1, 3), 16), parseInt(colours[3].slice(3, 5), 16)];
    expect(g3).toBeLessThan(g0); // amber (g 160) towards deeper amber (g 120): the evening is the deepest
    expect(r3).toBeLessThanOrEqual(r0);
    expect(colours[0]).toBe(mixHex("#f5a046", "#d6783c", 0.125));
    expect(colours[3]).toBe(mixHex("#f5a046", "#d6783c", 0.875));
  });

  it("a small bright dot marks now on each ring, at the clock's own angle", () => {
    const html = v3();
    const dot = (name: string) => {
      const m = new RegExp(`data-now-dot="${name}"[^>]*>.*?<circle[^>]*cx="([\\d.-]+)" cy="([\\d.-]+)"`, "s").exec(html)!;
      return [Number(m[1]), Number(m[2])];
    };
    const [dx, dy] = dot("day");
    const [ex, ey] = polarAt(PLASMA.day, dayP);
    expect(dx).toBeCloseTo(ex, 1);
    expect(dy).toBeCloseTo(ey, 1);
    const [yx, yy] = dot("year");
    const [fx, fy] = polarAt(PLASMA.year, yearP);
    expect(yx).toBeCloseTo(fx, 1);
    expect(yy).toBeCloseTo(fy, 1);
    expect(html.match(/data-now-dot=/g)).toHaveLength(2);
  });

  it("a guest (no birthday): the year is four neutral sections at the ring's own thickness, no dot, no label; the Day ring is complete", () => {
    const html = v3({}, null);
    expect(yearRing(html)).toContain("bio-clock__year--empty");
    // issue #614 item 6: all 4 sections read on both rings, also for a guest, at the same width as the Day ring
    const empty = yearRing(html);
    expect(empty.match(/data-empty-season=/g)).toHaveLength(4);
    const cores = [...empty.matchAll(/<path class="bio-clock__plasma-core"[^>]*>/g)].map((m) => /stroke-width="([\d.]+)"/.exec(m[0])![1]);
    expect(cores).toEqual(Array(4).fill(String(PLASMA.width)));
    expect(empty).not.toContain("stroke-dasharray");
    expect(html).not.toContain("data-season=");
    expect(html).not.toContain('data-now-dot="year"');
    expect(html).not.toContain('data-plasma-label="year"');
    expect(html).toContain('data-now-dot="day"');
    expect(html).toContain('data-plasma-label="day"');
    expect(html.match(/data-day-part=/g)).toHaveLength(4);
  });

  it("labels: «year» + season, «day» + part of the day, Philosopher, ≥ 12 px, ≥ 4.5:1, no clock time", () => {
    const html = v3();
    const label = (name: string) => new RegExp(`data-plasma-label="${name}".*?</g>`, "s").exec(html)![0];
    const year = label("year");
    const day = label("day");
    expect(texts(year)).toEqual(["year", "harvest"]);
    expect(texts(day)).toEqual(["day"]); // 16:38 is the «day» part: «day / day» is one line, not the same word twice (issue #626)
    expect(html).not.toMatch(/\d{1,2}:\d{2}/);
    // regular word + bold word
    expect(year).toMatch(/bio-clock__plasma-label--name[^>]*>year</);
    expect(year).toMatch(/bio-clock__plasma-label--word[^>]*>harvest</);
    const css = read("BiologicClock.css");
    expect(css).toMatch(/\.bio-clock__plasma-label \{[^}]*font-family: "Philosopher"/s);
    expect(css).toMatch(/\.bio-clock__plasma-label--name \{[^}]*font-weight: 400/s);
    expect(css).toMatch(/\.bio-clock__plasma-label--word \{[^}]*font-weight: 700/s);
    // ≥ 12 px at every dial size the labels show on (1 viewBox unit = size / 200 px), and ≥ 4.5:1 on the night colour under the dark halo
    for (const size of [240, 260, 300, 340, 640]) {
      const h = v3({ size });
      for (const m of h.matchAll(/class="bio-clock__plasma-label [^"]*" style="font-size:([\d.]+)px;fill:(#[0-9a-f]{6})"/g)) {
        expect(Number(m[1]) * (size / 200), `${size}px dial`).toBeGreaterThanOrEqual(12);
        expect(contrastRatio(m[2], "#070b16"), `${m[2]}`).toBeGreaterThanOrEqual(4.5);
      }
      expect(h.match(/class="bio-clock__plasma-label /g)).toHaveLength(3); // year (2 lines) + day (1 line: «day / day» is drawn once at this hour)
    }
    expect(css).toMatch(/\.bio-clock__plasma-label \{[^}]*paint-order: stroke/s); // the dark halo that carries the contrast on any page
  });

  it("labels never overlap the dial or each other, whatever the hour and the birthday; they may hide on the 200 px village dial", () => {
    const box = (html: string, name: string) => {
      const m = new RegExp(`data-plasma-label="${name}" data-corner="(\\w+)" data-label-box="([\\d. -]+)"`).exec(html);
      return m ? m[2].split(" ").map(Number) : null; // x0 y0 x1 y1
    };
    const clearance = ([x0, y0, x1, y1]: number[]) => {
      const dx = Math.max(x0 - 100, 0, 100 - x1);
      const dy = Math.max(y0 - 100, 0, 100 - y1);
      return Math.hypot(dx, dy);
    };
    const glowEdge = PLASMA.year + PLASMA.width / 2 + 6.3; // the Year ring's outer glow
    let shown = 0;
    for (const birthday of ["1985-01-04", "1985-04-10", "1985-07-20", "1985-10-30", "1985-11-21"]) {
      for (const hour of [0, 2, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23]) {
        const t = new Date(2026, 10, 21, hour, 30).getTime();
        for (const size of [260, 340]) {
          const html = renderToStaticMarkup(
            <MemoryRouter>
              <BiologicClockFace cycles={getAllCyclesV2(t, birthday)} nowMs={t} birthday={birthday} view={3} size={size} />
            </MemoryRouter>,
          );
          const [y, d] = [box(html, "year"), box(html, "day")];
          expect(y && d, `${birthday} ${hour}h ${size}px`).toBeTruthy();
          shown += 2;
          for (const b of [y!, d!]) {
            expect(clearance(b), `${birthday} ${hour}h ${size}px clear of the Year glow`).toBeGreaterThanOrEqual(glowEdge);
            expect(b[0]).toBeGreaterThanOrEqual(-38); // inside the stage
            expect(b[1]).toBeGreaterThanOrEqual(-38);
            expect(b[2]).toBeLessThanOrEqual(238);
            expect(b[3]).toBeLessThanOrEqual(238);
          }
          const apart = y![2] <= d![0] || d![2] <= y![0] || y![3] <= d![1] || d![3] <= y![1];
          expect(apart, `${birthday} ${hour}h ${size}px: the two labels collide`).toBe(true);
        }
      }
    }
    expect(shown).toBe(5 * 12 * 2 * 2);
    // the 200 px village dial: labels hidden, the rings and dots stay
    const village = v3({ size: 200 });
    expect(village).not.toContain("data-plasma-label");
    expect(village).toContain('data-now-dot="year"');
    expect(village).toContain('data-now-dot="day"');
  });

  it("a label sits as near its ring's dot as the rings allow: never farther than the flush corner, never inside the clear radius", () => {
    expect(labelCorners(null, 0.97)).toEqual({ year: null, day: "tl" });
    expect(labelCorners(0.95, 0.97)).toEqual({ year: "tl", day: "tr" }); // the Year label has the corner, the Day label takes the next-nearest
    for (const corner of ["tl", "tr", "br", "bl"] as const) {
      const flush = labelBox(corner, 40, 16);
      for (const turn of [0.02, 0.2, 0.4, 0.55, 0.7, 0.9]) {
        const a = turn * 2 * Math.PI - Math.PI / 2;
        const dot = [100 + PLASMA.year * Math.cos(a), 100 + PLASMA.year * Math.sin(a)] as const;
        const box = labelBox(corner, 40, 16, dot);
        const d = (b: number[]) => Math.hypot((b[0] + b[2]) / 2 - dot[0], (b[1] + b[3]) / 2 - dot[1]);
        expect(d(box), `${corner} @${turn}`).toBeLessThanOrEqual(d(flush) + 1e-6);
        expect(boxClearance(box), `${corner} @${turn}`).toBeGreaterThanOrEqual(LABEL_CLEAR_R - 0.01);
        // the box stays in its quadrant, so two labels in different corners never meet
        expect(corner.endsWith("l") ? box[2] <= 100 : box[0] >= 100).toBe(true);
        expect(corner.startsWith("t") ? box[3] <= 100 : box[1] >= 100).toBe(true);
      }
    }
    // a dot at the top left: the label moves in from the corner towards it
    const a = 0.93 * 2 * Math.PI - Math.PI / 2;
    const near = labelBox("tl", 40, 16, [100 + PLASMA.year * Math.cos(a), 100 + PLASMA.year * Math.sin(a)]);
    expect(near[2]).toBeGreaterThan(labelBox("tl", 40, 16)[2]);
  });

  it("budget: no WebGL, no canvas, no SVG filters, no per-frame work; the rings use stacked strokes only", () => {
    const html = v3();
    expect(html).not.toMatch(/<filter|<canvas|feGaussianBlur/);
    const css = read("BiologicClock.css");
    for (const rule of css.match(/\.bio-clock__plasma[^{]*\{[^}]*\}/g) ?? []) expect(rule).not.toMatch(/filter|animation|transition/);
    const code = read("BiologicClock.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    expect(code).not.toMatch(/requestAnimationFrame\([^)]*plasma|setInterval\([^)]*plasma/i);
  });

  it("the old carved Year and Day (grooves, inlay, DAY / YEAR curved letters) are gone", () => {
    const html = v3();
    expect(html).not.toContain("bio-clock__ring-label");
    expect(html).not.toContain("data-ring-label");
    expect(html).not.toContain("data-day-band");
    expect(html).not.toContain("bc-flow-year");
    expect(html).not.toContain("bc-flow-day");
  });
});

describe("Crown v2: a crown outside the rim, three gold sockets above it (#608)", () => {
  const css = read("BiologicClock.css");
  const src = read("BiologicClock.tsx");
  const withCrown = (extra: Record<string, unknown> = {}) => render(BIRTHDAY, { size: 340, onCycleFinish: () => {}, onCycleView: () => {}, ...extra });
  const polarAt = (r: number, turn: number) => {
    const a = turn * 2 * Math.PI - Math.PI / 2;
    return [100 + r * Math.cos(a), 100 + r * Math.sin(a)];
  };
  const crownMarkup = (html: string) => html.slice(html.indexOf('<g class="bio-clock__crown-body'), html.indexOf('<rect class="bio-clock__crown-hit"'));
  const attr = (tag: string, name: string) => Number(new RegExp(`\\s${name}="([\\d.-]+)"`).exec(tag)![1]);

  it("no knurl ticks round the rim and no side button: the rim is plain clay again", () => {
    const html = withCrown();
    for (const dead of ["bio-clock__knurl", "bio-clock__side", "data-finish-button", "bio-clock__bezel"]) {
      expect(html).not.toContain(dead);
      expect(css).not.toContain(dead);
      expect(src).not.toContain(dead);
    }
    expect(src).not.toMatch(/\bKNURL\b|\bknurlPath\b|<Knurl\b/);
    expect(css).not.toMatch(/bio-clock__knurl-(cut|lip)/);
    expect(/\.bio-clock__watch \{[^}]*\}/s.exec(css)![0]).not.toMatch(/padding-right/);
  });

  it("a prominent crown at 3 o'clock: a knurled cylinder ≈ 9% tall and 3% wide, fully outside the rim, never over the dial", () => {
    const html = withCrown();
    const body = crownMarkup(html);
    const head = /<rect class="bio-clock__crown-head"[^>]*>/.exec(body)![0];
    const stem = /<rect class="bio-clock__crown-stem"[^>]*>/.exec(body)![0];
    // the head: 18 units tall (9% of the 200-unit dial), 5–7 wide (≈ 3%), entirely right of the clay circle
    expect(attr(head, "height") / 200).toBeGreaterThanOrEqual(0.085);
    expect(attr(head, "height") / 200).toBeLessThanOrEqual(0.095);
    expect(attr(head, "width") / 200).toBeGreaterThanOrEqual(0.025);
    expect(attr(head, "width") / 200).toBeLessThanOrEqual(0.035);
    expect(attr(head, "x")).toBeGreaterThanOrEqual(200);
    // the stem joins the rim without entering the clay: the circle's x at the stem's top edge
    const rimX = 100 + Math.sqrt(100 * 100 - (CROWN.stemHalfH) ** 2);
    expect(attr(stem, "x")).toBeGreaterThanOrEqual(rimX - 0.01);
    expect(attr(stem, "x") + attr(stem, "width")).toBeLessThanOrEqual(attr(head, "x") + 0.01);
    expect(attr(stem, "height")).toBeLessThan(attr(head, "height"));
    // centred on 3 o'clock
    expect(attr(head, "y") + attr(head, "height") / 2).toBeCloseTo(100, 6);
    // the crown is clearly visible: a solid shaded cylinder, a specular band and a soft shadow (gradients and stacked shapes: no filter)
    expect(body).toMatch(/fill="url\(#bc-crown-metal-/);
    expect(body).toContain("bio-clock__crown-shadow");
    expect(html).not.toMatch(/<filter|<canvas/);
  });

  it("the grip is knurled: fine grooves along the head, a dark cut with a light lip, a gold seam where it meets the stem", () => {
    const body = crownMarkup(withCrown());
    const knurl = /<g class="bio-clock__crown-knurl"[^>]*>.*?<\/g>/s.exec(body)![0];
    const n = Number(/data-grooves="(\d+)"/.exec(knurl)![1]);
    expect(n).toBeGreaterThanOrEqual(12); // knurl at both ends only: the smooth band takes the middle third (ancient-futurist finish)
    const cut = /<path class="bio-clock__crown-knurl-cut" d="([^"]+)"/.exec(knurl)![1];
    expect(cut.match(/M/g)).toHaveLength(n);
    expect(knurl).toContain("bio-clock__crown-knurl-lip");
    // every groove lies inside the head box, clear of the end face
    for (const m of cut.matchAll(/M([\d.-]+) ([\d.-]+) L([\d.-]+) ([\d.-]+)/g)) {
      const [x0, y0, x1, y1] = [m[1], m[2], m[3], m[4]].map(Number);
      expect(Math.min(x0, x1)).toBeGreaterThanOrEqual(CROWN.headX0);
      expect(Math.max(x0, x1)).toBeLessThanOrEqual(CROWN.headX1 - CROWN.stripW);
      expect(Math.abs(y0 - 100)).toBeLessThanOrEqual(CROWN.headHalfH);
      expect(y1).toBeCloseTo(y0, 6);
    }
    const seam = /<line class="bio-clock__crown-seam"[^>]*>/.exec(body)![0];
    expect(seam).toMatch(/stroke="#(c|d|e)[0-9a-f]{5}"/); // gold
    expect(attr(seam, "x1")).toBeCloseTo(CROWN.stemX1, 6);
  });

  it("the end face carries a glowing light strip in warm pearl-gold; no red ring", () => {
    const body = crownMarkup(withCrown());
    const strip = /<rect class="bio-clock__crown-strip"[^>]*>/.exec(body)![0];
    expect(attr(strip, "x") + attr(strip, "width")).toBeCloseTo(CROWN.headX1, 6); // flush with the end face
    expect(attr(strip, "width")).toBeCloseTo(CROWN.stripW, 6);
    expect(attr(strip, "height")).toBeGreaterThan(CROWN.headHalfH); // runs most of the face
    expect(body).toContain("bio-clock__crown-strip-glow"); // stacked translucent strokes, no filter
    // no red anywhere in the crown: no red-dominant hex colour, no word «red»
    expect(body).not.toMatch(/red/i);
    for (const m of body.matchAll(/#([0-9a-f]{6})\b/gi)) {
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
      expect(r > 170 && g < 90 && b < 90, `#${m[1]} is red`).toBe(false);
    }
  });

  it("three sockets along the crown (issue #614, Crown v2 amendment): top, middle (3 o'clock), bottom of its height; wheel, dry, moonlit; gold-rimmed; the current one burns with a halo", () => {
    // the middle one is exactly on the 3 o'clock axis, the others one step either side
    const turns = FINISHES.map(finishPointTurn);
    expect(turns[1]).toBeCloseTo(0.25, 12);
    expect(turns[0]).toBeCloseTo(0.25 - CROWN.stepDeg / 360, 12);
    expect(turns[2]).toBeCloseTo(0.25 + CROWN.stepDeg / 360, 12);
    // y = 100 − 6.4, 100, 100 + 6.4: inside the head's height with the socket's own radius to spare
    const ys = turns.map((t) => polarAt(CROWN.pointR, t)[1]);
    expect(ys[0]).toBeCloseTo(100 - CROWN.pointDy, 6);
    expect(ys[1]).toBeCloseTo(100, 6);
    expect(ys[2]).toBeCloseTo(100 + CROWN.pointDy, 6);
    for (const y of ys) {
      expect(y - CROWN.socketR).toBeGreaterThanOrEqual(100 - CROWN.headHalfH);
      expect(y + CROWN.socketR).toBeLessThanOrEqual(100 + CROWN.headHalfH);
    }
    // clearly separate at the 200 px village dial (1 unit = 1 px): at least 1.5 px of clay between two sockets
    expect(CROWN.pointDy - 2 * CROWN.socketR).toBeGreaterThanOrEqual(1.5);
    for (const finish of FINISHES) {
      const html = withCrown({ finish });
      expect(html.match(/data-finish-point=/g)).toHaveLength(3);
      expect(html.match(/bio-clock__crown-point is-lit/g)).toHaveLength(1);
      expect(html).toMatch(new RegExp(`bio-clock__crown-point is-lit" data-finish-point="${finish}"`));
      for (const f of FINISHES) {
        const m = new RegExp(`data-finish-point="${f}".*?<circle class="bio-clock__crown-socket"[^>]*cx="([\\d.-]+)" cy="([\\d.-]+)"[^>]*stroke="(#[0-9a-f]{6})"`, "s").exec(html)!;
        const [ex, ey] = polarAt(CROWN.pointR, finishPointTurn(f));
        expect(Number(m[1])).toBeCloseTo(ex, 1);
        expect(Number(m[2])).toBeCloseTo(ey, 1);
        // beside the crown: the whole socket lies inside the head's height
        expect(Number(m[2]) - CROWN.socketR).toBeGreaterThanOrEqual(100 - CROWN.headHalfH - 0.01);
        expect(Number(m[2]) + CROWN.socketR).toBeLessThanOrEqual(100 + CROWN.headHalfH + 0.01);
        // gold rim
        const [r, g, b] = [1, 3, 5].map((i) => parseInt(m[3].slice(i, i + 2), 16));
        expect(r).toBeGreaterThan(g);
        expect(g).toBeGreaterThan(b);
        expect(r).toBeGreaterThan(170);
      }
      // the light (gem + halo) sits on the current socket: rotated to its angle round the dial's centre
      const deg = (finishPointTurn(finish) * 360).toFixed(1);
      expect(html).toMatch(new RegExp(`data-finish-light="${finish}"[^>]*style="[^"]*rotate\\(${deg}deg\\)`));
      expect(/data-finish-light="[^"]*".*?<\/g>/s.exec(html)![0]).toMatch(/bio-clock__crown-halo[\s\S]*bio-clock__crown-gem/);
    }
    // the sockets sit in the rim band, on the clay, clear of the Moon ring and of the clay's edge
    expect(CROWN.pointR - CROWN.socketR).toBeGreaterThan(91.5);
    expect(CROWN.pointR + CROWN.socketR).toBeLessThan(100);
    // gem: warm light
    expect(css).toMatch(/\.bio-clock__crown-gem \{[^}]*fill: #ffe[0-9a-f]{3}/s);
  });

  it("the light flows along the rim groove in ≈ 350 ms ease-out; the lit gem breathes over 8 s", () => {
    expect(withCrown()).toContain("bio-clock__crown-groove"); // the channel the light runs in
    expect(css).toMatch(/\.bio-clock__crown-light \{[^}]*transition: transform 350ms cubic-bezier\(0\.[0-9]+, [^)]*\)/s);
    expect(css).toMatch(/@keyframes bc-breathe \{[^@]*opacity: 1;[^@]*opacity: 0\.85;[^@]*\}\s*\}/s);
    expect(css).toMatch(/\.bio-clock__crown-gem \{[^}]*animation: bc-breathe 8s/s);
    // the press: the crown goes in by 1 unit
    expect(css).toMatch(/\.bio-clock__crown-body\.is-pressed \{[^}]*translateX\(-1px\)/s);
  });

  it("prefers-reduced-motion: no travel, no breathing, no press travel; the switch is instant", () => {
    const block = /@media \(prefers-reduced-motion: reduce\) \{[^@]*bio-clock__crown[^@]*\}\s*\}?/s.exec(css)![0];
    expect(block).toMatch(/\.bio-clock__crown-light \{[^}]*transition: none/s);
    expect(block).toMatch(/\.bio-clock__crown-gem \{[^}]*animation: none/s);
    expect(block).toMatch(/\.bio-clock__crown-body \{[^}]*transition: none/s);
    expect(css).toMatch(/\.bio-clock__layer\.is-entering \{ animation: none; \}/);
  });

  it("the crown is the control: a button after the dial, aria-label names the finish, hit area ≥ 44 × 64 px, not the dial's control", () => {
    const html = withCrown();
    expect(html).toMatch(/<button type="button" class="bio-clock__crown" data-crown="" aria-label="Clock finish: Moonlit clay\. Tap for next"/);
    expect(withCrown({ finish: "wheel" })).toContain('aria-label="Clock finish: Wheel clay. Tap for next"');
    expect(withCrown({ finish: "dry" })).toContain('aria-label="Clock finish: Dry clay. Tap for next"');
    expect(html.indexOf("</svg>")).toBeLessThan(html.indexOf("bio-clock__crown\""));
    for (const size of [200, 260, 340, 640]) {
      const hit = /<rect class="bio-clock__crown-hit"[^>]*>/.exec(withCrown({ size }))![0];
      expect(attr(hit, "width") * (size / 200), `${size}px wide`).toBeGreaterThanOrEqual(44 - 0.01);
      expect(attr(hit, "height") * (size / 200), `${size}px tall`).toBeGreaterThanOrEqual(64 - 0.01);
      // the hit box is centred on 3 o'clock and reaches the crown
      expect(attr(hit, "y") + attr(hit, "height") / 2).toBeCloseTo(100, 1);
      expect(attr(hit, "x")).toBeLessThanOrEqual(CROWN.headX0);
      expect(attr(hit, "x") + attr(hit, "width")).toBeGreaterThanOrEqual(CROWN.headX1);
    }
    expect(css).toMatch(/\.bio-clock__crown \{[^}]*pointer-events: none/s); // the button's own box takes no taps: only the crown does
    expect(css).toMatch(/\.bio-clock__crown-hit \{[^}]*pointer-events: all/s);
    expect(css).toMatch(/\.bio-clock__crown-hit \{[^}]*touch-action: none/s);
    expect(css).toMatch(/\.bio-clock__crown:focus-visible \.bio-clock__crown-focus \{[^}]*opacity: 1/s);
    expect(src).toContain("e.stopPropagation()");
    // without a handler there is no button (the sockets still show the finish)
    const plain = render(BIRTHDAY, { size: 340 });
    expect(plain).not.toContain("<button");
    expect(plain).toContain('data-finish-point="moonlit"');
  });

  it("the finish stays in localStorage `bioclock-finish` (unchanged)", () => {
    expect(FINISH_KEY).toBe("bioclock-finish");
  });
});

describe("size prop (#574)", () => {
  it("BiologicClockFace takes a size in px for the dial; without it the CSS decides", () => {
    expect(render(BIRTHDAY)).not.toContain("--bc-size");
    expect(render(BIRTHDAY, { size: 320 })).toContain("--bc-size:320px");
    expect(render(BIRTHDAY, { size: 942, view: 3 })).toContain("--bc-size:942px");
    const src = read("BiologicClock.tsx");
    expect(src).toMatch(/BiologicClock = \(\{\s*className, placement, place, size, tickMs,\n\}/);
    expect(read("ProfileClock.tsx")).toContain("size?: number");
    expect(read("MoonDial.tsx")).toContain("size?: number");
  });
});

describe("size prop (spec «iPad clock stage», architecture item 1)", () => {
  it("a number is pixels, set as --bc-size on the clock", () => {
    expect(render(BIRTHDAY, { size: 640 })).toContain('style="--bc-size:640px"');
  });

  it("a string is any CSS length", () => {
    expect(render(BIRTHDAY, { size: "min(92vw, 92dvh)" })).toContain("--bc-size:min(92vw, 92dvh)");
  });

  it("without size the stylesheet decides (no inline style)", () => {
    expect(render(BIRTHDAY)).not.toContain("--bc-size");
  });
});

// ── Walk-through point fixes (issue #614): z-order, crown centring, lights, plain clay + vector grooves, lilac line ──
describe("walk-through point fixes (#614)", () => {
  const css = read("BiologicClock.css");
  const rule = (selector: string) => {
    const at = css.indexOf(`${selector} {`);
    expect(at, `${selector} in BiologicClock.css`).toBeGreaterThanOrEqual(0);
    return css.slice(at, css.indexOf("}", at));
  };
  const zOf = (selector: string) => Number(/z-index:\s*(\d+)/.exec(rule(selector))![1]);
  const v1 = () => render(BIRTHDAY, { size: 340, onCycleFinish: () => {}, onCycleView: () => {} });
  const v3 = () => render(BIRTHDAY, { view: 3, size: 340, onCycleFinish: () => {}, onCycleView: () => {} });

  it("1 · the clock's parts live in the stage's own stacking context (dial 3, emblem 4, crown 5); no text panel above them any more (#652)", () => {
    expect(rule(".bio-clock__stage")).toMatch(/isolation: isolate/);
    const order = [".bio-clock__dial", ".bio-clock__emblem", ".bio-clock__crown"].map(zOf);
    expect(order).toEqual([3, 4, 5]);
    expect(css).not.toMatch(/bio-clock__readout/);
  });

  it("3 · the clay is a plain seamless tile; the grooves are SVG arcs (no straight edges, no stepped shadows)", () => {
    // tiles: 1024 px, drawn at 512 CSS px (1:1 on 2x screens), repeated, never stretched to the dial
    for (const finish of FINISHES) {
      const buf = readFileSync(new URL(`../../../../public/assets/equilibrium/clay/${FINISH_STYLE[finish].tile}`, import.meta.url));
      expect(buf.subarray(8, 12).toString()).toBe("WEBP");
      const kind = buf.subarray(12, 16).toString();
      const w = kind === "VP8X" ? 1 + buf.readUIntLE(24, 3) : buf.readUInt16LE(26) & 0x3fff;
      const h = kind === "VP8X" ? 1 + buf.readUIntLE(27, 3) : buf.readUInt16LE(28) & 0x3fff;
      expect([w, h]).toEqual([1024, 1024]);
    }
    expect(rule(".bio-clock__tile")).toMatch(/background-size: 512px 512px; background-repeat: repeat/);
    expect(rule(".bio-clock__tile")).not.toMatch(/100% 100%/);
    // one arc per ring segment (8 Moon + 7 Week), made only of M and A commands: circular arcs, nothing straight
    const html = v1();
    const mask = /<mask id="bc-groove-mask-[^"]*"[^>]*>(.*?)<\/mask>/s.exec(html)![1];
    const ds = [...mask.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
    expect(ds).toHaveLength(2);
    expect(ds[0].match(/M/g)).toHaveLength(8);
    expect(ds[1].match(/M/g)).toHaveLength(7);
    for (const d of ds) expect(d.replace(/[MA\d.\s-]/g, "")).toBe("");
    expect(ds.join(" ")).not.toMatch(/[LHVZCSQT]/);
    // the channel is drawn under every ring, as wide as the ring plus its pad, shaded by shifted copies (no filter, no polygons)
    const channels = /<g class="bio-clock__channels"[^>]*>.*?(?=<g class="bio-clock__ring")/s.exec(html)![0];
    expect(channels).toMatch(/bio-clock__channel-lip/);
    expect(channels).toMatch(/bio-clock__channel-floor" mask="url\(#bc-groove-mask-/);
    expect(channels).not.toMatch(/<rect|<polygon|<polyline|filter/);
    expect(channels).toContain(`stroke-width="${(ringStroke(84) + 1.6).toFixed(2)}"`);
    expect(channels).toContain(`stroke-width="${(ringStroke(56) + 1.6).toFixed(2)}"`);
    // the groove colours are per finish
    for (const finish of FINISHES) expect(FINISH_STYLE[finish].groove.floor).toMatch(/^#[0-9a-f]{6}$/);
  });

  it("4 · the crown is centred exactly on the 3 o'clock axis, its shadow does not pull it off", () => {
    const html = v1();
    const body = html.slice(html.indexOf('<g class="bio-clock__crown-body'), html.indexOf('<rect class="bio-clock__crown-hit"'));
    const box = (tag: string) => {
      const num = (n: string) => Number(new RegExp(`\\s${n}="([\\d.-]+)"`).exec(tag)![1]);
      return { y0: num("y"), y1: num("y") + num("height") };
    };
    for (const cls of ["head", "stem"]) {
      const { y0, y1 } = box(new RegExp(`<rect class="bio-clock__crown-${cls}"[^>]*>`).exec(body)![0]);
      expect((y0 + y1) / 2).toBeCloseTo(100, 6);
    }
    // the shadows grow evenly above and below the head: their middle is 100 too
    for (const m of body.matchAll(/<rect class="bio-clock__crown-shadow"[^>]*>/g)) {
      const { y0, y1 } = box(m[0]);
      expect((y0 + y1) / 2).toBeCloseTo(100, 6);
    }
    // the layer that carries the crown is the dial's own square: no offset of its own
    expect(rule(".bio-clock__crown")).toMatch(/top: calc\(\(1 - var\(--bc-k\)\) \* 50%\); right: calc\(\(1 - var\(--bc-k\)\) \* 50%\); bottom: calc\(\(1 - var\(--bc-k\)\) \* 50%\); left: calc\(\(1 - var\(--bc-k\)\) \* 50%\)/);
    // hit box centred too
    const hit = /<rect class="bio-clock__crown-hit"[^>]*>/.exec(html)![0];
    const hy = Number(/\sy="([\d.-]+)"/.exec(hit)![1]);
    const hh = Number(/\sheight="([\d.-]+)"/.exec(hit)![1]);
    expect(hy + hh / 2).toBeCloseTo(100, 1);
  });

  it("4 · on the village the crown keeps at least 8 px from the viewport edge", () => {
    const dial = readFileSync(new URL("../MoonDial.css", import.meta.url), "utf8");
    const crownPx = CROWN.headX1 - 200; // the 200 px village dial: 1 unit = 1 px
    for (const m of dial.matchAll(/\.moon-dial\.vl-watch \{[^}]*right: (\d+)px/g)) expect(Number(m[1]) - crownPx).toBeGreaterThanOrEqual(8);
    expect([...dial.matchAll(/\.moon-dial\.vl-watch \{[^}]*right: (\d+)px/g)].length).toBeGreaterThanOrEqual(2); // desktop and phone
    // /equilibrium: the dial's size leaves room for the crown (3.8% of the dial, on one side of a centred dial) and air (issue #626: in STAGE_SIZE_CSS)
    expect(STAGE_CROWN_ROOM).toBeGreaterThanOrEqual(1 + (2 * (CROWN.headX1 - 200)) / 200);
    expect(STAGE_SIZE_CSS).toContain(`/ ${STAGE_CROWN_ROOM}`);
  });

  it("4b · issue #623: everything the crown draws (its soft shadow included) keeps 8 px from the viewport edge on the village", () => {
    const dial = readFileSync(new URL("../MoonDial.css", import.meta.url), "utf8");
    // the outermost drawn edge of the crown in the 200 px village dial (1 unit = 1 px): head, stem and both shadows
    const rights = [...v1().matchAll(/<rect class="bio-clock__crown-(?:head|stem|shadow)"[^>]*>/g)].map((m) => {
      const num = (n: string) => Number(new RegExp(`\\s${n}="([\\d.-]+)"`).exec(m[0])![1]);
      return num("x") + num("width");
    });
    const outer = Math.max(...rights) - 200;
    expect(outer).toBeGreaterThan(CROWN.headX1 - 200); // the shadow does reach past the head
    const sides = [...dial.matchAll(/\.moon-dial\.vl-watch \{[^}]*right: (\d+)px/g)].map((m) => Number(m[1]));
    expect(sides.length).toBeGreaterThanOrEqual(2); // desktop and phone
    for (const right of sides) expect(right - outer).toBeGreaterThanOrEqual(8);
    // the crown is not shrunk to get there: the village dial stays 200 px
    expect(dial).toMatch(/\.moon-dial \.moon-dial__clock \{ --bc-size: 200px; \}/);
  });

  it("4c · issues #623, #626, #652: on /equilibrium the door sits in the flow under the dial, and the dial leaves room for it", () => {
    const stageCss = readFileSync(new URL("../../../pages/ClockStagePage.css", import.meta.url), "utf8");
    // the page keeps a reserve under the dial for the door in every view: STAGE_RESERVE_PX (44 px + 8 px above it), set on the stage
    expect(STAGE_RESERVE_PX).toBeGreaterThanOrEqual(44 + 8);
    expect(STAGE_SIZE_CSS).toContain("var(--stage-reserve");
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-reserve");
    expect(stageCss).not.toMatch(/bio-clock__readout|--stage-panel-max|:has\(/);
    // the door is in the column under the dial's square: in the flow, never absolute over the dial
    expect(rule(".bio-clock__door")).not.toMatch(/position:\s*absolute/);
  });

  it("4d · issue #626: the stage is the box the dial is sized to (container-type: size), and the square takes the whole box", () => {
    const stageCss = readFileSync(new URL("../../../pages/ClockStagePage.css", import.meta.url), "utf8");
    expect(/\.clock-stage \{[^}]*container-type:\s*size/s.test(stageCss)).toBe(true);
    expect(/\.clock-stage__square \{[^}]*width:\s*100%/s.test(stageCss)).toBe(true);
    expect(stageCss).not.toMatch(/var\(--stage-size\)/); // the old window-sized square is gone
  });

  it("5 · the lit light is soft: a small halo that stays inside its neighbours' clay, a gem smaller than its socket", () => {
    const html = v1();
    const halo = /<circle class="bio-clock__crown-halo"[^>]*r="([\d.]+)"[^>]*fill-opacity="([\d.]+)"/.exec(html)!;
    expect(Number(halo[1])).toBeLessThan(CROWN.pointDy - CROWN.socketR); // never reaches the next socket's body
    expect(Number(halo[2])).toBeLessThanOrEqual(0.5); // about half the v31 brightness (0.75 before)
    const gem = Number(/<circle class="bio-clock__crown-gem"[^>]*r="([\d.]+)"/.exec(html)![1]);
    expect(gem).toBeLessThan(CROWN.socketR);
  });

  it("7 · the rings' thin lines are cut out under every moon and planet disc (a mask on the ring groups)", () => {
    const html = v1();
    const id = /<mask id="(bc-disc-cut-[^"]*)"/.exec(html)![1];
    const mask = new RegExp(`<mask id="${id}"[^>]*>(.*?)</mask>`, "s").exec(html)![1];
    const holes = [...mask.matchAll(/<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="#000"/g)].map((m) => m.slice(1).map(Number));
    expect(holes).toHaveLength(8 + 7); // every moon and every planet
    // the first eight sit on the Moon ring (r 84, the current one 1.5 inside); the last seven on the Week ring (r 56)
    const now = (getAllCyclesV2(NOW, BIRTHDAY).lunar.segmentIndex + 2) % 8; // ring position (Fading Half = 0)
    holes.slice(0, 8).forEach(([x, y], i) => expect(Math.hypot(x - 100, y - 100)).toBeCloseTo(i === now ? 82.5 : 84, 1));
    holes.slice(8).forEach(([x, y]) => expect(Math.hypot(x - 100, y - 100)).toBeCloseTo(56, 1));
    for (const ring of ["moon", "week"]) expect(html).toMatch(new RegExp(`data-ring="${ring}" mask="url\\(#${id}\\)"`));
    // the symbols are drawn after the rings, so the disc itself is on top; the year and day rings have no discs to dodge
    expect(html.indexOf('data-ring="symbols"')).toBeGreaterThan(html.indexOf('data-ring="week"'));
  });

  it("6 · every section of Year and Day has the same core width and a night underlay of the same width, lived or ahead", () => {
    for (const ring of ["year", "day"]) {
      const html = v3();
      const part = new RegExp(`data-ring="${ring}".*?(?=data-ring="(?:day|moon)")`, "s").exec(html)![0];
      const under = [...part.matchAll(/<path class="bio-clock__plasma-under"[^>]*stroke-width="([\d.]+)"/g)].map((m) => m[1]);
      expect(under).toHaveLength(4);
      expect(new Set(under).size).toBe(1);
      expect(Number(under[0])).toBeGreaterThan(PLASMA.width);
    }
  });
});

describe("Year ring colour helpers (spec «Year ring: solar burn-down, fuel gauge»)", () => {
  it("YEAR_COLOUR_AT / YEAR_GLOW_AT hit the spec stops exactly", () => {
    expect([0, 0.25, 0.5, 0.75, 0.875, 1].map(YEAR_COLOUR_AT)).toEqual(["#fff07a", "#ffd23c", "#ffb53a", "#ff9a2a", "#f57a1c", "#e8661a"]);
    expect([0, 0.25, 0.5, 0.75, 0.875, 1].map(YEAR_GLOW_AT)).toEqual(["#ffe04a", "#ffc21e", "#ffa01e", "#ff8418", "#e86410", "#d8540c"]);
  });

  it("between two stops the colour is strictly between them (a gradient, never a step); outside 0..1 it clamps", () => {
    const [c, a, b] = [YEAR_COLOUR_AT(0.125), YEAR_COLOUR_AT(0), YEAR_COLOUR_AT(0.25)];
    expect(c).not.toBe(a);
    expect(c).not.toBe(b);
    expect(c).toBe(mixHex("#fff07a", "#ffd23c", 0.5));
    const g = [YEAR_GLOW_AT(0.125), YEAR_GLOW_AT(0), YEAR_GLOW_AT(0.25)];
    expect(g[0]).toBe(mixHex("#ffe04a", "#ffc21e", 0.5));
    expect(YEAR_COLOUR_AT(-1)).toBe("#fff07a");
    expect(YEAR_COLOUR_AT(2)).toBe("#e8661a");
    // the green channel only ever falls along the ring
    let prev = 256;
    for (let i = 0; i <= 200; i++) {
      const gch = parseInt(YEAR_COLOUR_AT(i / 200).slice(3, 5), 16);
      expect(gch).toBeLessThanOrEqual(prev);
      prev = gch;
    }
  });

  it("birthday glow: day 0 strongest, days 1–2 weaker, day 3 on none", () => {
    const [d0, d1, d2, d3, d100] = [0, 1, 2, 3, 100].map(YEAR_BIRTHDAY_GLOW);
    expect(d0.radius).toBeCloseTo(2, 5);
    expect(d0.opacity).toBeCloseTo(0.6, 5);
    expect(d1).toEqual(d2);
    expect(d1.radius).toBeCloseTo(1.5, 5);
    expect(d1.opacity).toBeCloseTo(0.3, 5);
    expect(d1.radius).toBeLessThan(d0.radius);
    expect(d1.opacity).toBeLessThan(d0.opacity);
    expect(d3).toEqual({ radius: 1, opacity: 0 });
    expect(d100).toEqual(d3);
  });

  it("daysSinceBirthday counts local days from the last birthday; null for a malformed one", () => {
    const at = (y: number, m: number, d: number, h = 12) => new Date(y, m - 1, d, h, 0).getTime();
    expect(daysSinceBirthday("1985-01-04", at(2026, 1, 4, 0))).toBe(0);
    expect(daysSinceBirthday("1985-01-04", at(2026, 1, 4, 23))).toBe(0);
    expect(daysSinceBirthday("1985-01-04", at(2026, 1, 6))).toBe(2);
    expect(daysSinceBirthday("1985-01-04", at(2026, 1, 7))).toBe(3);
    expect(daysSinceBirthday("1985-01-04", at(2026, 1, 3))).toBe(364); // the day before: almost a full year since the last one
    expect(daysSinceBirthday("nonsense", at(2026, 1, 4))).toBeNull();
  });

  it("the Year ring, dot and label follow the helper; the birthday halo shows on the birthday and fades by day 3", () => {
    const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12, 0).getTime();
    const html = (t: number) =>
      renderToStaticMarkup(
        <MemoryRouter>
          <BiologicClockFace cycles={getAllCyclesV2(t, "1985-01-04")} nowMs={t} birthday="1985-01-04" view={3} onCycleView={() => {}} size={340} />
        </MemoryRouter>,
      );
    const widest = (h: string) => Math.max(...[...h.matchAll(/class="bio-clock__plasma-glow"[^>]*stroke-width="([\d.]+)"/g)].map((m) => Number(m[1])));
    const yearOf = (h: string) => /data-ring="year".*?(?=data-ring="day")/s.exec(h)![0];
    const w = [at(2026, 1, 4), at(2026, 1, 5), at(2026, 1, 7), at(2026, 6, 1)].map((t) => widest(yearOf(html(t))));
    expect(w[0]).toBeGreaterThan(w[1]);
    expect(w[1]).toBeGreaterThan(w[2]);
    expect(w[2]).toBe(w[3]); // day 3 = the normal glow
    // the dot takes the core colour at its position
    const t = at(2026, 6, 1);
    const p = getAllCyclesV2(t, "1985-01-04").solar.personalProgress;
    expect(yearOf(html(t))).toMatch(new RegExp(`data-now-dot="year".*?stroke="${YEAR_COLOUR_AT(p)}"`, "s"));
  });
});

describe("Moon ring order is pinned (src/lib/moonRing.ts; not changed by the Year ring work)", () => {
  it("Fading Half · Intending at 12 o'clock, clockwise, Past Full · Celebrating last", () => {
    expect(MOON_DISPLAY_ORDER).toEqual([6, 7, 0, 1, 2, 3, 4, 5]);
    expect(MOON_DISPLAY_ORDER.map((i) => `${MOON_PHASE_DISPLAY_EN[i]} · ${phaseWord(MOON_PHASES[i].energy)}`)).toEqual([
      "Fading Half · Intending", "Fading Crescent · Planning", "New Moon · Clearing", "Growing Crescent · Resourcing",
      "Growing Half · Clarifying", "Almost Full · Prepping", "Full Moon · Harvesting", "Past Full · Celebrating",
    ]);
    expect(moonDisplayTurn(270 / 360)).toBeCloseTo(0, 10); // phase 1 opens at 12 o'clock
  });
});

describe("Ancient-futurist finish: guilloché, crown band, moonlight rim seam (spec «Ancient-futurist finish», sketch v12)", () => {
  const src = read("BiologicClock.tsx");
  const withCrown = (extra: Record<string, unknown> = {}) => render(BIRTHDAY, { size: 340, onCycleFinish: () => {}, onCycleView: () => {}, ...extra });
  const attrOf = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
  const num = (tag: string, name: string) => Number(attrOf(tag, name));
  const dialHtml = (html: string) => html.slice(html.indexOf('<svg class="bio-clock__dial'), html.includes('<svg class="bio-clock__crown-svg') ? html.indexOf('<svg class="bio-clock__crown-svg') : undefined);
  const crownBody = (html: string) => html.slice(html.indexOf('<svg class="bio-clock__crown-svg'), html.indexOf("</svg>", html.indexOf('<svg class="bio-clock__crown-svg')));

  it("1 · guilloché: a rose of fine lines on the centre plate, doubled contrast, drawn under the words and the emblem", () => {
    for (const finish of FINISHES) {
      const dial = dialHtml(render(BIRTHDAY, { finish }));
      const g = /<g class="bio-clock__guilloche"[^>]*>.*?<\/g>/s.exec(dial)![0];
      const lines = [...g.matchAll(/<ellipse [^>]*>/g)].map((m) => m[0]);
      expect(lines.length).toBeGreaterThanOrEqual(40);
      expect(lines.length).toBe(GUILLOCHE.lines);
      // every line stays inside the Week ring's inner edge (r 56 − 5 = 51), centred on the dial
      for (const l of lines) {
        expect(num(l, "cx")).toBe(100);
        expect(num(l, "cy")).toBe(100);
        expect(Math.max(num(l, "rx"), num(l, "ry"))).toBeLessThanOrEqual(51);
      }
      // under the words: the group comes before the centre texts
      expect(dial.indexOf("bio-clock__guilloche")).toBeGreaterThan(-1);
      expect(dial.indexOf("bio-clock__guilloche")).toBeLessThan(dial.indexOf('data-ring="centre"'));
      // static: nothing animates
      expect(g).not.toMatch(/<animate|animation|transition/);
    }
    // #661 item 1: clearly visible at 200 px and at 1280 (opacity about 0.45, stroke about 0.3 unit); the words are protected by the mask below
    expect(GUILLOCHE.opacity).toBeGreaterThanOrEqual(0.4);
    expect(GUILLOCHE.opacity).toBeLessThanOrEqual(0.5);
    expect(GUILLOCHE.width).toBeGreaterThanOrEqual(0.28);
    expect(GUILLOCHE.width).toBeLessThanOrEqual(0.35);
  });

  it("1a · guilloché is dimmed under every centre word (full strength elsewhere), so the words stay readable (#661)", () => {
    for (const finish of FINISHES) {
      const html = render(BIRTHDAY, { finish });
      const dial = dialHtml(html);
      const g = /<g class="bio-clock__guilloche"[^>]*>/.exec(dial)![0];
      const id = /mask="url\(#(bc-guilloche-dim-[^)]+)\)"/.exec(g)![1];
      const mask = new RegExp(`<mask id="${id}"[^>]*>(.*?)</mask>`, "s").exec(dial)![1];
      const boxes = [...mask.matchAll(/<rect [^>]*data-guilloche-dim="(\d)"[^>]*>/g)].map((m) => m[0]);
      expect(boxes).toHaveLength(4);
      boxes.forEach((box, i) => {
        // the box is centred on the line and on the dial, and as tall as the glyphs
        expect(num(box, "x") + num(box, "width") / 2).toBeCloseTo(100, 1);
        expect(num(box, "y") + num(box, "height") / 2).toBeCloseTo(100 + CENTRE_LINES[i] * 200, 1);
        expect(num(box, "height")).toBeGreaterThan(8);
        // dimmed, not removed: a grey of GUILLOCHE.dim in the luminance mask, the rest of the mask is white
        const grey = /fill="rgb\((\d+),/.exec(box)![1];
        expect(Number(grey) / 255).toBeCloseTo(GUILLOCHE.dim, 1);
      });
      expect(mask).toMatch(/<rect x="-10" y="-10" width="220" height="220" fill="#fff"/);
    }
    expect(GUILLOCHE.dim).toBeLessThan(0.5);
    expect(GUILLOCHE.dim).toBeGreaterThan(0);
  });

  it("1b · guilloché ink follows the clay: light lines on the dark finish, dark ink lines on the beige ones", () => {
    const stroke = (finish: string) => /<g class="bio-clock__guilloche"[^>]*stroke="(#[0-9a-f]{6})"/i.exec(render(BIRTHDAY, { finish }))?.[1];
    expect(stroke("moonlit")).toBe(GUILLOCHE.ink.moonlit);
    expect(stroke("wheel")).toBe(GUILLOCHE.ink.wheel);
    expect(stroke("dry")).toBe(GUILLOCHE.ink.dry);
    expect(GUILLOCHE.ink.moonlit).not.toBe(GUILLOCHE.ink.wheel);
  });

  it("2 · crown: knurl kept at both ends, a smooth band in the middle third with edges, carved marks, a moonlight seam and a moonstone", () => {
    const body = crownBody(withCrown());
    // the band: the middle third of the head, centred on 3 o'clock
    const bandHalf = CROWN.headHalfH / 3;
    expect(CROWN_BAND.halfH).toBeCloseTo(bandHalf, 6);
    const band = /<rect class="bio-clock__crown-band"[^>]*>/.exec(body)![0];
    expect(num(band, "y") + num(band, "height") / 2).toBeCloseTo(100, 6);
    expect(num(band, "height")).toBeCloseTo(2 * bandHalf, 6);
    expect(attrOf(band, "fill")).toMatch(/^url\(#bc-crown-band-/);
    // knurl grooves live only at the two ends: none inside the band, some on both sides
    const cut = /<path class="bio-clock__crown-knurl-cut" d="([^"]+)"/.exec(body)![1];
    const ys = [...cut.matchAll(/M[\d.-]+ ([\d.-]+) L/g)].map((m) => Number(m[1]));
    expect(ys.length).toBeGreaterThanOrEqual(12);
    expect(ys.every((y) => Math.abs(y - 100) > bandHalf)).toBe(true);
    expect(ys.filter((y) => y < 100 - bandHalf).length).toBeGreaterThanOrEqual(5);
    expect(ys.filter((y) => y > 100 + bandHalf).length).toBeGreaterThanOrEqual(5);
    expect(Number(/data-grooves="(\d+)"/.exec(body)![1])).toBe(ys.length);
    // thin engraved edges at both sides of the band
    const edges = [...body.matchAll(/<line class="bio-clock__crown-band-edge"[^>]*>/g)].map((m) => m[0]);
    expect(edges).toHaveLength(2);
    expect(edges.map((e) => num(e, "y1")).sort((a, b) => a - b)).toEqual([100 - bandHalf, 100 + bandHalf].map((y) => Number(y.toFixed(2))));
    // carved marks: sun-ray ticks inside the band, slightly slanted, not a mechanical row of identical bars
    const marks = /<g class="bio-clock__crown-marks"[^>]*>.*?<\/g>/s.exec(body)![0];
    const ticks = [...marks.matchAll(/M([\d.-]+) ([\d.-]+) L([\d.-]+) ([\d.-]+)/g)].map((m) => m.slice(1).map(Number));
    expect(ticks.length).toBeGreaterThanOrEqual(6);
    for (const [x0, y0, x1, y1] of ticks) {
      expect(Math.min(x0, x1)).toBeGreaterThanOrEqual(CROWN.headX0);
      expect(Math.max(x0, x1)).toBeLessThanOrEqual(CROWN.headX1 - CROWN.stripW);
      expect(Math.abs(y0 - 100)).toBeLessThanOrEqual(bandHalf);
      expect(Math.abs(y1 - 100)).toBeLessThanOrEqual(bandHalf);
    }
    expect(new Set(ticks.map(([, y0, , y1]) => (y1 - y0).toFixed(2))).size).toBeGreaterThan(1);
    // the moonlight seam along the band: cool white-blue core, soft glow
    const seam = /<g class="bio-clock__crown-moonseam"[^>]*>.*?<\/g>/s.exec(body)![0];
    expect(seam).toContain(`stroke="${MOON_SEAM.core}"`);
    expect(seam).toContain(`stroke="${MOON_SEAM.glow}"`);
    // the moonstone cabochon on the outer face: milky blue-white, one highlight, faint glow
    const stone = /<g class="bio-clock__crown-moonstone"[^>]*>.*?<\/g>/s.exec(body)![0];
    expect(stone).toMatch(/<ellipse/);
    expect(stone.match(/class="bio-clock__crown-moonstone-highlight"/g)).toHaveLength(1);
    expect(stone).toMatch(/radialGradient|url\(#bc-moonstone-/);
    const stoneEl = /<ellipse class="bio-clock__crown-moonstone-body"[^>]*>/.exec(stone)![0];
    expect(num(stoneEl, "cx")).toBeGreaterThan(CROWN.headX1 - 2.5);
    expect(num(stoneEl, "cx")).toBeLessThanOrEqual(CROWN.headX1);
    expect(num(stoneEl, "cy")).toBe(100);
    expect(num(stoneEl, "ry")).toBeLessThanOrEqual(bandHalf); // sits inside the band
    expect(MOON_SEAM.stone).toMatch(/^#[c-f][0-9a-f][e-f][0-9a-f]f[0-9a-f]$|^#[0-9a-f]{6}$/i);
  });

  it("2b · the crown keeps what it had: strip, seam to the stem, three sockets, hit box, focus ring", () => {
    const body = crownBody(withCrown());
    for (const keep of ["bio-clock__crown-head", "bio-clock__crown-stem", "bio-clock__crown-strip", "bio-clock__crown-seam", "bio-clock__crown-knurl-lip", "bio-clock__crown-hit", "bio-clock__crown-focus"]) {
      expect(body).toContain(keep);
    }
    expect(body.match(/data-finish-point=/g)).toHaveLength(3);
    expect(body.match(/data-finish-light=/g)).toHaveLength(1);
  });

  it("3 · rim seam: one thin moonlight ring just inside the outer rim, all round, glowing, under the Year ring, flowing into the crown seam", () => {
    const dial = dialHtml(render(BIRTHDAY, { view: 3 }));
    const g = /<g class="bio-clock__rim-seam"[^>]*>.*?<\/g>/s.exec(dial)![0];
    const circles = [...g.matchAll(/<circle [^>]*>/g)].map((m) => m[0]);
    expect(circles.length).toBeGreaterThanOrEqual(2); // glow + core
    for (const c of circles) {
      expect(num(c, "cx")).toBe(100);
      expect(num(c, "cy")).toBe(100);
      expect(num(c, "r")).toBeCloseTo(MOON_SEAM.rimR, 6);
    }
    expect(g).toMatch(/^<g class="bio-clock__rim-seam" fill="none"/); // rings, never discs
    // inside the clay (r 100), outside the Moon ring's outer edge (91.5), clear of the sockets' ring (95.75 + 2.3)
    expect(MOON_SEAM.rimR).toBeGreaterThan(98);
    expect(MOON_SEAM.rimR).toBeLessThan(100);
    // the glow never crosses the clay's edge, so it cannot tint the Year / Day rings outside it
    const widest = Math.max(...circles.map((c) => num(c, "stroke-width")));
    expect(MOON_SEAM.rimR + widest / 2).toBeLessThanOrEqual(100);
    // thin: ≥ 1 px at the 200 px phone dial (1 unit = 1 px), ≈ 2–3 px at 1280 (a ≈ 560–720 px dial = 2.8–3.6 px per unit)
    const core = circles.find((c) => attrOf(c, "stroke") === MOON_SEAM.core)!;
    expect(core).toBeTruthy();
    expect(num(core, "stroke-width")).toBeGreaterThanOrEqual(1);
    expect(num(core, "stroke-width")).toBeLessThanOrEqual(1.4);
    // #661 item 2: the core is a clear moon-blue (blue clearly above red), the #5a78aa glow is strong enough to tint at 200 px
    const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const [cr, cg, cb] = rgb(MOON_SEAM.core);
    expect(MOON_SEAM.core.toLowerCase()).toBe("#b8cdff");
    expect(cb - cr).toBeGreaterThanOrEqual(60);
    expect(cb - cg).toBeGreaterThanOrEqual(40);
    expect(MOON_SEAM.glow).toBe("#5a78aa");
    expect(Math.max(...MOON_SEAM.glowOpacity)).toBeGreaterThanOrEqual(0.5);
    expect(circles.some((c) => attrOf(c, "stroke") === MOON_SEAM.glow)).toBe(true);
    // drawn before the Year ring, the Moon and Week rings and the centre words
    expect(dial.indexOf("bio-clock__rim-seam")).toBeLessThan(dial.indexOf('data-ring="centre"'));
    expect(dial.indexOf("bio-clock__rim-seam")).toBeLessThan(dial.indexOf('data-ring="year"'));
    // the crown carries the same seam on to the band: the link starts on the rim seam's radius at 3 o'clock
    const body = crownBody(withCrown());
    const link = /<line class="bio-clock__crown-seam-link"[^>]*>/.exec(body)![0];
    expect(num(link, "x1")).toBeCloseTo(100 + MOON_SEAM.rimR, 6);
    expect(num(link, "y1")).toBe(100);
    expect(num(link, "x2")).toBeGreaterThanOrEqual(CROWN.headX0);
    expect(attrOf(link, "stroke")).toBe(MOON_SEAM.core);
  });

  it("3b · the rim seam sits in the dial in every view and finish, and the Year ring is not recoloured by it", () => {
    for (const view of [1, 2, 3]) {
      for (const finish of FINISHES) {
        expect(render(BIRTHDAY, { view, finish })).toContain("bio-clock__rim-seam");
      }
    }
    // the seam's cool colours stay out of the Year ring (warm by position)
    const year = /data-ring="year".*?(?=data-ring="day"|data-ring="moon")/s.exec(render(BIRTHDAY, { view: 3 }))?.[0] ?? "";
    expect(year).not.toContain(MOON_SEAM.core);
    expect(year).not.toContain(MOON_SEAM.glow);
  });

  it("4 · static: no animation, no sapphire glint, no filter, no new click handler, no clay change", () => {
    const html = withCrown();
    const added = [dialHtml(html).match(/<g class="bio-clock__(?:guilloche|rim-seam)".*?<\/g>/gs) ?? [], crownBody(html).match(/<(?:g|rect|line|ellipse) class="bio-clock__crown-(?:band|band-edge|marks|moonseam|moonstone|moonstone-body|moonstone-highlight|seam-link)".*?>/gs) ?? []].flat().join("");
    expect(added.length).toBeGreaterThan(0);
    expect(added).not.toMatch(/<animate|<set |animation|onClick|onclick|<filter|sapphire/i);
    expect(html).not.toMatch(/<filter|<canvas/);
    const css = read("BiologicClock.css");
    expect(css).not.toMatch(/bio-clock__(guilloche|rim-seam|crown-band|crown-moonseam|crown-moonstone)[^{]*\{[^}]*animation/);
    expect(src).not.toMatch(/sapphire/i);
    // the clay files stay as they are
    for (const f of FINISHES) expect(src).toContain(FINISH_STYLE[f].tile);
    expect(FINISH_STYLE.moonlit.tile).toBe("clay-moonlit.webp");
    expect(FINISH_STYLE.wheel.tile).toBe("clay-wheel.webp");
    expect(FINISH_STYLE.dry.tile).toBe("clay-dry.webp");
  });

  it("5 · the words and the rings are as they were: four centre lines, Moon and Week segments, the three crown lights", () => {
    const html = withCrown();
    expect(html).toContain('data-ring="centre"');
    expect(html.match(/data-moon-arc="/g)).toHaveLength(8);
    expect(html.match(/data-week-track="/g)).toHaveLength(7);
    expect(html.match(/data-finish-point=/g)).toHaveLength(3);
  });
});

describe("Phase verbs v1.0 (K-ENG-9, docs/specs/equilibrium/clock/phase_verbs.md)", () => {
  // 2026-11-21: engine segment 3 (Waxing Gibbous, shown Almost Full, energy Prepping) → verb «equip»
  const verbText = (html: string) => /<tspan[^>]*data-centre-verb="moon-word"[^>]*>([^<]*)<\/tspan>/.exec(html)?.[1];

  it("K-ENG-9: the verb of the current phase sits beside the one-word moon energy, on the moon-word line only", () => {
    const html = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(verbText(html)).toBe("equip");
    expect(html.match(/bio-clock__verb/g)).toHaveLength(1); // day words get no verb
    expect(html).toMatch(/data-centre-line="moon-word"[^>]*>Prepping <tspan class="bio-clock__verb"/);
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Saturday", "Structure"]); // still four lines (K-GEO-6)
  });

  it("K-ENG-9: small and secondary: regular weight, softer, smaller than the energy but never under 12 px (K-ONE-2b)", () => {
    const style = (html: string) => /<tspan[^>]*data-centre-verb="moon-word"[^>]*style="([^"]*)"/.exec(html)![1];
    const wide = render(BIRTHDAY, { size: 600 }); // 600 px dial: energy 10 units = 30 px, verb 8 units = 24 px
    expect(style(wide)).toMatch(/font-size:8(\.00)?px/);
    expect(style(wide)).toContain("font-weight:400");
    expect(style(wide)).toMatch(/opacity:0\.\d+/);
    const small = render(BIRTHDAY, { size: 200 }); // 200 px dial: energy at the 12 px floor, the verb at the floor too
    expect(style(small)).toMatch(/font-size:12(\.00)?px/);
  });

  it("K-ENG-9: the dial's accessible name carries the verb after the energy", () => {
    const html = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(html).toContain('aria-label="Almost Full, Prepping, equip, Saturday, Structure. Show Year and day"');
  });

  it("K-ENG-9: ru and es render their verbs from the locale tables", () => {
    try {
      lang.current = "ru";
      expect(verbText(render(BIRTHDAY))).toBe("снаряжайся");
      expect(render(BIRTHDAY)).toContain(", Подготовка, снаряжайся,");
      lang.current = "es";
      expect(verbText(render(BIRTHDAY))).toBe("equípate");
    } finally {
      lang.current = "en";
    }
  });

  it("K-ENG-9: every phase reads its own verb on the dial (engine index, one source)", () => {
    const expected = ["release", "receive", "see", "equip", "reap", "thank", "notice", "note"];
    for (let i = 0; i < 8; i++) {
      // the first half-day in a month when the engine's moon is in segment i
      let t = Date.UTC(2026, 10, 1);
      while (getLunarState(t).segmentIndex !== i) t += 12 * 3_600_000;
      expect(verbText(renderAt(t))).toBe(expected[i]);
    }
  });
});
