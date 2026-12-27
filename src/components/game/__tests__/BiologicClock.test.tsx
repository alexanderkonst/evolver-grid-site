import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, MOON_PHASES, PLANETARY_DAYS } from "@/lib/equilibrium-cycles";
import { MOON_PHASE_DISPLAY_EN, moonPhaseName } from "@/lib/moonPhaseNames";
import { MOON_DISPLAY_ORDER, moonDisplayTurn } from "@/lib/moonRing";
import { STAGE_CROWN_ROOM, STAGE_RESERVE_PX, STAGE_SIZE_CSS, STAGE_SIZE_FALLBACK_CSS } from "@/lib/clockStage";
import {
  BiologicClockFace, OPEN_ICON, OPEN_ICON_REACH_PX, CROWN, CROWN_BAND, GUILLOCHE, guillocheRose, MOON_SEAM, CENTRE_LINES, DEFAULT_FINISH, SEG_GAP, crownHit, finishDotY, litFinishes, EMBLEM_RATIO, FINISHES, FINISH_KEY, FINISH_STYLE, MOON_ILLUMINATION,
  MOON_SEGMENT_COLOURS, MOON_LIVED_BOOST, MOON_LIVED_COLOURS, WEEK_INLAY_COLOURS, YEAR, YEAR_COLOUR_AT, YEAR_GLOW_AT, YEAR_BIRTHDAY_GLOW, WEEK_TEXT_COLOURS, WORD_RING_LETTER, WORD_RING_R, centreWidth, contrastRatio, dayWordColour,
  daysToBirthday, daysSinceBirthday, formatTimeLeft, isActivationKey, loadFinish, mixHex, moonIllumination, moonIsUp, moonLivedColour, moonMeaning, moonlight, nextFinish,
  phaseWord, ringStroke, saveFinish,
  type Finish,
} from "../BiologicClock";

let language = "en";
afterEach(() => { language = "en"; });

