import type { TFunction } from "i18next";
import { tr } from "@/lib/villageCopy";

/**
 * The three lines of a product card (roadmap row 22; docs/templates/course-as-app.md step 2a,
 * docs/specs/shop/concept.md law L9). One shape for the course tile and the shop listing card:
 *
 *   For whom      who it is for, in their words
 *   How it works  the format: length, steps, with whom
 *   The shift     rule 11 (docs/templates/shift-offer.md §1b): When · Before: I could · After: I can
 *
 * The English is the source and lives in the data (a course's `card` in src/data/courseSales.ts, the
 * shop's placeholders in the catalog); each string is translated at render under a stable key with the
 * English as `defaultValue`, the same shape as src/lib/villageCopy.ts.
 */
export type CardCopy = {
  forWhom: string;
  how: string;
  /** Numbers inside `how`, so ru / es can say them in their own grammar: `{{n}} short videos`. */
  howVars?: Record<string, number>;
  /** The three parts of the shift, lower-case, no end mark: «you start something of your own». */
  when: string;
  before: string;
  after: string;
};

/**
 * One short line each: in the course store (one column, 768 px) For whom and How it works stand on one line,
 * the shift on two at most. A test holds every card to these (no card over three short lines).
 */
export const CARD_LIMITS = { forWhom: 60, how: 64, when: 30, before: 30, after: 36 } as const;

export type CardLineKey = "forWhom" | "how" | "shift";
/** `muted`: the line is an example standing in for words the owner has not written yet. */
export type CardLine = { key: CardLineKey; label: string; text: string; muted?: boolean };

/** Fills any `{{name}}` still standing: a `t` that is not ready (server render, tests) returns the form as it is. */
const fill = (text: string, vars: Record<string, string | number> = {}): string =>
  text.replace(/\{\{(\w+)\}\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));

/** The shift as one line, in the reader's language: the form lives in `cardLines.shiftForm`. */
export const shiftText = (
  parts: { when: string; before: string; after: string },
  t?: TFunction,
): string => {
  const english = "When {{when}} · Before: I could {{before}} · After: I can {{after}}";
  return fill(t ? String(t("cardLines.shiftForm", { defaultValue: english, ...parts })) : english, parts);
};

/** The labels, in order, translated: `cardLines.label.<key>`. */
export const CARD_LABELS: Record<CardLineKey, string> = {
  forWhom: "For whom",
  how: "How it works",
  shift: "The shift",
};

/** One label, translated. */
export const cardLabel = (key: CardLineKey, t?: TFunction): string => tr(t, `cardLines.label.${key}`, CARD_LABELS[key]);

/**
 * The three lines of one card, translated. `keyBase` is the catalog path of the card's strings,
 * for a course `courseCard.<slug>`; the parts are `<keyBase>.{forWhom,how,when,before,after}`.
 */
export const cardLines = (card: CardCopy, keyBase: string, t?: TFunction): CardLine[] => {
  const pick = (part: keyof Omit<CardCopy, "howVars">, english: string): string =>
    t ? fill(String(t(`${keyBase}.${part}`, { defaultValue: english, ...(part === "how" ? card.howVars : {}) })), part === "how" ? card.howVars : {}) : english;
  const label = (key: CardLineKey): string => cardLabel(key, t);
  return [
    { key: "forWhom", label: label("forWhom"), text: pick("forWhom", card.forWhom) },
    { key: "how", label: label("how"), text: pick("how", card.how) },
    {
      key: "shift",
      label: label("shift"),
      text: shiftText(
        { when: pick("when", card.when), before: pick("before", card.before), after: pick("after", card.after) },
        t,
      ),
    },
  ];
};

/** Problems with a card's English, for the tests: empty line, over its limit, a capital or a full stop where a part wants none. */
export const cardProblems = (card: CardCopy): string[] => {
  const out: string[] = [];
  (Object.keys(CARD_LIMITS) as (keyof typeof CARD_LIMITS)[]).forEach((k) => {
    const v = card[k];
    if (!v.trim()) out.push(`${k} is empty`);
    else if (v.length > CARD_LIMITS[k]) out.push(`${k} is ${v.length} characters, the limit is ${CARD_LIMITS[k]}`);
  });
  for (const k of ["when", "before", "after"] as const) {
    if (/[.!?]$/.test(card[k].trim())) out.push(`${k} ends with an end mark`);
  }
  return out;
};
