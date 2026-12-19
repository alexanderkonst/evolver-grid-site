/**
 * Navigation model of the Book of Infographics reader (/game/learn/book), issue #727.
 * Spec: docs/specs/infographics-book/release.md. Etalon: docs/templates/holonavigation.md §13.
 *
 * Pure: it reads the generated reader data (src/data/infographicBook.ts) and answers the questions a
 * reader asks: where am I in the whole, what is before and after me, what else says this.
 *
 * One set of cards, several cuts. The MAIN cut is the Book's own holarchy (book → parts → chapters →
 * cards, as in book.yaml). A PRISM cut regroups the same leaf chapters by a number (2, 3, 4, 6, 7, 12):
 * it is a view, never a copy. Every card is in exactly one slot of every cut, and the order inside a slot
 * is the book's order, so prev/next in any cut walks every card once.
 */
import { BOOK_CHAPTERS, BOOK_TITLE } from "@/data/infographicBook";
import type { BookCard, BookChapter } from "@/data/infographicBook";

export const PRISM_NUMBERS = [2, 3, 4, 6, 7, 12] as const;
export type PrismNumber = (typeof PRISM_NUMBERS)[number];
export type ViewId = "main" | `${PrismNumber}`;

/** A card with the place it has in the main cut. */
export interface Placed {
  card: BookCard;
  /** The chapter that holds the card (a leaf of the holarchy). */
  leaf: BookChapter;
  /** The part of the book (depth 1) the card is in. */
  part: BookChapter;
  /** 0-based position in the main reading order. */
  index: number;
  /** 1-based position inside its leaf chapter. */
  inLeaf: number;
}

export interface ViewSlot {
  key: string;
  /** "Part 3" style short label, e.g. "Inner", "Sitting 4". */
  label: string;
  /** One line: what this slot holds. */
  hint: string;
  /** Leaf chapter numbers in book order. */
  leaves: string[];
  cards: Placed[];
}

export interface BookView {
  id: ViewId;
  /** The number of slots (5 for the main cut: the five parts). */
  count: number;
  name: string;
  /**
   * main cut = the Book's own holarchy; semantic = a proposed reading by meaning (waits for the author's yes);
   * sitting = a mechanical cut of the reading order into N runs of whole chapters of near-equal weight.
   */
  kind: "main" | "semantic" | "sitting";
  blurb: string;
  slots: ViewSlot[];
}

export interface Crumb {
  label: string;
  /** Chapter or part number the crumb points to; absent on the Book (the root). */
  number?: string;
}

export interface Whereabouts {
  placed: Placed;
  view: BookView;
  slot: ViewSlot;
  /** 1-based position of the card in this view's reading order. */
  position: number;
  total: number;
  /** 1-based position of the slot among the view's slots. */
  slotNumber: number;
  /** 1-based position of the card inside its slot. */
  inSlot: number;
  slotTotal: number;
  prev?: Placed;
  next?: Placed;
}

// ---------------------------------------------------------------------------------------------
// The main cut

const hasChildren = (ch: BookChapter, all: BookChapter[]) => all.some((o) => o.number.startsWith(`${ch.number}.`));

/** Part number of a chapter number: "3.2" -> "3". */
export const partNumberOf = (number: string) => number.split(".")[0];

/** Parent number of a chapter number: "3.2" -> "3"; a part has none. */
export const parentNumberOf = (number: string) => (number.includes(".") ? number.slice(0, number.lastIndexOf(".")) : undefined);

export const CHAPTERS: readonly BookChapter[] = BOOK_CHAPTERS;
export const PARTS: readonly BookChapter[] = BOOK_CHAPTERS.filter((c) => c.depth === 1);
/** Leaf chapters: those with no chapter below them. These hold the cards. */
export const LEAVES: readonly BookChapter[] = BOOK_CHAPTERS.filter((c) => !hasChildren(c, BOOK_CHAPTERS));

