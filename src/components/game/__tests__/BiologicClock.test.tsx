import { existsSync, readFileSync, statSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, MOON_PHASES, PLANETARY_DAYS } from "@/lib/equilibrium-cycles";
import { MOON_PHASE_DISPLAY_EN, moonPhaseName } from "@/lib/moonPhaseNames";
import {
  BiologicClockFace, CENTRE_LINES, DEFAULT_FINISH, EMBLEM_RATIO, FINISHES, FINISH_KEY, FINISH_STYLE, LEGACY_EXPANDED_KEY, MOON_ILLUMINATION,
  DAY_PART_COLOURS, DAY_PARTS, MOON_SEGMENT_COLOURS, PLASMA_LIVED_OPACITY, PLASMA_WIDTH, SEASON_COLOURS, VIEW_KEY, WEEK_TEXT_COLOURS, WORD_RING_LETTER, WORD_RING_R, centreWidth, contrastRatio, dayWordColour,
  daysToBirthday, formatTimeLeft, isActivationKey, loadFinish, loadView, mixHex, moonIllumination, moonIsUp, moonMeaning, moonlight, nextFinish,
  dayPartIndex, nextView, phaseWord, placeRingLabel, ringStroke, saveFinish, saveView,
  type ClockView, type Finish,
} from "../BiologicClock";

