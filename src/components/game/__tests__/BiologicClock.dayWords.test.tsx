import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { getAllCyclesV2, PLANETARY_DAYS } from "@/lib/equilibrium-cycles";
import { BiologicClockFace, phaseWord } from "../BiologicClock";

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

  it.each(DECIDED.map((w, i) => [i, w] as const))("day %i: the centre says «%s» (no text card since #652)", (i, word) => {
    const dial = render(i);
    expect(centreWords(dial)).toContain(word); // the centre text keeps the word as written (lower-cased by CSS)
    expect(dial).not.toContain("bio-clock__name");
  });

  it("no surface of the clock still says «threshold»", () => {
    for (let i = 0; i < 7; i++) expect(render(i).toLowerCase(), `day ${i}`).not.toContain("threshold");
  });
});
