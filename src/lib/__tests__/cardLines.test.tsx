// @vitest-environment node
import { createInstance } from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: { auth: { getSession: () => Promise.resolve({ data: { session: null } }) } } }));

import CourseStore from "@/components/game/CourseStore";
import { COURSE_SALES } from "@/data/courseSales";
import { CARD_LIMITS, cardLines, cardProblems, shiftText } from "@/lib/cardLines";
import { parseDraft, FOR_WHOM_MAX, HOW_MAX, SHIFT_MAX } from "@/lib/shopDraft";
import en from "@/locales/en/common.json";
import ru from "@/locales/ru/common.json";
import es from "@/locales/es/common.json";

/** Roadmap row 22: every card carries three short lines, For whom · How it works · The shift (rule 11), in EN / RU / ES. */
const catalogs = { en, ru, es } as const;
const PARTS = ["forWhom", "how", "when", "before", "after"] as const;
const vars = (s: string) => (s.match(/\{\{(\w+)\}\}/g) ?? []).sort();

describe("course card data (row 22)", () => {
  it("every course carries the three lines, none empty, none over its limit", () => {
    expect(COURSE_SALES.length).toBeGreaterThan(0);
    for (const c of COURSE_SALES) expect(cardProblems(c.card), c.slug).toEqual([]);
  });

  it("the shift is three parts, joined by the form: When · Before: I could · After: I can", () => {
    const c = COURSE_SALES[0].card;
    const line = shiftText(c);
    expect(line).toBe(`When ${c.when} · Before: I could ${c.before} · After: I can ${c.after}`);
  });

  it("a card is three lines: the builder returns exactly For whom, How it works, The shift", () => {
    for (const c of COURSE_SALES) {
      const lines = cardLines(c.card, `courseCard.${c.slug}`);
      expect(lines.map((l) => l.key), c.slug).toEqual(["forWhom", "how", "shift"]);
      expect(lines.map((l) => l.label), c.slug).toEqual(["For whom", "How it works", "The shift"]);
      for (const l of lines) expect(l.text.trim().length, `${c.slug} ${l.key}`).toBeGreaterThan(0);
    }
  });

  it("the English catalog is the data's English (numbers filled), so the two never drift", () => {
    for (const c of COURSE_SALES) {
      const row = en.courseCard[c.slug as keyof typeof en.courseCard];
      expect(row, c.slug).toBeTruthy();
      for (const p of PARTS) {
        const filled = (row[p] as string).replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(c.card.howVars?.[k]));
        expect(filled, `${c.slug}.${p}`).toBe(c.card[p]);
      }
    }
  });

  it("ru and es carry every part of every course, with the same numbers in the same slots, and stay short", () => {
    for (const c of COURSE_SALES) {
      for (const lng of ["ru", "es"] as const) {
        const row = catalogs[lng].courseCard[c.slug as keyof typeof en.courseCard];
        expect(row, `${lng} ${c.slug}`).toBeTruthy();
        for (const p of PARTS) {
          const text = row[p] as string;
          expect(text.trim().length, `${lng} ${c.slug}.${p}`).toBeGreaterThan(0);
          expect(vars(text), `${lng} ${c.slug}.${p}`).toEqual(vars(en.courseCard[c.slug as keyof typeof en.courseCard][p] as string));
          expect(text.length, `${lng} ${c.slug}.${p}`).toBeLessThanOrEqual(Math.ceil(CARD_LIMITS[p] * 1.4));
          expect(/[.!?]$/.test(text) && (p === "when" || p === "before" || p === "after"), `${lng} ${c.slug}.${p} ends with an end mark`).toBe(false);
        }
      }
    }
  });

  it("every language names the three labels and the shift form with its three slots", () => {
    for (const lng of ["en", "ru", "es"] as const) {
      const c = catalogs[lng].cardLines;
      expect([c.label.forWhom, c.label.how, c.label.shift].every((s) => s.trim().length > 0), lng).toBe(true);
      expect(vars(c.shiftForm), lng).toEqual(["{{after}}", "{{before}}", "{{when}}"]);
    }
  });
});