const chapterByNumber = new Map(BOOK_CHAPTERS.map((c) => [c.number, c]));
export const chapterOf = (number: string) => chapterByNumber.get(number);

/** Every card, in reading order, with its place. */
export const PLACED: readonly Placed[] = (() => {
  const out: Placed[] = [];
  for (const leaf of LEAVES) {
    const part = chapterByNumber.get(partNumberOf(leaf.number)) ?? leaf;
    leaf.cards.forEach((card, i) => out.push({ card, leaf, part, index: out.length, inLeaf: i + 1 }));
  }
  return out;
})();

const placedById = new Map(PLACED.map((p) => [p.card.id, p]));
export const placedOf = (cardId: string) => placedById.get(cardId);

/** Cards under a chapter or part number (a part counts all its chapters). */
export const cardsUnder = (number: string): Placed[] =>
  PLACED.filter((p) => p.leaf.number === number || p.leaf.number.startsWith(`${number}.`));

export const countUnder = (number: string) => cardsUnder(number).length;

/** Breadcrumb for a card or a chapter: Book › Part › Chapter (› the card is the page itself). */
export function breadcrumb(target: { cardId?: string; number?: string }): Crumb[] {
  const root: Crumb = { label: BOOK_TITLE };
  const number = target.number ?? (target.cardId ? placedById.get(target.cardId)?.leaf.number : undefined);
  if (!number) return [root];
  const crumbs: Crumb[] = [root];
  const part = chapterByNumber.get(partNumberOf(number));
  if (part) crumbs.push({ label: `${part.number} ${part.title}`, number: part.number });
  if (number !== partNumberOf(number)) {
    const ch = chapterByNumber.get(number);
    if (ch) crumbs.push({ label: `${ch.number} ${ch.title}`, number: ch.number });
  }
  return crumbs;
}

// ---------------------------------------------------------------------------------------------
// Prism cuts

/** Linear partition: split `weights` into k consecutive non-empty runs of near-equal weight (least sum of squares, so no run is starved). Returns run sizes. */
export function balancedRuns(weights: number[], k: number): number[] {
  const n = weights.length;
  if (k <= 0 || n === 0) return [];
  const runs = Math.min(k, n);
  const prefix = [0];
  for (const w of weights) prefix.push(prefix[prefix.length - 1] + w);
  const sum = (i: number, j: number) => prefix[j] - prefix[i]; // items i..j-1
  const INF = Number.POSITIVE_INFINITY;
  // best[r][j]: least sum of squared run weights when the first j items form r runs
  const best = Array.from({ length: runs + 1 }, () => new Array<number>(n + 1).fill(INF));
  const cut = Array.from({ length: runs + 1 }, () => new Array<number>(n + 1).fill(0));
  best[0][0] = 0;
  for (let r = 1; r <= runs; r++) {
    for (let j = r; j <= n; j++) {
      for (let i = r - 1; i < j; i++) {
        const cost = best[r - 1][i] + sum(i, j) ** 2;
        // strict < keeps the earliest cut, so the answer is deterministic
        if (cost < best[r][j]) {
          best[r][j] = cost;
          cut[r][j] = i;
        }
      }
    }
  }
  const sizes: number[] = [];
  let j = n;
  for (let r = runs; r >= 1; r--) {
    const i = cut[r][j];
    sizes.unshift(j - i);
    j = i;
  }
  return sizes;
}

interface SemanticSlot {
  key: string;
  label: string;
  hint: string;
  leaves: string[];
}

const leafNumbers = LEAVES.map((l) => l.number);
const inRange = (from: string, to: string) => {
  const a = leafNumbers.indexOf(from);
  const b = leafNumbers.indexOf(to);
  return leafNumbers.slice(a, b + 1);
};

/**
 * Proposed readings by meaning (Evolver's draft, waits for Sasha's yes). A cut names, for every leaf chapter,
 * the slot it belongs to. The test checks that each cut covers every leaf exactly once.
 */