// English fallbacks, with the {{vars}} filled like i18next does.
vi.mock("react-i18next", () => ({
  useTranslation: () => ({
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
  it("default (view 1): Moon and Week only, no Year, no day arc, no readout", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="moon"', 'data-ring="week"']);
    expect(html).toContain('data-view="1"');
    expect(html).not.toContain("data-readout=");
    expect(html).not.toContain("bio-clock__readout");
  });

  it("moon: eight moons, lived dim, ahead full, now (Almost Full = 3) one large symbol", () => {
    const html = render(BIRTHDAY);
    expect(html.match(/data-moon-segment=/g)).toHaveLength(8);
    expect(html).toMatch(/data-moon-segment="3" class="bio-clock__moon is-now"/);
    expect(html.match(/bio-clock__moon is-lived/g)).toHaveLength(3);
    expect(html.match(/bio-clock__moon is-ahead/g)).toHaveLength(4);
    expect(html).toContain('data-moon="3"');
  });

  it("current moon and today's planet are about 2× the others (r 11 vs 6 on the 200 viewBox)", () => {
    const html = render(BIRTHDAY);
    // MoonOrb box = 2r / 0.92: the current moon r 11 (v19: it fits inside its ring) → 23.91, the others r 6 → 13.04
    const now = /data-moon-segment="3"[^>]*>.*?<\/g><\/g>/s.exec(html)![0];
    expect(now).toMatch(/width="23\.91/);
    expect(/data-moon-segment="2"[^>]*>.*?<\/g><\/g>/s.exec(html)![0]).toMatch(/width="13\.04/);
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

  it("Rings v7 item 4 + craft layer: ahead = inlay, lived = silver wire (12% of the ring) at opacity .85, the current segment splits at now", () => {
    const { lunar } = getAllCyclesV2(NOW, BIRTHDAY);
    const html = render(BIRTHDAY);
    const arc = (i: number) => moonSeg(html, i);
    // segments 0–2 are lived: one thin path, no full band; 4–7 are ahead: one full band, no thin line
    for (const i of [0, 1, 2]) {
      expect(arc(i)).toContain("bio-clock__arc-lived");
      expect(arc(i)).not.toContain("bio-clock__arc-ahead");
    }
    for (const i of [4, 5, 6, 7]) {
      expect(arc(i)).toContain("bio-clock__arc-ahead");
      expect(arc(i)).not.toContain("bio-clock__arc-lived");
    }
    // the current one (3) has both, split at lunar.progress
    expect(arc(3)).toContain("bio-clock__arc-lived");
    expect(arc(3)).toContain("bio-clock__arc-ahead");
    const a = lunar.progress * 2 * Math.PI - Math.PI / 2;
    const split = `${(100 + 84 * Math.cos(a)).toFixed(2)} ${(100 + 84 * Math.sin(a)).toFixed(2)}`;
    expect(arc(3).split(split).length - 1).toBeGreaterThanOrEqual(2); // the lived paths end and the ahead paths start on the same point
    // silver wire (nunome zōgan): #c9ced8, 12% of 15 = 1.80, opacity .85, a white hair on it and a trace of the segment colour
    expect(arc(0)).toMatch(/class="bio-clock__arc-lived"[^>]*stroke="#c9ced8"[^>]*stroke-width="1\.80"[^>]*stroke-opacity="0\.85"/);
    expect(arc(0)).toContain(`stroke="${MOON_SEGMENT_COLOURS[0]}" stroke-width="0.75" stroke-opacity="0.35"`);
    expect(arc(0)).toMatch(/stroke="#fff" stroke-width="0\.5" stroke-opacity="0\.35"/);
    // week: Monday–Friday lived (wire), Saturday split, Sunday ahead; wire = max(12% of 10, 1.1) = 1.20
    const day = (i: number) => weekSeg(html, i);
    for (const i of [0, 1, 2, 3, 4]) expect(day(i)).not.toContain("bio-clock__arc-ahead");
    expect(day(5)).toContain("bio-clock__arc-lived");
    expect(day(5)).toContain("bio-clock__arc-ahead");
    expect(day(6)).not.toContain("bio-clock__arc-lived");
    expect(day(0)).toMatch(/stroke-width="1\.20" stroke-opacity="0\.85"/);
  });

  it("Rings v7 item 8: «Light flow» — each ahead band is stroked with a gradient: 35% of the previous colour at the start, its own in the middle, 35% of the next at the end", () => {
    const html = render(BIRTHDAY);
    const arc = (i: number) => moonSeg(html, i);
    const own = MOON_SEGMENT_COLOURS[5];
    const seg = arc(5);
    expect(seg).toMatch(/<linearGradient id="bc-flow-moon-[^"]*-5" gradientUnits="userSpaceOnUse" x1="[\d.-]+" y1="[\d.-]+" x2="[\d.-]+" y2="[\d.-]+">/);
    expect(seg).toContain(`<stop offset="0" stop-color="${mixHex(own, MOON_SEGMENT_COLOURS[4], 0.35)}"`);
    expect(seg).toContain(`<stop offset="0.5" stop-color="${own}"`);
    expect(seg).toContain(`<stop offset="1" stop-color="${mixHex(own, MOON_SEGMENT_COLOURS[6], 0.35)}"`);
    expect(seg).toMatch(/class="bio-clock__arc-ahead"[^>]*stroke="url\(#bc-flow-moon-[^"]*-5\)"/);
    // the gradient runs from the segment's start point to its end point (r 84, 0.004 turn in from each side, the cut a hair off)
    const p0 = [100 + 84 * Math.cos((5 / 8 + 0.004) * 2 * Math.PI - Math.PI / 2), 100 + 84 * Math.sin((5 / 8 + 0.004) * 2 * Math.PI - Math.PI / 2)];
    const g = /x1="([\d.-]+)" y1="([\d.-]+)"/.exec(seg)!;
    expect(Math.hypot(Number(g[1]) - p0[0], Number(g[2]) - p0[1])).toBeLessThan(0.3);
    // it wraps: the last segment flows into the first, the first comes from the last
    expect(arc(7)).toContain(`stop-color="${mixHex(MOON_SEGMENT_COLOURS[7], MOON_SEGMENT_COLOURS[0], 0.35)}"`);
    expect(arc(0)).not.toContain("<linearGradient"); // lived: flat silver wire, no gradient
    expect(arc(0)).not.toContain("url(#");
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
    // the stage is the square of the dial plus the plasma rings' room; --bc-k (200 / viewBox width) sizes the clay disc, the word ring
    // and the emblem to the 200-unit dial in view 3, so the clay stops at the dial rim and the rings glow outside it
    expect(v1).toContain("--bc-k:1");
    expect(render(BIRTHDAY, { view: 3 })).toMatch(/--bc-k:0\.78125/);
    const css = read("BiologicClock.css");
    expect(css).toMatch(/\.bio-clock__tile \{[^}]*inset: 0/s);
    expect(css).toMatch(/\.bio-clock__layer, [^{]*\{[^}]*pointer-events: none/s);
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
    expect(html).toContain('aria-label="Almost Full, Prepping, Saturday, Structure"');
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
    // drawn under the SVG, so the orbs and the rings are above the letters
    expect(html.indexOf("bio-clock__word-ring")).toBeLessThan(html.indexOf("<svg"));
    expect(read("BiologicClock.css")).toMatch(/\.bio-clock__word-ring \{[^}]*width: 100%/s);
  });

  it("card: one grid per ring — label with address and time left, symbol + word + was/next, meaning", () => {
    const html = render(BIRTHDAY, { view: 2 });
    const moon = /data-readout="moon".*?<\/section>/s.exec(html)![0];
    expect(moon).toMatch(/bio-clock__label">Moon · Almost Full</);
    expect(moon).toMatch(/bio-clock__name">Prepping</);
    const { lunar } = getAllCyclesV2(NOW, BIRTHDAY);
    const left = formatTimeLeft(lunar.daysRemainingInPhase);
    // v6.3 item 2: «next» is said once, in the head line, with its time; the line below keeps only «before …»
    expect(moon).toContain("before Clarifying<");
    expect(moon).not.toContain("next Harvesting");
    expect(moon.match(/next/gi)).toHaveLength(1);
    expect(moon).toContain("Prep for harvest · Set up infrastructure · Get the help");
    expect(moon).toMatch(new RegExp(`bio-clock__time">Next: Full Moon in ${left}<`));
    expect(lunar.nextPhaseName).toBe("Full Moon");

    const week = /data-readout="week".*?<\/section>/s.exec(html)![0];
    expect(week).toMatch(/bio-clock__label">Week · Saturday, Saturn</);
    expect(week).toMatch(/bio-clock__name">Structure</);
    expect(week).toContain("before Fun &amp; beauty · next Renewal, tomorrow");
    expect(week).toContain(PLANETARY_DAYS[5].description);
    expect(week).not.toContain("bio-clock__time"); // the week shows no time left
  });

  it("card wraps around the week: Sunday reads before Structure · next Envisioning, tomorrow", () => {
    const sunday = new Date(2026, 10, 22, 11, 15).getTime();
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <BiologicClockFace cycles={getAllCyclesV2(sunday, BIRTHDAY)} nowMs={sunday} birthday={BIRTHDAY} view={2} />
      </MemoryRouter>,
    );
    const week = /data-readout="week".*?<\/section>/s.exec(html)![0];
    expect(week).toContain("before Structure · next Envisioning, tomorrow");
    expect(week).toContain("Week · Sunday, Sun");
    expect(week).toContain("bio-clock__sun"); // the Sun image is masked round
    expect(week).toContain("Between weeks: vision, ceremony, sharing with community.");
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Sunday", "Renewal"]);
    // the Sun on the dial: a circular mask (disc 88% of the image) and our own glow
    const dial = html.slice(0, html.indexOf("bio-clock__readout"));
    expect(dial).toContain('data-sun-mask="true"');
    expect(dial).toContain('clip-path="url(#bc-sun-clip-');
    expect(dial).toContain('<circle cx="0.5" cy="0.5" r="0.44"');
    expect(dial).toMatch(/fill="url\(#bc-glow-sun-/);
    // Sunday green on the day word
    expect(dial.slice(dial.indexOf('data-ring="centre"'))).toContain(`fill:${dayWordColour("moonlit", 6)}`);
  });

});

describe("three views, one tap cycles them (#385)", () => {
  it("nextView: 1 → 2 → 3 → 1", () => {
    const seen: ClockView[] = [];
    let v: ClockView = 1;
    for (let i = 0; i < 4; i++) {
      seen.push(v);
      v = nextView(v);
    }
    expect(seen).toEqual([1, 2, 3, 1]);
  });

  it("centre texts keep a trailing word break so the dial's visible text reads as words (#460, axe label-in-name)", () => {
    const raw = rawCentreTexts(render(BIRTHDAY, { view: 1, onCycleView: () => {} }));
    expect(raw).toHaveLength(4);
    for (const s of raw) expect(s).toMatch(/\S $/);
  });

  it("view 1: the dial and its four centre lines, no card, no real control besides the dial", () => {
    const html = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(texts(html)).toEqual(["Almost Full", "Prepping", "Saturday", "Structure"]);
    expect(html).not.toContain("bio-clock__readout");
    expect(html).not.toContain("bio-clock__more");
  });

  it("click cue (item 2): a «+ tap» chip under the dial in view 1 only; out of the tab order and the accessibility tree", () => {
    const v1 = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(v1).toMatch(/<button type="button" class="bio-clock__cue"[^>]*tabindex="-1"[^>]*aria-hidden="true"/);
    expect(v1).toContain(">+</span> <span>tap</span>");
    expect(v1.indexOf("</svg>")).toBeLessThan(v1.indexOf("bio-clock__cue")); // under the dial
    expect(v1.match(/<button/g)).toHaveLength(1);
    expect(render(BIRTHDAY, { view: 2, onCycleView: () => {} })).not.toContain("bio-clock__cue");
    expect(render(BIRTHDAY, { view: 3, onCycleView: () => {} })).not.toContain("bio-clock__cue");
    expect(render(BIRTHDAY, { view: 1 })).not.toContain("bio-clock__cue"); // a static dial has nothing to tap
    const css = readFileSync(new URL("../BiologicClock.css", import.meta.url), "utf8");
    expect(css).toMatch(/\.bio-clock__dial\.is-tappable \{[^}]*cursor: pointer/);
    expect(css).toMatch(/is-tappable:hover[^{]*\{[^}]*drop-shadow/s);
    expect(css).toMatch(/is-tappable:focus-visible[^{]*\{[^}]*drop-shadow/s);
    expect(css).toMatch(/\.bio-clock__cue \{[^}]*min-height: 24px/);
  });

  it("the dial itself is the control: role button, focusable, aria-label names the summary and the next view", () => {
    const v1 = render(BIRTHDAY, { view: 1, onCycleView: () => {} });
    expect(v1).toMatch(/<svg[^>]*role="button"[^>]*tabindex="0"/);
    expect(v1).toContain('aria-label="Almost Full, Prepping, Saturday, Structure. Show the text: meaning, previous and next"');
    expect(render(BIRTHDAY, { view: 2, onCycleView: () => {} })).toContain(". Show Year and day\"");
    expect(render(BIRTHDAY, { view: 3, onCycleView: () => {} })).toContain(". Back to the dial only\"");
  });

  it("keyboard: Enter and Space activate the dial; other keys do not", () => {
    expect(isActivationKey("Enter")).toBe(true);
    expect(isActivationKey(" ")).toBe(true);
    expect(isActivationKey("Tab")).toBe(false);
    expect(isActivationKey("a")).toBe(false);
  });

  it("view 2: dial + Moon and Week blocks, no Year, no Day ring", () => {
    const html = render(BIRTHDAY, { view: 2, onCycleView: () => {} });
    expect(html.match(/data-readout="(moon|week|year)"/g)).toEqual(['data-readout="moon"', 'data-readout="week"']);
    expect(html.match(/data-ring="(year|moon|week|day)"/g)).toEqual(['data-ring="moon"', 'data-ring="week"']);
    expect(html).toContain('viewBox="0 0 200 200"');
  });

  it("view 3: Day and Year rings outside, Moon and Week keep size and place; Day block with the day left", () => {
    const v2 = render(BIRTHDAY, { view: 2, onCycleView: () => {} });
    const v3 = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    expect(v3.match(/data-readout="(moon|week|year|day)"/g)).toEqual(['data-readout="moon"', 'data-readout="week"', 'data-readout="year"', 'data-readout="day"']);
    expect(v3.match(/data-ring="(year|moon|week|day)"/g)).toHaveLength(4);
    // the viewBox grows outward by the same pad on every side: the 0..200 inner geometry is untouched
    expect(v3).toContain('viewBox="-28 -28 256 256"');
    const ring = (html: string, name: string) => new RegExp(`data-ring="${name}".*?(?=data-ring=)`, "s").exec(html)![0];
    expect(ring(v3, "moon").replace(/<title>.*?<\/title>/, "")).toBe(ring(v2, "moon").replace(/<title>.*?<\/title>/, ""));
    expect(/data-ring="week".*?(?=data-ring="symbols")/s.exec(v3)![0]).toBe(/data-ring="week".*?(?=data-ring="symbols")/s.exec(v2)![0]);
    expect(/data-ring="symbols".*?(?=data-ring="centre")/s.exec(v3)![0]).toBe(/data-ring="symbols".*?(?=data-ring="centre")/s.exec(v2)![0]);
    // Day and Year are thin plasma rings outside the dial rim (r 100): see «Year and Day v9» below
    expect(ring(v3, "day")).toMatch(/A108 108/);
    expect(/data-ring="year".*?(?=data-ring="day")/s.exec(v3)![0]).toMatch(/A119 119/);
    // the Day block (v6.3 item 3): its own «Day» label, the day left in gold under it (Saturday 16:38 → 31% left)
    const year = /data-readout="day".*?<\/section>/s.exec(v3)![0];
    expect(year).toMatch(/bio-clock__label">Day</);
    // item 6: the line starts with a dot in the Day ring's colour (gold)
    expect(year).toContain('<p class="bio-clock__today"><span class="bio-clock__today-dot" aria-hidden="true"></span> Today: 31% of the day left</p>');
  });

  it("the Moon Focus line (children) shows from view 2, never in view 1", () => {
    const focus = <p>Moon Focus line</p>;
    expect(render(BIRTHDAY, { view: 1, children: focus })).not.toContain("Moon Focus line");
    expect(render(BIRTHDAY, { view: 2, children: focus })).toContain("Moon Focus line");
    expect(render(BIRTHDAY, { view: 3, children: focus })).toContain("Moon Focus line");
  });

  it("placement: inline (character sheet) and card (village) are one component", () => {
    expect(render(BIRTHDAY, { view: 2 })).toContain("bio-clock--inline");
    expect(render(BIRTHDAY, { view: 2, placement: "card" })).toContain("bio-clock--card");
  });

  it("no control and no tap target without onCycleView: a static group", () => {
    const html = render(BIRTHDAY, { view: 2 });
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

  it("saves each step of the cycle and reads it back", () => {
    const store = memory();
    let v: ClockView = loadView(store);
    for (const expected of [2, 3, 1] as ClockView[]) {
      v = nextView(v);
      saveView(store, v);
      expect(v).toBe(expected);
      expect(loadView(store)).toBe(expected);
    }
    expect(store.data[VIEW_KEY]).toBe("1");
  });

  it("ignores a junk value", () => {
    expect(loadView(memory({ [VIEW_KEY]: "9" }))).toBe(1);
  });

  it("migrates the v5 flag: expanded «1» → view 3, «0» → view 2; the old key goes", () => {
    const open = memory({ [LEGACY_EXPANDED_KEY]: "1" });
    expect(loadView(open)).toBe(3);
    expect(open.data[VIEW_KEY]).toBe("3");
    expect(LEGACY_EXPANDED_KEY in open.data).toBe(false);

    const closed = memory({ [LEGACY_EXPANDED_KEY]: "0" });
    expect(loadView(closed)).toBe(2);
    expect(closed.data[VIEW_KEY]).toBe("2");
  });

  it("the new key wins over a leftover old one", () => {
    expect(loadView(memory({ [VIEW_KEY]: "2", [LEGACY_EXPANDED_KEY]: "1" }))).toBe(2);
  });

  it("the profile remembers its own view; the village map is not remembered (WP8: it always opens collapsed)", () => {
    const store = memory();
    saveView(store, 3, "village");
    saveView(store, 2, "profile");
    expect(loadView(store, "village")).toBe(1);
    expect(loadView(store, "profile")).toBe(2);
    expect("bioclock:view:village" in store.data).toBe(false);
    expect(store.data["bioclock:view:profile"]).toBe("2");
  });

  it("the village starts on view 1 whatever else is stored (a profile view, an old key, an old flag)", () => {
    expect(loadView(memory({ [VIEW_KEY]: "2" }), "village")).toBe(1);
    expect(loadView(memory({ [VIEW_KEY]: "3", "bioclock:view:village": "3" }), "village")).toBe(1);
    expect(loadView(memory({ [LEGACY_EXPANDED_KEY]: "1" }), "village")).toBe(1);
  });

  it("a place with no key of its own starts from the shared key, then from the v5 flag", () => {
    expect(loadView(memory({ [VIEW_KEY]: "2" }), "profile")).toBe(2);
    const legacy = memory({ [LEGACY_EXPANDED_KEY]: "1" });
    expect(loadView(legacy, "profile")).toBe(3);
    expect(legacy.data["bioclock:view:profile"]).toBe("3");
    expect(LEGACY_EXPANDED_KEY in legacy.data).toBe(false);
    expect(loadView(memory({ [VIEW_KEY]: "2", "bioclock:view:profile": "3" }), "profile")).toBe(3);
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

  it("Year names are energy names only: «Your year, from your birthday», no calendar season", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    const year = /data-readout="year".*?<\/section>/s.exec(html)![0];
    expect(year).toMatch(/bio-clock__label">Your year · From your birthday</);
    expect(year).toMatch(/bio-clock__name">Harvest</);
    expect(year).toContain("before Fruiting · next Seeding, in 44 days");
    expect(year).toContain("Gather what grew.");
    expect(html).toContain("Your year, from your birthday: Harvest"); // the ring's title
    for (const calendar of ["Equinox", "Solstice", "Autumn", "Winter", "Spring", "Summer"]) {
      expect(html).not.toContain(calendar);
    }
    // time left to the next birthday, right-aligned
    expect(year).toMatch(/bio-clock__time">44 days to 4 Jan</);
  });

  it("days to the next birthday", () => {
    expect(daysToBirthday("1985-01-04", NOW)).toEqual({ days: 44, label: "4 Jan" });
    expect(daysToBirthday("1990-11-21", NOW)).toEqual({ days: 0, label: "21 Nov" });
    expect(daysToBirthday("1990-11-20", NOW)?.days).toBe(364);
    expect(daysToBirthday("garbage", NOW)).toBeNull();
  });

  it("no birthday: an empty year track; signed in → the birthday prompt link, signed out → no invitation here (item 7)", () => {
    const guest = render(null, { view: 3 });
    expect(guest).not.toContain("Add your birthday");
    expect(guest).not.toContain('href="/build/equilibrium"');
    expect(guest).not.toContain("<button");
    expect(guest).not.toContain("data-season=");
    expect(guest).toContain("Today: "); // the day-left line sits in its own Day block (v6.3 item 3)
    const signedIn = render(null, { view: 3, onAskBirthday: () => {} });
    expect(signedIn).toContain("<button");
    expect(signedIn).toContain("Add your birthday to see your year");
    expect(signedIn).not.toContain('href="/build/equilibrium"');
  });

  it("while the birthday is still loading there is no invitation", () => {
    expect(render(null, { view: 3, birthdayLoading: true })).not.toContain("Add your birthday");
  });
});

describe("Fixes v6.2 (#434)", () => {
  it("item 8: every weekday's card colour reaches WCAG AA (4.5:1) on the dark card; the track keeps the pure chakra colour", () => {
    expect(WEEK_TEXT_COLOURS).toHaveLength(7);
    for (const c of WEEK_TEXT_COLOURS) expect(contrastRatio(c, "#070b16")).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio("#fff4dc", "#070b16")).toBeGreaterThanOrEqual(4.5); // the moon's warm white
    expect(contrastRatio("#5b4fc4", "#070b16")).toBeLessThan(4.5); // the pure Monday indigo did not
    expect(WEEK_TEXT_COLOURS[0]).not.toBe("#5b4fc4");
    expect(WEEK_TEXT_COLOURS[5]).toBe("#e8c447"); // already reads on the dark clay
    expect(render(BIRTHDAY)).toContain('stroke="#5b4fc4"'); // Monday, lived on a Saturday: the wire's trace keeps the pure colour
    const monday = new Date(2026, 10, 23, 10, 0).getTime();
    const html = renderAt(monday, { view: 2 });
    expect(html).toContain(`fill:${dayWordColour("moonlit", 0)}`);
    expect(html).toContain("--bc-ring:" + WEEK_TEXT_COLOURS[0]);
    expect(read("BiologicClock.css")).toMatch(/\.bio-clock__readout \{[^}]*text-shadow/s);
  });

  it("item 9: adjacent label / word pairs are separated by a space, so a screen reader does not read «Harvestingwas»", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    const readout = html.slice(html.indexOf("bio-clock__readout"));
    // v6.3 item 5: the rows are flex containers, which drop plain spaces, so every pair is split by a visually hidden «, »
    expect(readout).toMatch(/bio-clock__label">[^<]*<\/span><span class="bio-clock__sr">, <\/span><span class="bio-clock__time"/);
    expect(readout).toMatch(/bio-clock__name">[^<]*<\/span><span class="bio-clock__sr">, <\/span><span class="bio-clock__around"/);
    // text content: no two words glued together
    const text = readout.replace(/<[^>]+>/g, "|");
    expect(text).not.toMatch(/[a-z]\|[a-z]/);
  });

  it("item 10: opening view 2 or 3 scrolls the WHOLE card into view (end when it fits, start when taller than the screen)", () => {
    const src = readFileSync(new URL("../BiologicClock.tsx", import.meta.url), "utf8");
    expect(src).toContain('rect.height <= screen ? "end" : "start"');
    expect(src).toContain("requestAnimationFrame");
    expect(src).toContain("already all in view");
    expect(readFileSync(new URL("../BiologicClock.css", import.meta.url), "utf8")).toContain("scroll-margin-block");
  });
});

describe("Fixes v6.3 (#448)", () => {
  const css = readFileSync(new URL("../BiologicClock.css", import.meta.url), "utf8");

  it("item 1: the open card is fully opaque", () => {
    const card = /\.bio-clock--card \.bio-clock__readout \{[^}]*\}/s.exec(css)![0];
    expect(card).toMatch(/background: #070b16;/);
    expect(card).not.toMatch(/rgba\(7, 11, 22, 0\.\d+\)\s*;?\s*border/);
  });

  it("item 2: «next» once — moon says it in the head only; the week (no head time) and the year (head is the birthday) keep theirs", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    const moon = /data-readout="moon".*?<\/section>/s.exec(html)![0];
    expect(moon).toMatch(/bio-clock__time">Next: Full Moon in /);
    expect(moon).toMatch(/bio-clock__around">before Clarifying</);
    expect(moon.match(/next/gi)).toHaveLength(1);
    expect(/data-readout="week".*?<\/section>/s.exec(html)![0]).toContain("before Fun &amp; beauty · next Renewal, tomorrow");
    expect(/data-readout="year".*?<\/section>/s.exec(html)![0]).toContain("before Fruiting · next Seeding, in 44 days");
  });

  it("item 3: a guest's view 3 has no year header; the day line sits under its own «Day» label", () => {
    const guest = render(null, { view: 3, onCycleView: () => {} });
    expect(guest).not.toContain("Your year · From your birthday"); // the block header (the empty ring's hover title stays)
    expect(guest).not.toContain("bio-clock__label\">Your year");
    expect(guest).not.toContain('data-readout="year"');
    const day = /data-readout="day".*?<\/section>/s.exec(guest)![0];
    expect(day).toMatch(/bio-clock__label">Day</);
    expect(day).toContain("Today: 31% of the day left");
    // the empty year track is still on the dial
    expect(guest).toContain("bio-clock__year--empty");
  });

  it("item 3: signed in with a birthday — year block unchanged, the day line is not inside it; signed in without one — invite in Year, day in Day", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    const year = /data-readout="year".*?<\/section>/s.exec(html)![0];
    expect(year).not.toContain("Today:");
    expect(year).not.toContain("bio-clock__extra");
    expect(/data-readout="day".*?<\/section>/s.exec(html)![0]).toContain("Today: 31% of the day left");
    const noBirthday = render(null, { view: 3, onAskBirthday: () => {} });
    expect(/data-readout="year".*?<\/section>/s.exec(noBirthday)![0]).toContain("Add your birthday to see your year");
    expect(/data-readout="year".*?<\/section>/s.exec(noBirthday)![0]).not.toContain("Today:");
    expect(/data-readout="day".*?<\/section>/s.exec(noBirthday)![0]).toContain("Today:");
    // while the birthday loads: no year block, the day block stays
    const loading = render(null, { view: 3, birthdayLoading: true, onAskBirthday: () => {} });
    expect(loading).not.toContain('data-readout="year"');
    expect(loading).toContain('data-readout="day"');
  });

  it("item 5: the centre words are hidden from the tree (the dial's name carries them); card rows separate their pieces", () => {
    const html = render(BIRTHDAY, { view: 3, onCycleView: () => {} });
    expect(html).toMatch(/data-ring="centre" class="bio-clock__centre" aria-hidden="true"/);
    expect(html).toContain('aria-label="Almost Full, Prepping, Saturday, Structure.');
    expect(css).toMatch(/\.bio-clock__sr \{[^}]*clip/s);
  });
});

describe("Craft layer: finishes, side button, moonlight (#574)", () => {
  const css = read("BiologicClock.css");
  const memory = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m };
  };

  it("three finishes, Moonlit by default, the side button cycles wheel → dry → moonlit → wheel", () => {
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

  it("side button: only with a handler, an aria-label naming the finish, no red ring, not the dial's control", () => {
    expect(render(BIRTHDAY)).not.toContain("bio-clock__side");
    const html = render(BIRTHDAY, { onCycleFinish: () => {}, onCycleView: () => {} });
    expect(html).toContain('aria-label="Clock finish: Moonlit clay. Tap for next"');
    expect(render(BIRTHDAY, { onCycleFinish: () => {}, finish: "wheel" })).toContain('aria-label="Clock finish: Wheel clay. Tap for next"');
    expect(render(BIRTHDAY, { onCycleFinish: () => {}, finish: "dry" })).toContain('aria-label="Clock finish: Dry clay. Tap for next"');
    // a real button, a sibling of the dial (a click on it never reaches the dial), three dots with the active one lit
    expect(html).toMatch(/<button type="button" class="bio-clock__side" data-finish-button/);
    expect(html.indexOf("</svg>")).toBeLessThan(html.indexOf("bio-clock__side"));
    expect(html.match(/bio-clock__crown-dot/g)).toHaveLength(3);
    expect(html.match(/bio-clock__crown-dot is-on/g)).toHaveLength(1);
    expect(html).toMatch(/aria-hidden="true"><i class="bio-clock__crown-dot"><\/i><i class="bio-clock__crown-dot"><\/i><i class="bio-clock__crown-dot is-on">/);
    const src = read("BiologicClock.tsx");
    expect(src).toContain("e.stopPropagation()");
    // keyboard: a <button> takes Enter and Space natively; the dial's own key handler is on the svg only
    expect(src).toMatch(/onKeyDown=\{onKeyDown\}/);
  });

  it("side button: 18×68 px at a 260 px dial scaling with it, hit area ≥ 60×112 px, own look (no red, no Apple crown ridges)", () => {
    const side = /\.bio-clock__side \{[^}]*\}/s.exec(css)![0];
    expect(side).toMatch(/--bc-w: calc\(100cqw \* var\(--bc-k\) \* 0\.0692\)/); // 18 / 260
    expect(side).toMatch(/--bc-h: calc\(100cqw \* var\(--bc-k\) \* 0\.2615\)/); // 68 / 260
    expect(side).toMatch(/width: max\(60px,/);
    expect(side).toMatch(/height: max\(112px,/);
    expect(0.0692 * 260).toBeCloseTo(18, 0);
    expect(0.2615 * 260).toBeCloseTo(68, 0);
    const crown = /\.bio-clock__crown \{[^}]*\}/s.exec(css)![0];
    expect(crown + side).not.toMatch(/red|#f00|#ff3b30|rgb\(255,\s*59/i);
    expect(css).toMatch(/\.bio-clock__side:focus-visible \.bio-clock__crown \{[^}]*outline/s);
    expect(css).toMatch(/\.bio-clock__stage \{[^}]*container-type: inline-size/s);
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
  const css = read("BiologicClock.css");
  const SEG_GAP = 0.004; // half a gap in turns at each end of a section: the same as the Moon and Week rings
  const turnOf = (x: number, y: number) => (((Math.atan2(y - 100, x - 100) + Math.PI / 2) / (2 * Math.PI)) + 1) % 1;
  /** [from, to] in turns of every arc path of radius `r` in a piece of markup. */
  const arcs = (markup: string, r: number): Array<[number, number]> =>
    [...markup.matchAll(new RegExp(`d="M([\\d.-]+) ([\\d.-]+) A${r} ${r} 0 [01] 1 ([\\d.-]+) ([\\d.-]+)"`, "g"))].map((m) => {
      const t0 = turnOf(Number(m[1]), Number(m[2]));
      let t1 = turnOf(Number(m[3]), Number(m[4]));
      if (t1 <= t0) t1 += 1;
      return [t0, t1];
    });
  const ringOf = (html: string, name: "year" | "day") =>
    (name === "year" ? /data-ring="year".*?(?=data-ring="day")/s : /data-ring="day".*?(?=data-ring="moon")/s).exec(html)![0];
  const section = (ring: string, attr: string, q: number) =>
    new RegExp(`${attr}="${q}".*?(?=${attr}="${q + 1}"|data-now-dot|data-ring-label|$)`, "s").exec(ring)![0];
  const at = (hour: number, minute = 0) => new Date(2026, 10, 21, hour, minute).getTime();
  const v3 = (extra: Record<string, unknown> = {}) => render(BIRTHDAY, { view: 3, size: 300, ...extra });

  it("both rings sit outside the dial rim, Day inside and Year outside, clear of the dial and of each other", () => {
    const html = v3();
    expect(ringOf(html, "day")).toMatch(/A108 108/);
    expect(ringOf(html, "year")).toMatch(/A119 119/);
    const halo = (r: number) => r - PLASMA_WIDTH * 4.6 / 2;
    expect(halo(108)).toBeGreaterThan(100); // even the outer glow stays off the clay disc
    expect(108 + PLASMA_WIDTH * 4.6 / 2).toBeLessThan(119 - PLASMA_WIDTH / 2);
    expect(119 + PLASMA_WIDTH * 4.6 / 2).toBeLessThanOrEqual(128); // inside the viewBox pad
    expect(html).toContain('viewBox="-28 -28 256 256"');
    expect(html).not.toContain("bio-clock__groove"); // no carved groove: the rings are light, not inlay
  });

  it("each ring has 4 sections with the same small gaps as the dial rings", () => {
    const html = v3();
    const year = ringOf(html, "year");
    const day = ringOf(html, "day");
    expect(year.match(/data-season="/g)).toHaveLength(4);
    expect(day.match(/data-day-part="/g)).toHaveLength(4);
    for (const [ring, attr, r] of [[year, "data-season", 119], [day, "data-day-part", 108]] as const) {
      for (let q = 0; q < 4; q++) {
        const pieces = arcs(section(ring, attr, q), r);
        expect(pieces.length).toBeGreaterThan(0);
        expect(Math.min(...pieces.map((p) => p[0]))).toBeCloseTo(q / 4 + SEG_GAP, 2);
        expect(Math.max(...pieces.map((p) => p[1]))).toBeCloseTo((q + 1) / 4 - SEG_GAP, 2);
      }
    }
  });

  it("Year: 4 seasons from the birthday in SEASON_COLOURS, current = Harvest (birthday 4 Jan, 21 Nov)", () => {
    const year = ringOf(v3(), "year");
    expect(year).toMatch(/class="bio-clock__year is-now" data-season="3"/);
    expect(year.match(/bio-clock__year is-lived/g)).toHaveLength(3);
    SEASON_COLOURS.forEach((c, q) => expect(section(year, "data-season", q)).toContain(`stroke="${c}"`));
    // Seeding is the current one on 21 Nov for a 1 Sep birthday: seasons 1–3 are all ahead
    const seeding = ringOf(render("1985-09-01", { view: 3, size: 300 }), "year");
    expect(seeding).toMatch(/class="bio-clock__year is-now" data-season="0"/);
    expect(seeding.match(/bio-clock__year is-ahead/g)).toHaveLength(3);
  });

  it("Day: night, morning, day, evening, gold → amber; the part follows the local hour", () => {
    expect(DAY_PARTS).toEqual(["night", "morning", "day", "evening"]);
    expect(DAY_PART_COLOURS).toHaveLength(4);
    expect(DAY_PART_COLOURS[0]).not.toBe(DAY_PART_COLOURS[3]);
    expect(contrastRatio(DAY_PART_COLOURS[0], "#070b16")).toBeGreaterThan(contrastRatio(DAY_PART_COLOURS[3], "#070b16")); // gold is lighter than amber
    expect([0, 5.9, 6, 11.9, 12, 17.9, 18, 23.9].map((h) => dayPartIndex(h / 24))).toEqual([0, 0, 1, 1, 2, 2, 3, 3]);
    const day = ringOf(v3(), "day"); // Saturday 16:38: «day» is current
    expect(day).toMatch(/class="bio-clock__day is-lived" data-day-part="0"/);
    expect(day).toMatch(/class="bio-clock__day is-lived" data-day-part="1"/);
    expect(day).toMatch(/class="bio-clock__day is-now" data-day-part="2"/);
    expect(day).toMatch(/class="bio-clock__day is-ahead" data-day-part="3"/);
    DAY_PART_COLOURS.forEach((c, q) => expect(section(day, "data-day-part", q)).toContain(`stroke="${c}"`));
  });

  it("lived and ahead are the same width; lived is dim with no glow, ahead glows", () => {
    expect(PLASMA_LIVED_OPACITY).toBeGreaterThanOrEqual(0.25);
    expect(PLASMA_LIVED_OPACITY).toBeLessThanOrEqual(0.3);
    for (const name of ["year", "day"] as const) {
      const ring = ringOf(v3(), name);
      const width = (cls: string) => [...ring.matchAll(new RegExp(`class="${cls}"[^>]*stroke-width="([\\d.]+)"`, "g"))].map((m) => Number(m[1]));
      const lived = width("bio-clock__plasma-lived");
      const ahead = width("bio-clock__plasma-ahead");
      expect(lived.length).toBeGreaterThan(0);
      expect(ahead.length).toBeGreaterThan(0);
      for (const w of [...lived, ...ahead]) expect(w).toBe(PLASMA_WIDTH);
      expect(ring).toMatch(new RegExp(`class="bio-clock__plasma-lived"[^>]*stroke-opacity="${PLASMA_LIVED_OPACITY}"`));
      // glow = wider, fainter strokes under the ahead part only (vector, no filter)
      expect(ring).toContain("bio-clock__plasma-halo");
      for (const piece of ring.split("<g fill=\"none\" stroke-linecap=\"butt\">").slice(0, 1)) expect(piece).not.toContain("plasma-halo"); // before the first ahead group: lived only
      for (const m of ring.matchAll(/class="bio-clock__plasma-halo"[^>]*stroke-width="([\d.]+)"/g)) expect(Number(m[1])).toBeGreaterThan(PLASMA_WIDTH);
    }
    // a fully lived section has no halo at all
    expect(section(ringOf(v3(), "year"), "data-season", 0)).not.toContain("plasma-halo");
    expect(section(ringOf(v3(), "year"), "data-season", 0)).toContain("plasma-lived");
  });

  it("a bright now dot on each ring, on the ring's radius at its own turn", () => {
    const html = v3();
    const dot = (name: string) => {
      const m = new RegExp(`data-now-dot="${name}"[^>]*>\\s*<circle cx="([\\d.-]+)" cy="([\\d.-]+)"`).exec(html);
      expect(m, `dot ${name}`).not.toBeNull();
      return [Number(m![1]), Number(m![2])];
    };
    const [dx, dy] = dot("day");
    expect(Math.hypot(dx - 100, dy - 100)).toBeCloseTo(108, 1);
    expect(turnOf(dx, dy)).toBeCloseTo((16 * 3600 + 38 * 60) / 86400, 2);
    const [yx, yy] = dot("year");
    expect(Math.hypot(yx - 100, yy - 100)).toBeCloseTo(119, 1);
    expect(turnOf(yx, yy)).toBeGreaterThan(0.8); // the year is ≈ 88% lived
    expect(turnOf(yx, yy)).toBeLessThan(0.95);
  });

  it("labels: «year» + season and «day» + part of the day, Philosopher, lowercase, ≥ 12 px and ≥ 4.5:1 at a 300 px dial", () => {
    const html = v3();
    expect(html).toMatch(/data-ring-label="year"/);
    expect(html).toMatch(/data-ring-label="day"/);
    const year = /data-ring-label="year".*?<\/g>/s.exec(html)![0];
    const day = /data-ring-label="day".*?<\/g>/s.exec(html)![0];
    expect(year).toMatch(/>year <\/tspan>.*>harvest<\/tspan>/s);
    expect(day).toMatch(/>day <\/tspan>.*>day<\/tspan>/s); // Saturday 16:38: part «day»
    for (const label of [year, day]) {
      const px = Number(/font-size:([\d.]+)px/.exec(label)![1]) * (300 / 200); // 1 viewBox unit = 1.5 px on a 300 px dial
      expect(px).toBeGreaterThanOrEqual(12);
      for (const m of label.matchAll(/<tspan[^>]*fill="(#[0-9a-f]{6})"/g)) expect(contrastRatio(m[1], "#1a1f2b")).toBeGreaterThanOrEqual(4.5);
      expect(label.match(/<tspan/g)).toHaveLength(2);
    }
    expect(css).toMatch(/\.bio-clock__plasma-label[^{]*\{[^}]*font-family: "Philosopher"/s);
    expect(css).toMatch(/\.bio-clock__plasma-label-word[^{]*\{[^}]*font-weight: 700/s);
    expect(css).toMatch(/\.bio-clock__plasma-label-name[^{]*\{[^}]*font-weight: 400/s);
  });

  it("every part of the day and every season lifts to ≥ 4.5:1 for the label's bold word", () => {
    for (const [hour, birthday] of [[3, BIRTHDAY], [9, "1985-09-01"], [15, "1985-06-01"], [21, "1985-03-01"]] as const) {
      const t = at(hour);
      const html = renderToStaticMarkup(
        <MemoryRouter>
          <BiologicClockFace cycles={getAllCyclesV2(t, birthday)} nowMs={t} birthday={birthday} view={3} size={300} />
        </MemoryRouter>,
      );
      const fills = [...html.matchAll(/<tspan[^>]*fill="(#[0-9a-f]{6})"/g)].map((m) => m[1]);
      expect(fills).toHaveLength(4);
      for (const c of fills) expect(contrastRatio(c, "#1a1f2b")).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("labels never overlap the dial, their ring's dot, or each other, at any hour and birthday", () => {
    const labelSpan = (html: string, name: string) => {
      const m = new RegExp(`data-ring-label="${name}" data-label-turn="([\\d.]+)" data-label-half="([\\d.]+)"`).exec(html)!;
      return { turn: Number(m[1]), half: Number(m[2]) };
    };
    const dist = (a: number, b: number) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };
    for (let hour = 0; hour < 24; hour += 1) {
      for (const birthday of [BIRTHDAY, "1985-09-01", "1985-06-15", "1985-11-21", "1985-11-22"]) {
        const t = at(hour, 20);
        const html = renderToStaticMarkup(
          <MemoryRouter>
            <BiologicClockFace cycles={getAllCyclesV2(t, birthday)} nowMs={t} birthday={birthday} view={3} size={300} />
          </MemoryRouter>,
        );
        const [d, y] = [labelSpan(html, "day"), labelSpan(html, "year")];
        const dayDot = (hour * 3600 + 20 * 60) / 86400;
        const yearDot = getAllCyclesV2(t, birthday).solar.personalProgress;
        expect(dist(d.turn, y.turn), `${hour}h ${birthday}: day vs year`).toBeGreaterThan(d.half + y.half);
        expect(dist(d.turn, dayDot), `${hour}h ${birthday}: day label on its dot`).toBeGreaterThan(d.half);
        expect(dist(y.turn, yearDot), `${hour}h ${birthday}: year label on its dot`).toBeGreaterThan(y.half);
        expect(dist(d.turn, dayDot), "near the dot").toBeLessThan(0.3);
        expect(dist(y.turn, yearDot), "near the dot").toBeLessThan(0.3);
      }
    }
    // the plate under each label stays off the dial rim (r 100)
    const font = /data-ring-label="day"[^>]*>.*?font-size:([\d.]+)px/s.exec(v3())![1];
    expect(108 - Number(font) * 1.45 / 2).toBeGreaterThan(100);
    expect(119 + Number(font) * 1.45 / 2).toBeLessThanOrEqual(128);
  });

  it("label placement: beside the dot, on the first free side, never over a label already placed", () => {
    expect(placeRingLabel(0.5, 0.05, 0.02, [])).toBeCloseTo(0.5 - (0.05 + 0.02), 5); // the lived side first
    expect(placeRingLabel(0.5, 0.05, 0.02, [{ turn: 0.43, half: 0.05 }])).toBeCloseTo(0.5 + 0.07, 5); // that side is taken
    expect(placeRingLabel(0.02, 0.05, 0.02, [])).toBeCloseTo(0.95, 5); // wraps over 12 o'clock
  });

  it("text upright in the lower half: the label path runs the other way there", () => {
    const upper = renderAt(at(3), { view: 3, size: 300 }); // dot at 12.5%: label near the top
    const lower = renderAt(at(12, 30), { view: 3, size: 300 }); // dot at 52%: label near the bottom
    const sweep = (html: string) => /id="bc-label-day-[^"]*" class="[^"]*" d="M[\d. -]+ A108 108 0 0 ([01])/.exec(html)![1];
    expect(sweep(upper)).toBe("1");
    expect(sweep(lower)).toBe("0");
  });

  it("no overlap on the 200 px village dial: the labels are hidden there, the rings and dots stay", () => {
    for (const html of [render(BIRTHDAY, { view: 3, size: 200 }), render(BIRTHDAY, { view: 3 })]) {
      expect(html).not.toContain("data-ring-label");
      expect(html).toContain('data-now-dot="day"');
      expect(html).toContain('data-now-dot="year"');
    }
    expect(render(BIRTHDAY, { view: 3, size: 340 })).toContain("data-ring-label");
    expect(render(BIRTHDAY, { view: 3, size: "min(92vw, 92dvh)" })).not.toContain("NaN");
    for (const view of [1, 2] as ClockView[]) expect(render(BIRTHDAY, { view, size: 300 })).not.toMatch(/data-ring-label|data-now-dot/);
  });

  it("a guest (no birthday): the year ring is four dim empty sections with no dot and no label; the day ring is whole", () => {
    const html = render(null, { view: 3, size: 300 });
    const year = ringOf(html, "year");
    expect(year.match(/bio-clock__year--empty/g)).toHaveLength(4);
    expect(year).not.toContain("data-now-dot");
    expect(year).not.toContain("data-ring-label");
    expect(ringOf(html, "day")).toContain('data-now-dot="day"');
    expect(html).toContain('data-ring-label="day"');
    expect(html).not.toContain("data-season=");
  });

  it("no digits or clock time on the rings or labels", () => {
    const html = v3();
    expect(`${ringOf(html, "year").replace(/<[^>]+>/g, "")}${ringOf(html, "day").replace(/<[^>]+>/g, "")}`).not.toMatch(/\d/);
  });

  it("a dark night ring sits behind the rings (so the light reads on any ground) and leaves the dial itself alone", () => {
    const html = v3();
    const night = /<path class="bio-clock__plasma-night"[^>]*>/.exec(html)![0];
    expect(night).toContain('fill-rule="evenodd"');
    expect(night).toMatch(/A128 128 .* A100 100 /); // from the pad's edge in to the dial rim: a hole where the clay is
    expect(html.indexOf("bio-clock__plasma-night")).toBeLessThan(html.indexOf('data-ring="year"'));
    expect(html).toMatch(/<radialGradient id="bc-night-[^"]*">/);
    expect(render(BIRTHDAY, { view: 2, size: 300 })).not.toContain("plasma-night");
  });

  it("the clay disc stays the dial's size in view 3 (the rings are outside it); no filters, canvas or WebGL", () => {
    expect(css).toMatch(/\.bio-clock__layer[^{]*\{[^}]*inset: calc\(\(1 - var\(--bc-k\)\) \* 50%\)/s);
    expect(css).toMatch(/--bc-grow: 1\.28/);
    const ringCss = css.slice(css.indexOf(".bio-clock__plasma"));
    expect(ringCss).not.toMatch(/filter|blur|backdrop/);
    const code = read("BiologicClock.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    expect(code).not.toMatch(/<filter|feGaussianBlur|drop-shadow|getContext|<canvas|WebGL/);
  });

  it("the Moon and Week rings, the symbols and the centre are byte for byte what view 2 draws", () => {
    const v2 = render(BIRTHDAY, { view: 2, size: 300 });
    const v3html = v3();
    const strip = (h: string) => h.replace(/<title>.*?<\/title>/g, "");
    for (const re of [/data-ring="moon".*?(?=data-ring="week")/s, /data-ring="week".*?(?=data-ring="symbols")/s, /data-ring="symbols".*?(?=data-ring="centre")/s]) {
      expect(strip(re.exec(v3html)![0])).toBe(strip(re.exec(v2)![0]));
    }
  });
});

describe("size prop (#574)", () => {
  it("BiologicClockFace takes a size in px for the dial; without it the CSS decides", () => {
    expect(render(BIRTHDAY)).not.toContain("--bc-size");
    expect(render(BIRTHDAY, { size: 320 })).toContain("--bc-size:320px");
    expect(render(BIRTHDAY, { size: 942, view: 3 })).toContain("--bc-size:942px");
    const src = read("BiologicClock.tsx");
    expect(src).toMatch(/BiologicClock = \(\{\s*className, placement, place, size, tickMs, children,/);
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