const renderIn = (lng: "en" | "ru" | "es") => {
  const i18n = createInstance();
  i18n.use(initReactI18next).init({
    resources: { en: { common: en }, ru: { common: ru }, es: { common: es } },
    lng,
    fallbackLng: "en",
    defaultNS: "common",
    ns: ["common"],
    interpolation: { escapeValue: false },
  });
  return renderToStaticMarkup(
    <I18nextProvider i18n={i18n}>
      <MemoryRouter>
        <CourseStore />
      </MemoryRouter>
    </I18nextProvider>,
  );
};

describe("the course store tiles show the three lines (row 22)", () => {
  const counts = (html: string, re: RegExp) => (html.match(re) ?? []).length;
  for (const [lng, labels] of [
    ["en", ["For whom", "How it works", "The shift"]],
    ["ru", ["Для кого", "Как это устроено", "Сдвиг"]],
    ["es", ["Para quién", "Cómo funciona", "El cambio"]],
  ] as const) {
    it(`${lng}: every tile has exactly three lines, in order, with its labels`, () => {
      const html = renderIn(lng);
      expect(counts(html, /data-testid="store-tile"/g)).toBe(COURSE_SALES.length);
      expect(counts(html, /data-testid="tile-lines"/g)).toBe(COURSE_SALES.length);
      expect(counts(html, /data-line="/g)).toBe(COURSE_SALES.length * 3);
      expect(counts(html, /data-line="forWhom"/g)).toBe(COURSE_SALES.length);
      expect(counts(html, /data-line="how"/g)).toBe(COURSE_SALES.length);
      expect(counts(html, /data-line="shift"/g)).toBe(COURSE_SALES.length);
      for (const l of labels) expect(counts(html, new RegExp(`<dt[^>]*>${l}</dt>`, "g")), `${lng} ${l}`).toBe(COURSE_SALES.length);
      // no placeholder left standing, no key leaking through
      expect(html).not.toMatch(/\{\{|courseCard\.|cardLines\./);
    });
  }

  it("ru: the shift reads Когда · Было: мог · Стало: могу", () => {
    const html = renderIn("ru");
    expect(html).toContain("Когда ");
    expect(html).toContain(" · Было: мог ");
    expect(html).toContain(" · Стало: могу ");
  });

  it("es: the shift reads Cuando · Antes: podía · Ahora: puedo", () => {
    const html = renderIn("es");
    expect(html).toContain("Cuando ");
    expect(html).toContain(" · Antes: podía ");
    expect(html).toContain(" · Ahora: puedo ");
  });
});

describe("the shop listing card's three lines (row 22)", () => {
  it("a draft saved before row 22 still reads, with the three lines empty", () => {
    const d = parseDraft(JSON.stringify({ name: "A", headline: "B", listing: "C", price_ai: 0 }));
    expect([d.forWhom, d.how, d.shift]).toEqual(["", "", ""]);
    expect(d.listing).toBe("C");
  });

  it("the three lines are kept and cut at their limits", () => {
    const d = parseDraft(JSON.stringify({ forWhom: "a".repeat(500), how: "b".repeat(500), shift: "c".repeat(500) }));
    expect([d.forWhom.length, d.how.length, d.shift.length]).toEqual([FOR_WHOM_MAX, HOW_MAX, SHIFT_MAX]);
  });

  it("the form and its placeholders exist in every language", () => {
    for (const lng of ["en", "ru", "es"] as const) {
      const s = catalogs[lng].shop;
      for (const k of ["forWhom", "forWhomHint", "how", "howHint", "shift", "shiftHint"] as const) {
        expect(s.open[k].trim().length, `${lng} shop.open.${k}`).toBeGreaterThan(0);
      }
      for (const k of ["forWhomPlaceholder", "howPlaceholder", "shiftPlaceholder"] as const) {
        expect(s.preview[k].trim().length, `${lng} shop.preview.${k}`).toBeGreaterThan(0);
      }
    }
  });
});