const SEMANTIC: Record<"2" | "4", { name: string; blurb: string; slots: SemanticSlot[] }> = {
  "2": {
    name: "Inner · Outer",
    blurb: "Two poles: what you are (potential, seeing yourself, growing) and what you build (the business and the system behind it).",
    slots: [
      { key: "inner", label: "Inner", hint: "Potential, seeing yourself, growing", leaves: ["1", ...inRange("2.1", "2.4"), ...inRange("4.1", "4.3")] },
      { key: "outer", label: "Outer", hint: "The business and the system behind it", leaves: [...inRange("3.1", "3.9"), "5"] },
    ],
  },
  "4": {
    name: "Know · Design · Launch · Grow",
    blurb: "Four movements of one path: know yourself, design the business, launch it, keep growing.",
    slots: [
      { key: "know", label: "Know", hint: "Your potential and your uniqueness", leaves: ["1", ...inRange("2.1", "2.4")] },
      { key: "design", label: "Design", hint: "First principles, client, results, fit", leaves: inRange("3.1", "3.4") },
      { key: "launch", label: "Launch", hint: "From the sword to requests and closes", leaves: inRange("3.5", "3.9") },
      { key: "grow", label: "Grow", hint: "Further learning, integration, the system", leaves: [...inRange("4.1", "4.3"), "5"] },
    ],
  },
};

function slotFor(key: string, label: string, hint: string, leaves: string[]): ViewSlot {
  const set = new Set(leaves);
  const cards = PLACED.filter((p) => set.has(p.leaf.number));
  return { key, label, hint, leaves: leafNumbers.filter((n) => set.has(n)), cards };
}

function mainView(): BookView {
  const slots = PARTS.map((p) =>
    slotFor(`part-${p.number}`, `Part ${p.number}`, p.title, LEAVES.filter((l) => partNumberOf(l.number) === p.number).map((l) => l.number)),
  );
  return {
    id: "main",
    count: slots.length,
    name: "The book",
    kind: "main",
    blurb: "The Book's own cut: parts, chapters, cards, in the order of the game journey.",
    slots,
  };
}

function semanticView(n: 2 | 4): BookView {
  const def = SEMANTIC[String(n) as "2" | "4"];
  return {
    id: String(n) as ViewId,
    count: def.slots.length,
    name: def.name,
    kind: "semantic",
    blurb: def.blurb,
    slots: def.slots.map((s) => slotFor(s.key, s.label, s.hint, s.leaves)),
  };
}

function sittingView(n: 3 | 6 | 7 | 12): BookView {
  const sizes = balancedRuns(LEAVES.map((l) => l.cards.length), n);
  const slots: ViewSlot[] = [];
  let at = 0;
  sizes.forEach((size, i) => {
    const group = LEAVES.slice(at, at + size);
    at += size;
    const first = group[0];
    const last = group[group.length - 1];
    const span = first.number === last.number ? `Chapter ${first.number}` : `Chapters ${first.number} to ${last.number}`;
    slots.push(slotFor(`sitting-${i + 1}`, `Sitting ${i + 1}`, `${span}, from ${first.title}`, group.map((g) => g.number)));
  });
  return {
    id: String(n) as ViewId,
    count: slots.length,
    name: `${n} sittings`,
    kind: "sitting",
    blurb: `The same journey read in ${n} sittings: whole chapters in book order, cut so each sitting weighs about the same.`,
    slots,
  };
}

export const VIEWS: readonly BookView[] = [mainView(), semanticView(2), sittingView(3), semanticView(4), sittingView(6), sittingView(7), sittingView(12)];

const viewById = new Map(VIEWS.map((v) => [v.id, v]));

/** The view for a URL param; anything unknown is the main cut. */
export function viewFromParam(raw: string | null | undefined): BookView {
  return viewById.get((raw ?? "main") as ViewId) ?? VIEWS[0];
}