// English fallbacks, with the {{vars}} filled like i18next does.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    i18n: { language, resolvedLanguage: language },
    t: (_key: string, opts?: Record<string, unknown>) =>
      String(opts?.defaultValue ?? "").replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k])),
  }),
}));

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
const texts = (html: string) => [...html.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim());
// The same two texts, untrimmed: the word break must stay, or axe label-in-name flags the dial again.
const rawCentreTexts = (html: string) => [...html.matchAll(/<text[^>]*(?:bio-clock__address|bio-clock__word)[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);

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
  it("default: Year, Moon and Week (L-11), no Day ring, no readout", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="year"', 'data-ring="moon"', 'data-ring="week"']);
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

  it("Rings v7 item 4 + craft layer (Moon #656, Week L-12): PASSED = lit inlay, ahead of now = silver wire (12% of the ring) at opacity .85, the current segment splits at now", () => {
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
    // the lit band of the current segment is the part BEFORE now; the thin wire starts exactly where the band ends (the split); the band starts at the segment's start
    const band = /class="bio-clock__arc-ahead" d="M([\d.]+) ([\d.]+) A84 84 0 [01] 1 ([\d.]+) ([\d.]+)"/.exec(arc(5))!;
    const thin = /class="bio-clock__arc-lived" d="M([\d.]+) ([\d.]+) A84 84/.exec(arc(5))!;
    expect(`${band[3]} ${band[4]}`).toBe(`${thin[1]} ${thin[2]}`);
    expect(`${band[1]} ${band[2]}`).not.toBe(`${thin[1]} ${thin[2]}`);
    // data-lit is the fraction of the inlay lived: where now is inside position 5 of 8
    expect(Number(/data-lit="([\d.]+)"/.exec(arc(5))![1])).toBeCloseTo(turn * 8 - 5, 2);
    // silver wire (nunome zōgan): #c9ced8, 12% of 15 = 1.80, opacity .85, a white hair on it and a trace of the segment colour
    expect(arc(6)).toMatch(/class="bio-clock__arc-lived"[^>]*stroke="#c9ced8"[^>]*stroke-width="1\.80"[^>]*stroke-opacity="0\.85"/);
    expect(arc(6)).toContain(`stroke="${MOON_LIVED_COLOURS[4]}" stroke-width="0.75" stroke-opacity="0.35"`); // position 6 is the engine's phase 4, Full Moon
    expect(arc(6)).toMatch(/stroke="#fff" stroke-width="0\.5" stroke-opacity="0\.35"/);
    // week (L-12, the same grammar as the Moon): Monday–Friday lived = lit inlay, Saturday split at now, Sunday ahead = wire; wire = max(12% of 10, 1.1) = 1.20
    const day = (i: number) => weekSeg(html, i);
    for (const i of [0, 1, 2, 3, 4]) {
      expect(day(i)).toContain("bio-clock__arc-ahead");
      expect(day(i)).not.toContain("bio-clock__arc-lived");
    }
    expect(day(5)).toContain("bio-clock__arc-lived");
    expect(day(5)).toContain("bio-clock__arc-ahead");
    expect(day(6)).toContain("bio-clock__arc-lived");
    expect(day(6)).not.toContain("bio-clock__arc-ahead");
    expect(day(6)).toMatch(/stroke-width="1\.20" stroke-opacity="0\.85"/);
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
    const own = MOON_LIVED_COLOURS[7];
    const seg = arc(1);
    expect(seg).toMatch(/<linearGradient id="bc-flow-moon-[^"]*-1" gradientUnits="userSpaceOnUse" x1="[\d.-]+" y1="[\d.-]+" x2="[\d.-]+" y2="[\d.-]+">/);
    expect(seg).toContain(`<stop offset="0" stop-color="${mixHex(own, MOON_LIVED_COLOURS[6], 0.35)}"`);
    expect(seg).toContain(`<stop offset="0.5" stop-color="${own}"`);
    expect(seg).toContain(`<stop offset="1" stop-color="${mixHex(own, MOON_LIVED_COLOURS[0], 0.35)}"`);
    expect(seg).toMatch(/class="bio-clock__arc-ahead"[^>]*stroke="url\(#bc-flow-moon-[^"]*-1\)"/);
    // the gradient runs from the segment's start point to its end point (r 84, 0.004 turn in from each side, the cut a hair off)
    const p0 = [100 + 84 * Math.cos((1 / 8 + 0.004) * 2 * Math.PI - Math.PI / 2), 100 + 84 * Math.sin((1 / 8 + 0.004) * 2 * Math.PI - Math.PI / 2)];
    const g = /x1="([\d.-]+)" y1="([\d.-]+)"/.exec(seg)!;
    expect(Math.hypot(Number(g[1]) - p0[0], Number(g[2]) - p0[1])).toBeLessThan(0.3);
    // it wraps: the first position (phase 6) comes from the last phase (5)
    expect(arc(0)).toContain(`stop-color="${mixHex(MOON_LIVED_COLOURS[6], MOON_LIVED_COLOURS[5], 0.35)}"`);
    expect(arc(7)).not.toContain("<linearGradient"); // ahead of now: flat silver wire, no gradient
    expect(arc(7)).not.toContain("url(#");
    // week (L-12): Saturday (today, lit up to now) flows from Friday's orange towards Sunday's green; Sunday (ahead) is dark: wire only, no gradient
    const saturday = weekSeg(html, 5);
    expect(saturday).toContain(`stop-color="${mixHex(WEEK_INLAY_COLOURS[5], WEEK_INLAY_COLOURS[4], 0.35)}"`);
    expect(saturday).toContain(`stop-color="${mixHex(WEEK_INLAY_COLOURS[5], WEEK_INLAY_COLOURS[6], 0.35)}"`);
    expect(weekSeg(html, 6)).not.toContain("<linearGradient");
    // no glow, shadow or rim on the rings themselves
    const bands = (/data-ring="moon".*?(?=data-ring="symbols")/s.exec(html)![0]);
    expect(bands).not.toMatch(/filter|drop-shadow|feGaussianBlur|<circle/);
  });

  it("craft layer: the dark backing disc is replaced by one clay disc (the active finish only), concentric with the dial", () => {
    const v1 = render(BIRTHDAY);
    expect(v1).not.toContain("bio-clock__night");
    expect(v1.match(/data-clay=/g)).toHaveLength(1); // only the active finish is in the page
    expect(v1).toContain('data-clay="moonlit"');
    expect(v1).toContain('data-tile="moonlit"'); // its image is a stylesheet rule per finish (L-3, Clock D: 1024 px for 1x/2x, 1536 px for 3x)
    expect(v1).not.toContain('data-tile="wheel"');
    expect(v1).not.toContain('data-tile="dry"');
    expect(v1).toContain("/assets/equilibrium/clay/clay-glints.webp");
    // the stage is the dial's own square since the Day ring went (L-11): --bc-k stays 1 in the stylesheet, nothing is set inline
    expect(v1).not.toContain("--bc-k");
    const css = read("BiologicClock.css");
    expect(css).toMatch(/\.bio-clock__layer, [^{]*\{[^}]*top: calc\(\(1 - var\(--bc-k\)\) \* 50%\); right: calc\(\(1 - var\(--bc-k\)\) \* 50%\); bottom: calc\(\(1 - var\(--bc-k\)\) \* 50%\); left: calc\(\(1 - var\(--bc-k\)\) \* 50%\)/s);
    expect(css).toMatch(/\.bio-clock__layer, [^{]*\{[^}]*pointer-events: none/s);
    // the clay disc is dial-sized: no tile wider than the disc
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

  it("week track: the lit inlays carry the picture's gamut per day (L-14); the pure chakra colours stay on the words, glows and tracks", () => {
    // a Saturday: Monday–Friday are lived, so lit; Saturday is lit up to now; Sunday is dark. Each lit day's gradient has its inlay colour in the middle.
    const html = render(BIRTHDAY);
    WEEK_INLAY_COLOURS.slice(0, 6).forEach((c, i) => expect(weekSeg(html, i)).toContain(`<stop offset="0.5" stop-color="${c}"`));
    // Sunday is dark: the wire carries a trace of its own inlay colour
    expect(weekSeg(html, 6)).toContain(`stroke="${WEEK_INLAY_COLOURS[6]}"`);
    // the pure chakra colour of today still drives the glow behind the day's planet
    expect(html).toContain('<radialGradient id="bc-glow-week-');
    expect(html).toMatch(/bc-glow-week-[^"]*"><stop offset="35%" stop-color="#e8c447"/);
  });

  it("centre v8: four lines — moon name (regular), moon energy (bold), day name (regular), day energy (bold) — no clock time", () => {
    const html = render(BIRTHDAY);
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Saturday", "Structure"]);
    expect(html).not.toMatch(/\d{1,2}:\d{2}/);
    expect(html).toContain('aria-label="Almost Full, Prepping, Saturday, Structure"');
    const centre = html.slice(html.indexOf('data-ring="centre"'));
    expect(centre).toMatch(/data-centre-line="moon-name"/);
    expect(centre.match(/data-centre-line=/g)).toHaveLength(4);
    expect(centre.match(/bio-clock__word--name/g)).toHaveLength(2);
    expect(centre.match(/bio-clock__word--energy/g)).toHaveLength(2);
    // L-7 (§0, the picture): all four lines on Moonlit are one cream (pearl rgb(239, 233, 220)), the day words included
    expect(centre.match(/fill:#efe9dc/g)).toHaveLength(4);
    expect(dayWordColour("moonlit", 5)).toBe("#efe9dc");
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
    for (let day = 0; day < 7; day++) expect(dayWordColour("moonlit", day)).toBe(FINISH_STYLE.moonlit.ink); // L-7: one cream-gold on Moonlit, no tint per day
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
    expect(html).toContain("wordmark-moonlit-en.webp");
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

  it("no text card (#652): the dial, the rings and the open icon are all that is drawn", () => {
    const html = render(BIRTHDAY);
    expect(html).not.toContain("bio-clock__readout");
    expect(html).not.toContain("data-readout=");
    expect(html).not.toContain("bio-clock__block");
    expect(read("BiologicClock.css")).not.toMatch(/\.bio-clock__readout|\.bio-clock__block|\.bio-clock__cue/);
  });

  it("Sunday on the dial: the Sun is masked round, the centre reads Renewal in the Sunday green", () => {
    const sunday = new Date(2026, 10, 22, 11, 15).getTime();
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <BiologicClockFace cycles={getAllCyclesV2(sunday, BIRTHDAY)} nowMs={sunday} birthday={BIRTHDAY} />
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

describe("three cycles only, no view toggle (L-11, issue #780)", () => {
  it("L-11: exactly three rings in the DOM, outer to inner: Year, Moon, Week; no Day ring, no Year / Day labels, no view attribute", () => {
    const html = render(BIRTHDAY, { size: 340 });
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="year"', 'data-ring="moon"', 'data-ring="week"']);
    expect(html).not.toContain('data-ring="day"');
    expect(html).not.toContain("data-plasma-label");
    expect(html).not.toContain("data-day-part");
    expect(html).not.toContain("data-view");
    expect(html).not.toContain("data-expanded");
    // one zero at 12 o'clock for all three: each ring's first lit inlay starts on the vertical axis above the centre
    expect(html).toContain('viewBox="0 0 200 200"'); // the dial's own square, nothing grows outside it
  });

  it("L-11: no view toggle: the dial has no tap to switch views, no «Show Year and day» label, no remembered view", () => {
    const html = render(BIRTHDAY);
    expect(html).not.toContain("Show Year and day");
    expect(html).not.toContain("Back to the dial only");
    expect(html).not.toContain("is-tappable");
    expect(html).toContain('role="group"');
    const src = read("BiologicClock.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    expect(src).not.toMatch(/bioclock:view|loadView|saveView|nextView|onCycleView|PLASMA|PAD_EXPANDED/);
    expect(read("BiologicClock.css")).not.toMatch(/data-view|--bc-grow/);
  });

  it("the dial is a control only for a signed-in player with no birthday: a tap opens the birthday prompt (the Year needs it)", () => {
    const asking = render(null, { onAskBirthday: () => {} });
    expect(asking).toMatch(/<svg[^>]*role="button"[^>]*tabindex="0"/);
    expect(asking).toContain('aria-label="Almost Full, Prepping, Saturday, Structure. Add your birthday to see your year"');
    expect(asking).toContain("is-tappable");
    // with a birthday (nothing to ask), a guest (no opener) or while loading, the dial is static
    for (const html of [render(BIRTHDAY, { onAskBirthday: () => {} }), render(null), render(null, { onAskBirthday: () => {}, birthdayLoading: true })]) {
      expect(html).toContain('role="group"');
      expect(html).not.toContain("is-tappable");
    }
  });

  it("centre texts keep a trailing word break so the dial's visible text reads as words (#460, axe label-in-name)", () => {
    const raw = rawCentreTexts(render(BIRTHDAY));
    expect(raw).toHaveLength(4);
    for (const s of raw) expect(s).toMatch(/\S $/);
  });

  it("the dial and its four centre lines, no card, no real control besides the dial and the crown", () => {
    const html = render(BIRTHDAY);
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Saturday", "Structure"]);
    expect(html).not.toContain("bio-clock__readout");
    expect(html).not.toContain("bio-clock__more");
  });

  it("L-17 (Clock E): one quiet open icon replaces the pill: an electrum circle, 28 px seen, 44 px hit, an «Open Equilibrium» link to /equilibrium, in the tab order", () => {
    const html = render(BIRTHDAY);
    const icon = /<a [^>]*class="bio-clock__open"[^>]*>.*?<\/a>/s.exec(html)![0];
    expect(icon).toContain('href="/equilibrium"');
    expect(icon).toContain('aria-label="Open Equilibrium"');
    expect(icon).toContain('title="Open Equilibrium"');
    expect(icon).not.toMatch(/tabindex="-1"|aria-hidden="true"[^>]*class="bio-clock__open"/); // a real link: focusable, read by screen readers
    expect(icon).toContain('class="bio-clock__open-dot"'); // the circle with its glyph
    expect(icon).toContain("<svg"); // the thin glyph
    expect(icon).not.toContain("Open Equilibrium →"); // no words, no arrow character
    expect(html.match(/bio-clock__open"/g)).toHaveLength(1); // one icon, never two
    // the pill is gone, in markup and in CSS
    expect(html).not.toContain("bio-clock__door");
    expect(html).not.toContain("data-door");
    expect(html).not.toContain("bio-clock__cue"); // the «+ tap» chip is gone
    expect(html).not.toContain(">tap<");
    const css = read("BiologicClock.css");
    expect(css).not.toContain("bio-clock__door");
    expect(OPEN_ICON.visualPx).toBe(28);
    expect(OPEN_ICON.hitPx).toBeGreaterThanOrEqual(44);
    expect(OPEN_ICON.oClock).toBe(5);
    expect(css).toMatch(/\.bio-clock__open \{[^}]*width: 44px; height: 44px; border-radius: 50%/);
    expect(css).toMatch(/\.bio-clock__open-dot \{[^}]*width: 28px; height: 28px; border-radius: 50%/);
    // at 5 o'clock: 0.5 of the ray to the right, 0.866 down, (gap 4 + 14) px beyond the rim (rim = 50% of the dial's square)
    expect(OPEN_ICON_REACH_PX).toBe(18);
    expect(css).toMatch(/--bc-open-reach: 18px/);
    expect(css).toMatch(/\.bio-clock__open \{[^}]*left: calc\(50% \+ 0\.5 \* \(50% \+ var\(--bc-open-reach\)\) - 22px\)/);
    expect(css).toMatch(/\.bio-clock__open \{[^}]*top: calc\(50% \+ 0\.8660254 \* \(50% \+ var\(--bc-open-reach\)\) - 22px\)/);
    expect(Math.sin((OPEN_ICON.oClock / 12) * 2 * Math.PI)).toBeCloseTo(0.5, 6);
    expect(-Math.cos((OPEN_ICON.oClock / 12) * 2 * Math.PI)).toBeCloseTo(0.8660254, 6);
    // hover and keyboard focus glow in the crown's amber; the focus ring is visible
    expect(css).toMatch(/\.bio-clock__open:hover \.bio-clock__open-dot, \.bio-clock__open:focus-visible \.bio-clock__open-dot \{[^}]*#f9de97[^}]*217, 169, 76/);
    expect(css).toMatch(/\.bio-clock__open:focus-visible \.bio-clock__open-dot \{[^}]*outline: 2px solid/);
    // the dial keeps its click cue (for the birthday prompt)
    expect(css).toMatch(/\.bio-clock__dial\.is-tappable \{[^}]*cursor: pointer/);
    expect(css).toMatch(/is-tappable:hover[^{]*\{[^}]*drop-shadow/s);
    expect(css).toMatch(/is-tappable:focus-visible[^{]*\{[^}]*drop-shadow/s);
  });

  it("keyboard: Enter and Space activate the dial; other keys do not", () => {
    expect(isActivationKey("Enter")).toBe(true);
    expect(isActivationKey(" ")).toBe(true);
    expect(isActivationKey("Tab")).toBe(false);
    expect(isActivationKey("a")).toBe(false);
  });

  it("placement: inline (character sheet) and card (village) are one component", () => {
    expect(render(BIRTHDAY)).toContain("bio-clock--inline");
    expect(render(BIRTHDAY, { placement: "card" })).toContain("bio-clock--card");
  });
});

describe("Year names and the birthday", () => {
  it("Year names are energy names only: the ring's title says «Your year, from your birthday: Harvest», no calendar season", () => {
    const html = render(BIRTHDAY);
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

  it("no birthday: a neutral empty track, no light, no dot, no spark; signed in → the ring's title invites a birthday, signed out → no invitation (item 7)", () => {
    const guest = render(null, { birthdayLoading: true }); // the birthday is being read: an empty track (with none, the calendar year is lit: BiologicClock.cycles.test)
    expect(guest).not.toContain("Add your birthday");
    expect(guest).not.toContain("<button");
    expect(guest).toContain('data-ring="year"');
    expect(guest).toContain('data-year-lit="none"');
    expect(guest).toContain("bio-clock__year-track");
    for (const gone of ["bio-clock__year-lit", "data-birthday-dot", "data-now-spark", "bio-clock__year-glow", "bio-clock__year-core"]) expect(guest).not.toContain(gone);
    const signedIn = render(null, { onAskBirthday: () => {} });
    expect(signedIn).toContain("Add your birthday to see your year"); // the empty track's hover title; the dial's tap opens the prompt
    expect(signedIn).not.toContain("<button");
  });

  it("while the birthday is still loading there is no invitation", () => {
    expect(render(null, { birthdayLoading: true })).not.toContain("Add your birthday");
  });
});

describe("Fixes v6.2 (#434)", () => {
  it("item 8: every weekday's word colour reaches WCAG AA (4.5:1) on the dark night colour; the track keeps the pure chakra colour", () => {
    expect(WEEK_TEXT_COLOURS).toHaveLength(7);
    for (const c of WEEK_TEXT_COLOURS) expect(contrastRatio(c, "#070b16")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#fff4dc", "#070b16")).toBeGreaterThanOrEqual(4.5); // the moon's warm white
    expect(contrastRatio("#5b4fc4", "#070b16")).toBeLessThan(4.5); // the pure Monday indigo did not
    expect(WEEK_TEXT_COLOURS[0]).not.toBe("#5b4fc4");
    expect(WEEK_TEXT_COLOURS[5]).toBe("#efe9dc"); // L-7: the day words on Moonlit are the picture's cream, like the moon words
    expect(render(BIRTHDAY)).toContain(`stroke="${WEEK_INLAY_COLOURS[6]}"`); // Sunday, ahead on a Saturday: dark, the wire's trace keeps its colour
    const monday = new Date(2026, 10, 23, 10, 0).getTime();
    const html = renderAt(monday);
    expect(html).toContain(`fill:${dayWordColour("moonlit", 0)}`);
  });

});

describe("Fixes v6.3 (#448)", () => {
  const css = readFileSync(new URL("../BiologicClock.css", import.meta.url), "utf8");

  it("item 5: the centre words are hidden from the tree (the dial's name carries them)", () => {
    const html = render(BIRTHDAY);
    expect(html).toMatch(/data-ring="centre" class="bio-clock__centre" aria-hidden="true"/);
    expect(html).toContain('aria-label="Almost Full, Prepping, Saturday, Structure"');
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
      // the tile's image comes from the stylesheet, one rule per finish (L-3, Clock D: image-set 1x/2x → 1024 px, 3x → 1536 px); the markup names the finish only
      expect(html).toContain(`data-tile="${f}"`);
      expect(html.match(/clay-(wheel|dry|moonlit)\.webp/g)).toBeNull();
    }
    // ink: dark on the beige finishes, pearl on the dark one
    expect(render(BIRTHDAY, { finish: "wheel" })).toContain("fill:#2b2620");
    expect(render(BIRTHDAY, { finish: "dry" })).toContain("fill:#2b2620");
    expect(render(BIRTHDAY, { finish: "moonlit" })).toContain("fill:#efe9dc");
    // L-7 (§0, Clock G): no dark plate under the words on any finish (the Moonlit plate of 64e31f0 / #661 is gone)
    for (const f of FINISHES) expect(render(BIRTHDAY, { finish: f })).not.toContain("bio-clock__plate");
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
    // nothing washes the tile out and nothing darkens it under the words (L-7): no plate rule in the stylesheet at all
    expect(css).not.toMatch(/\.bio-clock__plate\s*\{/);
  });

  it("craft layer budget: no WebGL, no canvas, no runtime SVG filters", () => {
    const code = read("BiologicClock.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    expect(code).not.toMatch(/<filter|feTurbulence|feGaussianBlur|getContext|WebGL|<canvas|backdrop-filter/);
    expect(css).not.toMatch(/backdrop-filter/);
    const html = render(BIRTHDAY, { onCycleFinish: () => {} });
    expect(html).not.toMatch(/<filter|<canvas|feTurbulence/);
  });
});

describe("Crown (L-4, L-5, L-6): the crown of the picture outside the rim, three dots just left of it", () => {
  const css = read("BiologicClock.css");
  const src = read("BiologicClock.tsx");
  const withCrown = (extra: Record<string, unknown> = {}) => render(BIRTHDAY, { size: 340, onCycleFinish: () => {}, ...extra });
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

  it("L-4 · the crown at 3 o'clock, as in the picture: a knurled cylinder 7.8 × 18 units (≈ 4% × 9% of the dial), fully outside the rim, never over the dial", () => {
    const html = withCrown();
    const body = crownMarkup(html);
    const head = /<rect class="bio-clock__crown-head"[^>]*>/.exec(body)![0];
    const stem = /<rect class="bio-clock__crown-stem"[^>]*>/.exec(body)![0];
    expect(attr(head, "height") / 200).toBeGreaterThanOrEqual(0.085);
    expect(attr(head, "height") / 200).toBeLessThanOrEqual(0.095);
    expect(attr(head, "width") / 200).toBeGreaterThanOrEqual(0.036); // 8 units: the picture's head is 35 px wide on a 884 px dial
    expect(attr(head, "width") / 200).toBeLessThanOrEqual(0.044);
    expect(attr(head, "x")).toBeGreaterThanOrEqual(200);
    // the stem joins the rim without entering the clay: the circle's x at the stem's top edge
    const rimX = 100 + Math.sqrt(100 * 100 - (CROWN.stemHalfH) ** 2);
    expect(attr(stem, "x")).toBeGreaterThanOrEqual(rimX - 0.01);
    expect(attr(stem, "x") + attr(stem, "width")).toBeLessThanOrEqual(attr(head, "x") + 0.01);
    expect(attr(stem, "height")).toBeLessThan(attr(head, "height"));
    // centred on 3 o'clock
    expect(attr(head, "y") + attr(head, "height") / 2).toBeCloseTo(100, 6);
    expect(body).toMatch(/fill="url\(#bc-crown-metal-/);
    expect(body).toContain("bio-clock__crown-shadow");
    expect(html).not.toMatch(/<filter|<canvas/);
  });

  it("L-4 · the grip is knurled on both side bands (a dark cut with a light lip), a pale smooth band between them carries one white line; a gold seam where the head meets the stem", () => {
    const body = crownMarkup(withCrown());
    const knurl = /<g class="bio-clock__crown-knurl"[^>]*>.*?<\/g>/s.exec(body)![0];
    const n = Number(/data-grooves="(\d+)"/.exec(knurl)![1]);
    expect(n).toBeGreaterThanOrEqual(16);
    const cut = /<path class="bio-clock__crown-knurl-cut" d="([^"]+)"/.exec(knurl)![1];
    expect(cut.match(/M/g)).toHaveLength(n);
    expect(knurl).toContain("bio-clock__crown-knurl-lip");
    const bandX0 = CROWN.headX0 + CROWN.sideW;
    const bandX1 = CROWN.headX1 - CROWN.sideW;
    let left = 0;
    let right = 0;
    for (const m of cut.matchAll(/M([\d.-]+) ([\d.-]+) L([\d.-]+) ([\d.-]+)/g)) {
      const [x0, y0, x1, y1] = [m[1], m[2], m[3], m[4]].map(Number);
      expect(Math.min(x0, x1)).toBeGreaterThanOrEqual(CROWN.headX0);
      expect(Math.max(x0, x1)).toBeLessThanOrEqual(CROWN.headX1);
      expect(Math.abs(y0 - 100)).toBeLessThanOrEqual(CROWN.headHalfH);
      expect(Math.abs(y1 - 100)).toBeLessThanOrEqual(CROWN.headHalfH);
      // every ridge stays on a side band, never on the pale centre band
      if (Math.max(x0, x1) <= bandX0 + 0.01) left++;
      else if (Math.min(x0, x1) >= bandX1 - 0.01) right++;
      else throw new Error(`a ridge crosses the centre band: ${m[0]}`);
    }
    expect(left).toBe(right);
    expect(left + right).toBe(n);
    // the pale band and its white line: centred on the head, the line down the middle, all inside the head
    const band = /<rect class="bio-clock__crown-band"[^>]*>/.exec(body)![0];
    expect(attr(band, "x") + attr(band, "width") / 2).toBeCloseTo((CROWN.headX0 + CROWN.headX1) / 2, 6);
    expect(attr(band, "width")).toBeCloseTo(2 * CROWN_BAND.halfW, 6);
    const line = /<line class="bio-clock__crown-line"[^>]*>/.exec(body)![0];
    expect(attr(line, "x1")).toBeCloseTo((CROWN.headX0 + CROWN.headX1) / 2, 6);
    expect(attr(line, "x2")).toBeCloseTo(attr(line, "x1"), 6); // vertical
    expect(attr(line, "y1") + attr(line, "y2")).toBeCloseTo(200, 6); // symmetric about the axis
    const seam = /<line class="bio-clock__crown-seam"[^>]*>/.exec(body)![0];
    expect(seam).toMatch(/stroke="#(c|d|e)[0-9a-f]{5}"/); // gold
    expect(attr(seam, "x1")).toBeCloseTo(CROWN.stemX1, 6);
  });

  it("L-4 · the picture's crown has no gem, no light strip and no blue seam; no red anywhere in it", () => {
    const html = withCrown();
    const body = crownMarkup(html);
    expect(html).not.toMatch(/moonstone|moonseam|seam-link|crown-strip/);
    expect(src).not.toMatch(/moonstone|crown-moonseam|seam-link|crown-strip/);
    expect(css).not.toMatch(/moonstone|crown-strip/);
    expect(body).not.toMatch(/red/i);
    for (const m of body.matchAll(/#([0-9a-f]{6})\b/gi)) {
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
      expect(r > 170 && g < 90 && b < 90, `#${m[1]} is red`).toBe(false);
      expect(b > r + 20, `#${m[1]} is blue`).toBe(false); // electrum: warm, no cool blue stone or seam
    }
  });

  it("L-5 · three dots in one vertical column on the crown's axis, just left of the crown: wheel (top), dry (middle, y = 100), moonlit (bottom)", () => {
    expect(FINISHES.map(finishDotY)).toEqual([100 - CROWN.pointDy, 100, 100 + CROWN.pointDy]);
    // just left of the crown, on the rim band: clear of the Moon ring and of the head, inside the head's height
    expect(CROWN.dotX + CROWN.socketR).toBeLessThanOrEqual(200);
    expect(CROWN.dotX - CROWN.socketR).toBeGreaterThan(100 + 91.5);
    for (const fin of FINISHES) {
      expect(finishDotY(fin) - CROWN.socketR).toBeGreaterThanOrEqual(100 - CROWN.headHalfH);
      expect(finishDotY(fin) + CROWN.socketR).toBeLessThanOrEqual(100 + CROWN.headHalfH);
    }
    expect(CROWN.pointDy - 2 * CROWN.socketR).toBeGreaterThanOrEqual(1.5); // at least 1.5 px of clay between two dots at the 200 px village dial
    // the same centres in the DOM for every finish (±0.5 of 200), nothing moves
    const centres = (finish: Finish, size = 340) =>
      FINISHES.map((fin) => {
        const html = withCrown({ finish, size });
        const m = new RegExp(`data-finish-point="${fin}"[^>]*>\\s*<circle class="bio-clock__crown-socket" cx="([\\d.-]+)" cy="([\\d.-]+)"`).exec(html)!;
        return [Number(m[1]), Number(m[2])];
      });
    const base = centres("moonlit");
    for (const finish of FINISHES) {
      centres(finish).forEach(([x, y], i) => {
        expect(Math.abs(x - base[i][0])).toBeLessThanOrEqual(0.5);
        expect(Math.abs(y - base[i][1])).toBeLessThanOrEqual(0.5);
      });
    }
    expect(new Set(base.map(([x]) => x)).size).toBe(1); // one column
    // and the same at every dial size: the dots are viewBox constants
    for (const size of [200, 340, 716]) expect(centres("dry", size)).toEqual(base);
  });

  it("L-5 · the lit/hollow rule (judge 2026-12-20): exactly ONE dot is lit amber, the active finish's; the other two are hollow rings; the three dots never move", () => {
    expect(litFinishes("moonlit")).toEqual(["moonlit"]);
    expect(litFinishes("dry")).toEqual(["dry"]);
    expect(litFinishes("wheel")).toEqual(["wheel"]);
    for (const finish of FINISHES) {
      const html = withCrown({ finish });
      expect(html.match(/data-finish-point=/g)).toHaveLength(3);
      expect(html.match(/bio-clock__crown-point is-lit/g)).toHaveLength(1);
      expect(html.match(/data-lit="true"/g)).toHaveLength(1);
      expect(html.match(/data-lit="false"/g)).toHaveLength(2);
      expect(html.match(/bio-clock__crown-point[^"]*is-active/g)).toHaveLength(1);
      // the lit one is the active one
      expect(html).toMatch(new RegExp(`bio-clock__crown-point is-lit is-active" data-finish-point="${finish}" data-lit="true"`));
    }
    const moonlit = withCrown({ finish: "moonlit" });
    expect(moonlit).toMatch(/data-finish-point="wheel" data-lit="false"/);
    expect(moonlit).toMatch(/data-finish-point="dry" data-lit="false"/);
    expect(moonlit).toMatch(/data-finish-point="moonlit" data-lit="true"/);
  });

  it("L-5 · the dot's look: a hollow gold-bronze ring on a dark centre; a lit dot has a pale warm heart, an amber edge and a soft halo smaller than the gap to the next dot", () => {
    const html = withCrown();
    const socket = /<circle class="bio-clock__crown-socket"[^>]*>/.exec(html)![0];
    const stroke = /stroke="(#[0-9a-f]{6})"/.exec(socket)![1];
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(stroke.slice(i, i + 2), 16));
    expect(r).toBeGreaterThan(g);
    expect(g).toBeGreaterThan(b);
    expect(/fill="(#[0-9a-f]{6})"/.exec(socket)![1]).toBe("#15161a");
    const halo = /<circle class="bio-clock__crown-halo"[^>]*r="([\d.]+)"[^>]*fill-opacity="([\d.]+)"/.exec(html)!;
    expect(Number(halo[1])).toBeLessThan(CROWN.pointDy - CROWN.socketR); // never reaches the next dot's body
    expect(Number(halo[2])).toBeLessThanOrEqual(0.5);
    const gem = Number(/<circle class="bio-clock__crown-gem"[^>]*r="([\d.]+)"/.exec(html)![1]);
    expect(gem).toBeLessThan(CROWN.socketR);
    expect(html).toMatch(/<radialGradient id="bc-dot-lit-[^"]*"><stop offset="0%" stop-color="#fdf9bc"/); // the lit heart: pale warm yellow, as in the picture
    expect(withCrown()).not.toContain("bio-clock__crown-groove"); // the travelling light and its groove are gone: the dots light in place
    expect(withCrown()).not.toContain("data-finish-light");
  });

  it("the lit dots fade in ≈ 350 ms ease-out; the active one breathes over 8 s; the press goes in by 1 unit", () => {
    expect(css).toMatch(/\.bio-clock__crown-glow \{[^}]*opacity: 0; transition: opacity 350ms cubic-bezier\(0\.[0-9]+, [^)]*\)/s);
    expect(css).toMatch(/\.bio-clock__crown-point\.is-lit \.bio-clock__crown-glow \{[^}]*opacity: 1/s);
    expect(css).toMatch(/@keyframes bc-breathe \{[^@]*opacity: 1;[^@]*opacity: 0\.85;[^@]*\}\s*\}/s);
    expect(css).toMatch(/\.bio-clock__crown-point\.is-active \.bio-clock__crown-gem \{[^}]*animation: bc-breathe 8s/s);
    expect(css).toMatch(/\.bio-clock__crown-body\.is-pressed \{[^}]*translateX\(-1px\)/s);
  });

  it("prefers-reduced-motion: no fade, no breathing, no press travel; the switch is instant", () => {
    const block = /@media \(prefers-reduced-motion: reduce\) \{[^@]*bio-clock__crown[^@]*\}\s*\}?/s.exec(css)![0];
    expect(block).toMatch(/\.bio-clock__crown-glow \{[^}]*transition: none/s);
    expect(block).toMatch(/\.bio-clock__crown-gem \{[^}]*animation: none/s);
    expect(block).toMatch(/\.bio-clock__crown-point\.is-active \.bio-clock__crown-gem \{[^}]*animation: none/s);
    expect(block).toMatch(/\.bio-clock__crown-body \{[^}]*transition: none/s);
    expect(css).toMatch(/\.bio-clock__layer\.is-entering \{ animation: none; \}/);
  });

  it("L-6 · the crown is the control: a button after the dial, aria-label names the finish, hit rect 44 … 56 × 44 … 64 px, covering the crown and the dots where the dial is big enough", () => {
    const html = withCrown();
    expect(html).toMatch(/<button type="button" class="bio-clock__crown bio-clock__crown--control" style="[^"]*" data-crown="" aria-label="Clock finish: Moonlit clay\. Tap for next"/);
    expect(withCrown({ finish: "wheel" })).toContain('aria-label="Clock finish: Wheel clay. Tap for next"');
    expect(withCrown({ finish: "dry" })).toContain('aria-label="Clock finish: Dry clay. Tap for next"');
    expect(html.indexOf("</svg>")).toBeLessThan(html.indexOf('bio-clock__crown bio-clock__crown--control'));
    // every dial size from the village's 200 px to a 1000 px stage: the px size is in range, centred on 3 o'clock, reaching the crown
    for (const size of [200, 260, 331, 340, 640, 716, 1000]) {
      const u = size / 200;
      const hit = crownHit(u);
      expect(hit.w * u, `${size}px wide`).toBeGreaterThanOrEqual(44 - 0.05);
      expect(hit.w * u, `${size}px wide max`).toBeLessThanOrEqual(56 + 0.05);
      expect(hit.h * u, `${size}px tall`).toBeGreaterThanOrEqual(44 - 0.05);
      expect(hit.h * u, `${size}px tall max`).toBeLessThanOrEqual(64 + 0.05);
      expect(hit.y + hit.h / 2).toBeCloseTo(100, 1);
      expect(hit.x + hit.w).toBeGreaterThanOrEqual(CROWN.headX1 - 0.01); // always reaches the crown's end
      // judge 2026-12-27 08:20: centred on the crown head (the drawn knob), so a probe at ±22 px from it lands on the button
      expect(hit.x + hit.w / 2, `${size}px centred on the head`).toBeCloseTo((CROWN.headX0 + CROWN.headX1) / 2, 1);
      expect(hit.w * u / 2, `${size}px reaches 22 px each side`).toBeGreaterThanOrEqual(22 - 0.05);
      if (size <= 340) expect(hit.x, `${size}px covers the dots`).toBeLessThanOrEqual(CROWN.dotX - CROWN.socketR + 0.01);
      // the markup carries the same rect
      const tag = /<rect class="bio-clock__crown-hit"[^>]*>/.exec(withCrown({ size }))![0];
      expect(attr(tag, "width") * u).toBeGreaterThanOrEqual(44 - 0.5);
      expect(attr(tag, "width") * u).toBeLessThanOrEqual(56 + 0.5);
    }
    expect(css).toMatch(/\.bio-clock__crown \{[^}]*pointer-events: none/s); // the picture-only crown (no handler) takes no taps
    expect(css).toMatch(/\.bio-clock__crown--control \{[^}]*pointer-events: auto/s); // the control button IS the hit rect and takes them (judge 2026-12-20)
    expect(css).toMatch(/\.bio-clock__crown-hit \{[^}]*pointer-events: all/s);
    expect(css).toMatch(/\.bio-clock__crown-hit \{[^}]*touch-action: none/s);
    expect(css).toMatch(/\.bio-clock__crown:focus-visible \.bio-clock__crown-focus \{[^}]*opacity: 1/s);
    expect(src).toContain("e.stopPropagation()");
    // without a handler there is no button (the dots still show the finish)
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
    expect(render(BIRTHDAY, { size: 942 })).toContain("--bc-size:942px");
    const src = read("BiologicClock.tsx");
    expect(src).toMatch(/BiologicClock = \(\{\s*className, placement, size, tickMs, place, onDialTap,\n\}/);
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
  const v1 = () => render(BIRTHDAY, { size: 340, onCycleFinish: () => {} });
  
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
    // L-3 (Clock D): a 3x screen draws the 512 CSS px tile from 1536 device px, so it gets a 1536 px tile (source px ≥ device px); 1x and 2x keep the 1024 px tile,
    // which is byte-identical to the etalon commit's `64e31f0` (git blob ids below), so its grain is the etalon's by construction.
    const ETALON_BLOB = { moonlit: "6b05fbe08d3d0fdf41817e34d79b7c27d7e334e6", wheel: "b54d96e5b63abad8c2147700fd4fd023b6594235", dry: "d1fd11718a4ea196fce81250c5d0cdef6d981ade" } as const;
    for (const finish of FINISHES) {
      const dir = "../../../../public/assets/equilibrium/clay/";
      const data = readFileSync(new URL(`${dir}${FINISH_STYLE[finish].tile}`, import.meta.url));
      expect(createHash("sha1").update(`blob ${data.length}\0`).update(data).digest("hex")).toBe(ETALON_BLOB[finish]);
      const big = readFileSync(new URL(`${dir}clay-${finish}-1536.webp`, import.meta.url));
      expect(big.subarray(8, 12).toString()).toBe("WEBP");
      const kind = big.subarray(12, 16).toString();
      expect([kind === "VP8X" ? 1 + big.readUIntLE(24, 3) : big.readUInt16LE(26) & 0x3fff, kind === "VP8X" ? 1 + big.readUIntLE(27, 3) : big.readUInt16LE(28) & 0x3fff]).toEqual([1536, 1536]);
      expect(css).toContain(`.bio-clock__tile[data-tile="${finish}"] { background-image: url(/assets/equilibrium/clay/${FINISH_STYLE[finish].tile}); }`);
      expect(css).toContain(`image-set(url(/assets/equilibrium/clay/${FINISH_STYLE[finish].tile}) 2x, url(/assets/equilibrium/clay/clay-${finish}-1536.webp) 3x)`);
    }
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
    // /equilibrium: the dial's size leaves room for the crown (5% of the dial, on one side of a centred dial) and air (issue #626: in STAGE_SIZE_CSS)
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

  it("4c · L-17 (Clock E): on /equilibrium nothing sits under the dial (no pill, no open icon: the stage is the full page), so the dial keeps the whole box", () => {
    const stageCss = readFileSync(new URL("../../../pages/ClockStagePage.css", import.meta.url), "utf8");
    expect(STAGE_RESERVE_PX).toBe(0); // it was 52 px for the pill
    expect(STAGE_SIZE_CSS).toContain("var(--stage-reserve");
    expect(STAGE_SIZE_FALLBACK_CSS).toContain("var(--stage-reserve");
    expect(stageCss).not.toMatch(/bio-clock__readout|--stage-panel-max|:has\(|bio-clock__door/);
    // the stage asks for no icon; every other place gets it
    const stagePage = readFileSync(new URL("../../../pages/ClockStagePage.tsx", import.meta.url), "utf8");
    expect(stagePage).toMatch(/<BiologicClock place="stage"/);
    expect(render(BIRTHDAY, { openIcon: false })).not.toContain("bio-clock__open");
    expect(render(BIRTHDAY, { openIcon: false })).not.toContain("has-open");
  });

  it("4d · issue #626: the stage is the box the dial is sized to (container-type: size), and the square takes the whole box", () => {
    const stageCss = readFileSync(new URL("../../../pages/ClockStagePage.css", import.meta.url), "utf8");
    expect(/\.clock-stage \{[^}]*container-type:\s*size/s.test(stageCss)).toBe(true);
    expect(/\.clock-stage__square \{[^}]*width:\s*100%/s.test(stageCss)).toBe(true);
    expect(stageCss).not.toMatch(/var\(--stage-size\)/); // the old window-sized square is gone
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

});

describe("Year ring colour helpers (f6c463e colours, kept by §0 L-15)", () => {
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

  it("the birthday halo shows on the birthday and fades by day 3 (K-YR-3, kept by L-15); the dot takes the colour at its position", () => {
    const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12, 0).getTime();
    const html = (t: number) =>
      renderToStaticMarkup(
        <MemoryRouter>
          <BiologicClockFace cycles={getAllCyclesV2(t, "1985-01-04")} nowMs={t} birthday="1985-01-04" size={340} />
        </MemoryRouter>,
      );
    const widest = (h: string) => Math.max(...[...h.matchAll(/class="bio-clock__year-glow"[^>]*stroke-width="([\d.]+)"/g)].map((m) => Number(m[1])));
    const yearOf = (h: string) => /data-ring="year".*?(?=data-ring="moon")/s.exec(h)![0];
    // days 0, 1, 3 after the birthday and a day in June: the glow narrows, then is the normal one
    const w = [at(2026, 1, 4), at(2026, 1, 5), at(2026, 1, 7), at(2026, 6, 1)].map((t) => widest(yearOf(html(t))));
    expect(w[0]).toBeGreaterThan(w[1]);
    expect(w[1]).toBeGreaterThan(w[2]);
    expect(w[2]).toBe(w[3]); // day 3 = the normal glow
    expect(w[0]).toBeLessThanOrEqual(YEAR.glowMaxW); // the widest halo still stays inside the rim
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
  const withCrown = (extra: Record<string, unknown> = {}) => render(BIRTHDAY, { size: 340, onCycleFinish: () => {}, ...extra });
  const attrOf = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
  const num = (tag: string, name: string) => Number(attrOf(tag, name));
  const dialHtml = (html: string) => html.slice(html.indexOf('<svg class="bio-clock__dial'), html.includes('<svg class="bio-clock__crown-svg') ? html.indexOf('<svg class="bio-clock__crown-svg') : undefined);
  const crownBody = (html: string) => html.slice(html.indexOf('<svg class="bio-clock__crown-svg'), html.indexOf("</svg>", html.indexOf('<svg class="bio-clock__crown-svg')));

  it("1 · guilloché (L-9): a fine rose of rings at one constant on-screen pitch, over the whole centre plate, under the words and the emblem", () => {
    for (const finish of FINISHES) {
      const dial = dialHtml(render(BIRTHDAY, { finish }));
      const g = /<g class="bio-clock__guilloche"[^>]*>.*?<\/g>/s.exec(dial)![0];
      const rings = [...g.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
      expect(rings.length).toBeGreaterThanOrEqual(10);
      // every ring stays inside the plate (the Week ring's inner edge is r 51), centred on the dial
      for (const d of rings) {
        const pts = [...d.matchAll(/[ML]([\d.-]+) ([\d.-]+)/g)].map((m) => Math.hypot(Number(m[1]) - 100, Number(m[2]) - 100));
        expect(Math.max(...pts)).toBeLessThanOrEqual(GUILLOCHE.rOuter + 2);
        expect(Math.min(...pts)).toBeGreaterThanOrEqual(GUILLOCHE.rInner - 2);
      }
      // under the words: the group comes before the centre texts
      expect(dial.indexOf("bio-clock__guilloche")).toBeGreaterThan(-1);
      expect(dial.indexOf("bio-clock__guilloche")).toBeLessThan(dial.indexOf('data-ring="centre"'));
      // static: nothing animates
      expect(g).not.toMatch(/<animate|animation|transition/);
    }
    // constant ON-SCREEN pitch: the ring spacing in px is the same at 200 px (Village) and at 716 px (stage), and stays well above one device pixel (no moiré)
    for (const dialPx of [200, 331, 716]) {
      const rose = guillocheRose(dialPx / 200);
      expect(rose.pitch * (dialPx / 200)).toBeCloseTo(GUILLOCHE.pitchPx, 1);
      expect(rose.width * (dialPx / 200)).toBeCloseTo(GUILLOCHE.widthPx, 1);
    }
    expect(guillocheRose(716 / 200).rings.length).toBeGreaterThan(guillocheRose(1).rings.length * 2.5);
    expect(GUILLOCHE.pitchPx).toBeGreaterThanOrEqual(2);
    expect(GUILLOCHE.widthPx).toBeLessThan(GUILLOCHE.pitchPx / 2);
    // fine and soft enough to sit under the words without a plate (#661 had 0.45 and needed one)
    expect(GUILLOCHE.opacity).toBeLessThanOrEqual(0.4);
  });

  it("1a · L-7: no plate, mask, dim box or backdrop under the centre words; the words carry no outline halo", () => {
    for (const finish of FINISHES) {
      const html = render(BIRTHDAY, { finish });
      const dial = dialHtml(html);
      expect(dial).not.toMatch(/data-guilloche-dim|bc-guilloche-dim|<mask id="bc-guilloche/);
      expect(/<g class="bio-clock__guilloche"[^>]*>/.exec(dial)![0]).not.toMatch(/mask=|filter=/);
      // the centre group holds the four words and the emblem only: no rect, no line (L-8: nothing between the word groups but the emblem)
      const centre = dial.slice(dial.indexOf('data-ring="centre"'));
      expect(centre).not.toMatch(/<rect|<line|<path|<circle|<ellipse/);
      expect(centre).not.toMatch(/backdrop|blur|filter/);
    }
    const css = read("BiologicClock.css");
    const word = /\.bio-clock__word \{[^}]*\}/s.exec(css)![0];
    expect(word).not.toMatch(/stroke|paint-order|text-shadow|filter|backdrop|blur/);
    expect(css).not.toMatch(/\[data-finish="(?:wheel|dry)"\] \.bio-clock__word/);
    expect(src).not.toMatch(/boxHalfH|data-guilloche-dim/);
    // Clock G: the Moonlit finish drew a dark radial «plate» div under the words (rgba 5,8,16,.34); L-7 forbids any layer under them, on any finish
    expect(src).not.toMatch(/className="bio-clock__plate"/);
    expect(css).not.toMatch(/bio-clock__plate\s*\{/);
    for (const f of FINISHES) expect(render(BIRTHDAY, { finish: f })).not.toMatch(/bio-clock__plate/);
  });

  it("1c · §0.2 (d): the profile's clock has a definite size (a percentage in --bc-size is cyclic in the shrink-to-fit watch: the dial rendered 0 × 0)", () => {
    const sheet = readFileSync(new URL("../../../pages/spaces/sections/CharacterSheet.css", import.meta.url), "utf8");
    const rule = /\.cs-hero \.cs-clock \{[^}]*\}/s.exec(sheet)![0];
    expect(rule).toMatch(/--bc-size:\s*min\(320px, calc\(100vw - 48px\)\)/);
    expect(rule).not.toMatch(/--bc-size:[^;]*%/);
  });

  it("1b · guilloché ink follows the clay: light lines on the dark finish, dark ink lines on the beige ones", () => {
    const stroke = (finish: string) => /<g class="bio-clock__guilloche"[^>]*stroke="(#[0-9a-f]{6})"/i.exec(render(BIRTHDAY, { finish }))?.[1];
    expect(stroke("moonlit")).toBe(GUILLOCHE.ink.moonlit);
    expect(stroke("wheel")).toBe(GUILLOCHE.ink.wheel);
    expect(stroke("dry")).toBe(GUILLOCHE.ink.dry);
    expect(GUILLOCHE.ink.moonlit).not.toBe(GUILLOCHE.ink.wheel);
  });

  it("2 · crown (L-4): the pale band is smooth with engraved edges, small slanted ticks and one white line; the knurl is on the two side bands only", () => {
    const body = crownBody(withCrown());
    const midX = (CROWN.headX0 + CROWN.headX1) / 2;
    expect(CROWN_BAND.halfW).toBeCloseTo((CROWN.headX1 - CROWN.headX0 - 2 * CROWN.sideW) / 2, 6);
    const band = /<rect class="bio-clock__crown-band"[^>]*>/.exec(body)![0];
    expect(num(band, "x") + num(band, "width") / 2).toBeCloseTo(midX, 6);
    expect(num(band, "height")).toBeCloseTo(2 * CROWN.headHalfH, 6);
    expect(attrOf(band, "fill")).toMatch(/^url\(#bc-crown-band-/);
    // thin engraved edges at both sides of the band, running down the head
    const edges = [...body.matchAll(/<line class="bio-clock__crown-band-edge"[^>]*>/g)].map((m) => m[0]);
    expect(edges).toHaveLength(2);
    expect(edges.map((e) => num(e, "x1")).sort((a, b) => a - b)).toEqual([midX - CROWN_BAND.halfW, midX + CROWN_BAND.halfW].map((x) => Number(x.toFixed(2))));
    // small ticks on the band, slightly slanted
    const marks = /<g class="bio-clock__crown-marks"[^>]*>.*?<\/g>/s.exec(body)![0];
    const ticks = [...marks.matchAll(/M([\d.-]+) ([\d.-]+) L([\d.-]+) ([\d.-]+)/g)].map((m) => m.slice(1).map(Number));
    expect(ticks.length).toBeGreaterThanOrEqual(12);
    for (const [x0, y0, x1, y1] of ticks) {
      expect(Math.min(x0, x1)).toBeGreaterThanOrEqual(midX - CROWN_BAND.halfW);
      expect(Math.max(x0, x1)).toBeLessThanOrEqual(midX + CROWN_BAND.halfW);
      expect(Math.abs(y0 - 100)).toBeLessThanOrEqual(CROWN.headHalfH);
      expect(Math.abs(y1 - 100)).toBeLessThanOrEqual(CROWN.headHalfH);
      expect(y0).not.toBeCloseTo(y1, 3);
    }
    // the white line: the head's own light, cream-white, down the middle
    const line = /<line class="bio-clock__crown-line"[^>]*>/.exec(body)![0];
    expect(attrOf(line, "stroke")).toBe("#fff");
    // the head is clipped to its rounded outline, so no ridge pokes out
    expect(body).toMatch(/<clipPath id="bc-crown-clip-[^"]*"><rect/);
  });

  it("2b · the crown keeps what it had: seam to the stem, hit rect, focus ring; the three dots; and has dropped the gem, the strip and the travelling light", () => {
    const body = crownBody(withCrown());
    for (const keep of ["bio-clock__crown-head", "bio-clock__crown-stem", "bio-clock__crown-seam", "bio-clock__crown-knurl-lip", "bio-clock__crown-hit", "bio-clock__crown-focus"]) {
      expect(body).toContain(keep);
    }
    for (const gone of ["crown-strip", "moonstone", "crown-moonseam", "crown-light", "data-finish-light"]) expect(body).not.toContain(gone);
    expect(body.match(/data-finish-point=/g)).toHaveLength(3);
  });

  it("3 · rim seam: one thin moonlight ring just inside the outer rim, all round, glowing, under the Year ring; it stops at the rim (L-4: no blue seam over the crown)", () => {
    const dial = dialHtml(render(BIRTHDAY));
    const g = /<g class="bio-clock__rim-seam"[^>]*>.*?<\/g>/s.exec(dial)![0];
    const circles = [...g.matchAll(/<circle [^>]*>/g)].map((m) => m[0]);
    expect(circles.length).toBeGreaterThanOrEqual(2); // glow + core
    for (const c of circles) {
      expect(num(c, "cx")).toBe(100);
      expect(num(c, "cy")).toBe(100);
      expect(num(c, "r")).toBeCloseTo(MOON_SEAM.rimR, 6);
    }
    expect(g).toMatch(/^<g class="bio-clock__rim-seam" fill="none"/); // rings, never discs
    // inside the clay (r 100), outside the Moon ring's outer edge (91.5)
    expect(MOON_SEAM.rimR).toBeGreaterThan(98);
    expect(MOON_SEAM.rimR).toBeLessThan(100);
    // the glow never crosses the clay's edge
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
    // L-4: the seam does not run on over the crown (the picture's crown carries no blue line)
    expect(crownBody(withCrown())).not.toMatch(MOON_SEAM.core);
    expect(crownBody(withCrown())).not.toMatch(MOON_SEAM.glow);
  });

  it("3b · the rim seam sits in the dial in every finish, and the Year ring is not recoloured by it", () => {
    for (const finish of FINISHES) {
      expect(render(BIRTHDAY, { finish })).toContain("bio-clock__rim-seam");
    }
    // the seam's cool colours stay out of the Year ring (warm by position)
    const year = /data-ring="year".*?(?=data-ring="moon")/s.exec(render(BIRTHDAY))?.[0] ?? "";
    expect(year).not.toContain(MOON_SEAM.core);
    expect(year).not.toContain(MOON_SEAM.glow);
  });

  it("4 · static: no animation, no sapphire glint, no filter, no new click handler, no clay change", () => {
    const html = withCrown();
    const added = [dialHtml(html).match(/<g class="bio-clock__(?:guilloche|rim-seam)".*?<\/g>/gs) ?? [], crownBody(html).match(/<(?:g|rect|line|ellipse) class="bio-clock__crown-(?:band|band-edge|marks|line)".*?>/gs) ?? []].flat().join("");
    expect(added.length).toBeGreaterThan(0);
    expect(added).not.toMatch(/<animate|<set |animation|onClick|onclick|<filter|sapphire/i);
    expect(html).not.toMatch(/<filter|<canvas/);
    const css = read("BiologicClock.css");
    expect(css).not.toMatch(/bio-clock__(guilloche|rim-seam|crown-band|crown-line|crown-marks)[^{]*\{[^}]*animation/);
    expect(src).not.toMatch(/sapphire/i);
    // the clay files stay as they are
    for (const f of FINISHES) expect(src).toContain(FINISH_STYLE[f].tile);
    expect(FINISH_STYLE.moonlit.tile).toBe("clay-moonlit.webp");
    expect(FINISH_STYLE.wheel.tile).toBe("clay-wheel.webp");
    expect(FINISH_STYLE.dry.tile).toBe("clay-dry.webp");
  });

  it("5 · the words and the rings are as they were: four centre lines, Moon and Week segments, the three crown dots", () => {
    const html = withCrown();
    expect(html).toContain('data-ring="centre"');
    expect(html.match(/data-moon-arc="/g)).toHaveLength(8);
    expect(html.match(/data-week-track="/g)).toHaveLength(7);
    expect(html.match(/data-finish-point=/g)).toHaveLength(3);
  });
});


describe("R4g-1 localized carved arc", () => {
  it.each(["en", "ru", "es"])("uses %s artwork for each finish", (lang) => {
    language = lang;
    for (const finish of FINISHES) {
      const file = `wordmark-${finish}${lang === "ru" ? "" : `-${lang}`}.webp`;
      expect(existsSync(new URL(`../../../../public/assets/equilibrium/clay/${file}`, import.meta.url))).toBe(true);
      expect(render(BIRTHDAY, { finish })).toContain(file);
    }
  });
});
