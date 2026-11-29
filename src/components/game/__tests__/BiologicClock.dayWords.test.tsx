import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, PLANETARY_DAYS } from "@/lib/equilibrium-cycles";
import { BiologicClockFace, labelHeightEm, labelIsSingle, phaseWord } from "../BiologicClock";

/**
 * Issue #626 item 3: the week words are the decided ones (spec; commits 7c52860, 69c0924) on every surface.
 * The clock reads `village.clock.dayWord.<i>` from the locale files; this test uses the REAL en table as `t`,
 * so a stale table (Sunday «Threshold») cannot hide behind the engine's own English fallback.
 */
const locale = (lang: string) => JSON.parse(readFileSync(new URL(`../../../locales/${lang}/common.json`, import.meta.url), "utf8"));
const EN = locale("en");
const lookup = (key: string): unknown => key.split(".").reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], EN);

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, opts?: Record<string, unknown>) => {
      const hit = lookup(key);
      const raw = typeof hit === "string" ? hit : String(opts?.defaultValue ?? "");
      return raw.replace(/\{\{(\w+)\}\}/g, (_m, k: string) => String(opts?.[k]));
    },
    i18n: { language: "en" },
  }),
}));
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({
  useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: async () => {} }),
}));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null, BirthdayPrompt: () => null }));

/** Monday … Sunday, the decided words. Keys of the table stay 0–6 (Monday first). */
const DECIDED = ["Envisioning", "Action", "Clarity & comms", "Expansion", "Fun & beauty", "Structure", "Renewal"] as const;
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'");

// Monday 2026-11-23 … Sunday 2026-11-29, 14:52 local (built in local time so the test holds in any zone)
const dayAt = (i: number) => new Date(2026, 10, 23 + i, 14, 52).getTime();
const render = (i: number, extra: Record<string, unknown> = {}) =>
  decode(
    renderToStaticMarkup(
      <MemoryRouter>
        <BiologicClockFace cycles={getAllCyclesV2(dayAt(i), "1985-01-04")} nowMs={dayAt(i)} birthday="1985-01-04" {...extra} />
      </MemoryRouter>,
    ),
  );
const centreWords = (html: string) => [...html.matchAll(/<text[^>]*bio-clock__word[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim());

describe("week words (issue #626 item 3)", () => {
  it("the en short-word table is the decided words, keys 0–6 unchanged", () => {
    const table = EN.village.clock.dayWord as Record<string, string>;
    expect(Object.keys(table)).toEqual(["0", "1", "2", "3", "4", "5", "6"]);
    expect(DECIDED.map((_, i) => table[String(i)])).toEqual([...DECIDED]);
    expect(Object.values(table)).not.toContain("Threshold");
  });

  it("the table says what the engine says: one name per day, never two spellings", () => {
    const table = EN.village.clock.dayWord as Record<string, string>;
    PLANETARY_DAYS.forEach((d, i) => expect(table[String(i)], d.name).toBe(phaseWord(d.energy)));
  });

  it("ru and es carry the same seven keys and no old word (Threshold, Intuition, Beauty, Clarity alone)", () => {
    for (const lang of ["ru", "es"]) {
      const table = locale(lang).village.clock.dayWord as Record<string, string>;
      expect(Object.keys(table), lang).toEqual(["0", "1", "2", "3", "4", "5", "6"]);
      expect(table["0"], lang).not.toMatch(/Интуиция|Intuición/);
      expect(table["6"], lang).not.toMatch(/Порог|Umbral/);
      expect(table["4"], lang).not.toMatch(/^(Красота|Belleza)$/);
      expect(table["2"], lang).not.toMatch(/^(Ясность|Claridad)$/);
    }
  });

  it.each(DECIDED.map((w, i) => [i, w] as const))("day %i: the centre and the card say «%s»", (i, word) => {
    const dial = render(i);
    expect(centreWords(dial)).toContain(word); // the centre text keeps the word as written (lower-cased by CSS)
    const card = render(i, { view: 2 });
    expect(card).toMatch(new RegExp(`bio-clock__name[^>]*>${word}<`));
  });

  it("the «before … / next …» line reads the decided words too (Sunday: before Structure, next Envisioning; Friday: before Expansion, next Structure)", () => {
    expect(render(6, { view: 2 })).toContain("before Structure · next Envisioning, tomorrow");
    expect(render(4, { view: 2 })).toContain("before Expansion · next Structure, tomorrow");
    expect(render(1, { view: 2 })).toContain("before Envisioning · next Clarity & comms, tomorrow");
    expect(render(2, { view: 2 })).toContain("before Action · next Expansion, tomorrow");
    expect(render(3, { view: 2 })).toContain("before Clarity & comms · next Fun & beauty, tomorrow");
    expect(render(5, { view: 2 })).toContain("before Fun & beauty · next Renewal, tomorrow");
    expect(render(0, { view: 2 })).toContain("before Renewal · next Action, tomorrow");
  });

  it("no surface of the clock still says «threshold»", () => {
    for (let i = 0; i < 7; i++) expect(render(i, { view: 3 }).toLowerCase(), `day ${i}`).not.toContain("threshold");
  });
});

describe("Year and Day labels (issue #626 item 5)", () => {
  it("a label whose name and word are the same string is one line", () => {
    expect(labelIsSingle("day", "day")).toBe(true);
    expect(labelIsSingle("Day", " day ")).toBe(true);
    expect(labelIsSingle("day", "evening")).toBe(false);
    expect(labelHeightEm("day", "day")).toBeLessThan(labelHeightEm("day", "evening"));
  });

  it("at 14:52 the part of the day is «day»: view 3 draws it once, with no «day / day» pair", () => {
    const html = render(6, { view: 3, size: 300 });
    const label = new RegExp('data-plasma-label="day".*?</g>', "s").exec(html)?.[0] ?? "";
    expect(label).not.toBe("");
    const texts = [...label.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim());
    expect(texts).toEqual(["day"]);
    // the one line is the bold word, in the part-of-day colour
    expect(label).toMatch(/bio-clock__plasma-label--word/);
    expect(label).not.toMatch(/bio-clock__plasma-label--name/);
  });

  it("in the evening the pair stays: «day / evening»", () => {
    const t = new Date(2026, 10, 29, 19, 30).getTime();
    const html = renderToStaticMarkup(
      <MemoryRouter>
        <BiologicClockFace cycles={getAllCyclesV2(t, "1985-01-04")} nowMs={t} birthday="1985-01-04" view={3} size={300} />
      </MemoryRouter>,
    );
    const label = new RegExp('data-plasma-label="day".*?</g>', "s").exec(html)![0];
    expect([...label.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1].trim())).toEqual(["day", "evening"]);
  });
});