/** Every card of a view, in its reading order. */
export function viewOrder(view: BookView): Placed[] {
  return view.slots.flatMap((s) => s.cards);
}

/** The slot of `view` that holds a leaf chapter. */
export function slotOfLeaf(view: BookView, leafNumber: string): ViewSlot | undefined {
  return view.slots.find((s) => s.leaves.includes(leafNumber));
}

/** Where a card sits in a view: the "where am I in the whole" answer, with its prev and next. */
export function locate(view: BookView, cardId: string): Whereabouts | undefined {
  const placed = placedById.get(cardId);
  if (!placed) return undefined;
  const order = viewOrder(view);
  const at = order.findIndex((p) => p.card.id === cardId);
  const slotIndex = view.slots.findIndex((s) => s.leaves.includes(placed.leaf.number));
  if (at < 0 || slotIndex < 0) return undefined;
  const slot = view.slots[slotIndex];
  return {
    placed,
    view,
    slot,
    position: at + 1,
    total: order.length,
    slotNumber: slotIndex + 1,
    inSlot: slot.cards.findIndex((p) => p.card.id === cardId) + 1,
    slotTotal: slot.cards.length,
    prev: order[at - 1],
    next: order[at + 1],
  };
}

/** The first card of the chapter before (delta -1) or after (delta +1) the card's chapter, in this view's reading order. */
export function chapterStep(view: BookView, cardId: string, delta: -1 | 1): Placed | undefined {
  const order = viewOrder(view);
  const at = order.findIndex((p) => p.card.id === cardId);
  if (at < 0) return undefined;
  const leaf = order[at].leaf.number;
  if (delta > 0) return order.slice(at + 1).find((p) => p.leaf.number !== leaf);
  const firstOfLeaf = order.findIndex((p) => p.leaf.number === leaf);
  const before = order[firstOfLeaf - 1];
  return before ? order.find((p) => p.leaf.number === before.leaf.number) : undefined;
}

/** Page anchors: the reader's sections and the links that point at them. */
export const slotAnchor = (slot: ViewSlot) => `slot-${slot.key}`;
export const leafAnchor = (number: string) => `ch-${number}`;

// ---------------------------------------------------------------------------------------------
// Search

const fold = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/**
 * Find cards by words. Every word of the query must appear somewhere in the card's title, caption, id or chapter
 * title; results are ranked title first, then caption, then chapter. An empty query finds nothing.
 */
export function searchCards(query: string, limit = 40): Placed[] {
  const words = fold(query).split(/[^\p{L}\p{N}.]+/u).filter(Boolean);
  if (words.length === 0) return [];
  const scored: { p: Placed; score: number }[] = [];
  for (const p of PLACED) {
    const title = fold(p.card.title);
    const caption = fold(p.card.caption ?? "");
    const id = fold(p.card.id);
    const chapter = fold(`${p.leaf.number} ${p.leaf.title} ${p.part.title}`);
    let score = 0;
    let all = true;
    for (const w of words) {
      if (title.includes(w)) score += title.startsWith(w) || title.includes(` ${w}`) ? 6 : 4;
      else if (id === w) score += 5;
      else if (caption.includes(w)) score += 2;
      else if (chapter.includes(w) || id.includes(w)) score += 1;
      else {
        all = false;
        break;
      }
    }
    if (all) scored.push({ p, score });
  }
  scored.sort((a, b) => b.score - a.score || a.p.index - b.p.index);
  return scored.slice(0, limit).map((s) => s.p);
}

// ---------------------------------------------------------------------------------------------
// Counts, for the page and the PR

export interface PartCount {
  number: string;
  title: string;
  chapters: number;
  cards: number;
}

export function countsByPart(): PartCount[] {
  return PARTS.map((p) => ({
    number: p.number,
    title: p.title,
    chapters: LEAVES.filter((l) => partNumberOf(l.number) === p.number).length,
    cards: countUnder(p.number),
  }));
}
