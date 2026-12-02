/**
 * Data loader for the read-only Book Wizard at /book/wizard (issue #580, W3; template book-change.md v1).
 *
 * The Book's holon tree (Book > chapter > section > idea > card) is not stored anywhere new. It is read from
 * what already exists:
 *   - the generated `ideas` block of docs/assets/infographics/BOOK.md (claims, claim status, relations, the
 *     ideas that a card says beyond its section), itself generated from book/book.yaml and the card specs;
 *   - src/data/infographicBook.ts (chapters, cards, titles, captions, images, status = card version);
 *   - the Book's version, from the first line of BOOK.md.
 * BOOK.md stays the single source of truth. This file only reads; it writes nothing and calls nothing.
 *
 * The loader takes the BOOK.md text as an argument (the page passes it in with Vite's ?raw import; the unit
 * test reads the file), and the chapter list, so a test can feed it a small Book.
 */
import { BOOK_CHAPTERS, BOOK_TITLE } from "./infographicBook";
import type { BookCard, BookChapter } from "./infographicBook";

export type WizardLevel = "book" | "chapter" | "section" | "idea" | "card";
export type RelationKind = "supports" | "contrasts" | "precedes" | "example-of";
export type ClaimStatus = "draft" | "signed";

export interface WizardRelation {
  kind: RelationKind;
  /** Id of the node the relation points to (a chapter or section number), or the number as written when it is unknown. */
  to: string;
  label: string;
}

export interface WizardNode {
  /** "book", a chapter or section number ("3", "3.2"), "idea:<card>" or "card:<id>". */
  id: string;
  level: WizardLevel;
  /** The chapter or card title; the claim for an idea; the Book's title for the Book. */
  title: string;
  /** The shift in one complete thought. A card without an idea of its own carries its section's claim (`inherited`). */
  claim: string;
  /** `draft` = not yet signed by Sasha. Absent for a card that inherits. */
  claimStatus?: ClaimStatus;
  inherited?: boolean;
  /** Card caption (cards only). */
  caption?: string;
  /** Card image URL (cards only). */
  image?: string;
  /** The aside the contents give after a chapter title. */
  note?: string;
  /** A chapter still "(to make)" or with nothing in it yet. */
  coming?: boolean;
  /** An idea that a card spec states but whose card is not in the Book yet. */
  unpublished?: boolean;
  /** Version: the Book's for the Book ("v0.14.1"), the card's for a card ("v4"). Middle levels have none of their own. */
  version?: string;
  /** Card status word ("draft" / "approved"), cards only. */
  status?: string;
  parent: string | null;
  /** Child ids in reading order. */
  children: string[];
  /** Every card at or below this node, in reading order. */
  cards: BookCard[];
  /** Relations this node states. */
  relations: WizardRelation[];
  /** Nodes that state a relation to this one. */
  relatedBy: { kind: RelationKind; from: string }[];
}

export interface Wizard {
  rootId: "book";
  nodes: Record<string, WizardNode>;
  /** Book version from the first line of BOOK.md, e.g. "v0.14.1", and its date. */
  version: string;
  date: string;
}

const BLOCK = /<!-- book:begin ideas[^>]*-->\n([\s\S]*?)<!-- book:end ideas -->/;
const RELATION = /^(supports|contrasts|precedes|example-of) → (\S+)(?: (.*))?$/;
const CARD_IDEA = /^idea of card (\S+?)( \(not in the book yet\))?: (.*)$/;
const STATUS_TAIL = /^(.*?) \*\((draft|signed)\)\*$/;

/** The generated `ideas` block of BOOK.md, without its markers. Throws if the markers are gone. */
export function ideasBlock(md: string): string {
  const m = BLOCK.exec(md);
  if (!m) throw new Error("BOOK.md has no `ideas` block (<!-- book:begin ideas … --> … <!-- book:end ideas -->)");
  return m[1];
}

/** "# … · v0.14.1 (2026-11-29)" → { version: "v0.14.1", date: "2026-11-29" }. Throws if the first line has no version. */
export function bookVersion(md: string): { version: string; date: string } {
  const m = /^# .*· (v\d+(?:\.\d+)*) \((\d{4}-\d{2}-\d{2})\)/m.exec(md);
  if (!m) throw new Error("the first line of BOOK.md has no version (# … · vX.Y (YYYY-MM-DD))");
  return { version: m[1], date: m[2] };
}

/** "draft v4" → { status: "draft", version: "v4" }; "approved v3.5" → …; a status with no version has none. */
export function splitStatus(status: string): { status: string; version?: string } {
  const [word, ...rest] = status.trim().split(/\s+/);
  return rest.length ? { status: word, version: rest.join(" ") } : { status: word };
}

function splitClaim(text: string): { claim: string; claimStatus: ClaimStatus } {
  const m = STATUS_TAIL.exec(text);
  return m ? { claim: m[1], claimStatus: m[2] as ClaimStatus } : { claim: text, claimStatus: "signed" };
}

interface Line {
  depth: number;
  text: string;
}

function lines(block: string): Line[] {
  return block
    .split("\n")
    .filter((l) => l.trim() !== "")
    .map((l) => {
      const m = /^( *)- (.*)$/.exec(l);
      if (!m) throw new Error(`ideas block: not a list line: ${l}`);
      return { depth: m[1].length / 2, text: m[2] };
    });
}

function node(partial: Partial<WizardNode> & Pick<WizardNode, "id" | "level" | "title" | "claim" | "parent">): WizardNode {
  return { children: [], cards: [], relations: [], relatedBy: [], ...partial };
}

/**
 * Build the holon tree. Throws when BOOK.md and the reader data disagree (a chapter with no line in the block, a
 * line for a chapter the reader does not have): the page then shows its error boundary, and the test fails first.
 */
export function buildWizard(md: string, chapters: BookChapter[] = BOOK_CHAPTERS, bookTitle: string = BOOK_TITLE): Wizard {
  const { version, date } = bookVersion(md);
  const byNumber = new Map(chapters.map((c) => [c.number, c]));
  const nodes: Record<string, WizardNode> = {};
  const add = (n: WizardNode) => {
    if (nodes[n.id]) throw new Error(`ideas block: ${n.id} appears twice`);
    nodes[n.id] = n;
    if (n.parent) nodes[n.parent].children.push(n.id);
    return n;
  };

  let current: WizardNode | null = null; // the Book or chapter the next relation / idea line belongs to
  let part: WizardNode | null = null; // the last depth-1 chapter: a section's parent
  const seen = new Set<string>();
  const pending: { from: string; rel: WizardRelation }[] = [];

  for (const { text } of lines(ideasBlock(md))) {
    if (text.startsWith("**The Book**: ")) {
      const { claim, claimStatus } = splitClaim(text.slice("**The Book**: ".length));
      current = add(node({ id: "book", level: "book", title: bookTitle, claim, claimStatus, version, parent: null }));
      continue;
    }
    const ch = /^\*\*([\d.]+)\*\* (.*)$/.exec(text);
    if (ch) {
      const data = byNumber.get(ch[1]);
      if (!data) throw new Error(`ideas block names chapter ${ch[1]}, which the reader data does not have`);
      if (!ch[2].startsWith(`${data.title}: `)) throw new Error(`ideas block: chapter ${ch[1]} is not titled "${data.title}"`);
      const { claim, claimStatus } = splitClaim(ch[2].slice(data.title.length + 2));
      const parent = data.depth === 1 ? "book" : part?.id;
      if (!parent || !nodes[parent]) throw new Error(`ideas block: chapter ${ch[1]} has no parent`);
      current = add(
        node({
          id: data.number,
          level: data.depth === 1 ? "chapter" : "section",
          title: data.title,
          claim,
          claimStatus,
          note: data.note,
          coming: data.coming || undefined,
          parent,
        }),
      );
      if (data.depth === 1) part = current;
      seen.add(data.number);
      continue;
    }
    if (!current) throw new Error(`ideas block: a line comes before the Book: ${text}`);
    const rel = RELATION.exec(text);
    if (rel) {
      const relation: WizardRelation = { kind: rel[1] as RelationKind, to: rel[2], label: rel[3] ?? rel[2] };
      current.relations.push(relation);
      pending.push({ from: current.id, rel: relation });
      continue;
    }
    const idea = CARD_IDEA.exec(text);
    if (idea) {
      if (current.level === "book") throw new Error(`ideas block: an idea of card ${idea[1]} sits under the Book`);
      let id = `idea:${idea[1]}`;
      for (let n = 2; nodes[id]; n++) id = `idea:${idea[1]}:${n}`; // a card with several ideas: its main idea first
      add(
        node({
          id,
          level: "idea",
          title: idea[1],
          claim: idea[3],
          claimStatus: "signed", // a card's own idea is its title as approved with the card, not a draft claim
          unpublished: idea[2] ? true : undefined,
          parent: current.id,
        }),
      );
      continue;
    }
    throw new Error(`ideas block: unknown line: ${text}`);
  }

  for (const c of chapters) if (!seen.has(c.number)) throw new Error(`the ideas block has no line for chapter ${c.number} ${c.title}`);

  // Cards: under the card's own idea when the block states one, otherwise directly under the chapter or section.
  for (const c of chapters) {
    const holder = nodes[c.number];
    for (const card of c.cards) {
      const own = holder.children.map((id) => nodes[id]).find((n) => n.level === "idea" && n.title === card.id);
      const parent = own ?? holder;
      const { status, version: cardVersion } = splitStatus(card.status);
      add(
        node({
          id: `card:${card.id}`,
          level: "card",
          title: card.title,
          claim: own ? own.claim : holder.claim,
          claimStatus: own ? own.claimStatus : undefined,
          inherited: own ? undefined : true,
          caption: card.caption,
          image: card.image,
          status,
          version: cardVersion,
          parent: parent.id,
          cards: [card],
        }),
      );
    }
  }
  // Reading order inside a chapter or section: its sections first, then ideas and cards in the manifest's card order
  // (an idea sits where its card is; an idea whose card is not in the Book yet comes last).
  for (const c of chapters) {
    const holder = nodes[c.number];
    const place = (id: string) => {
      const n = nodes[id];
      if (n.level === "section") return -1;
      const cardId = n.level === "idea" ? n.title : n.id.slice("card:".length);
      const at = c.cards.findIndex((k) => k.id === cardId);
      return at < 0 ? c.cards.length : at;
    };
    holder.children = holder.children.map((id, i) => ({ id, i })).sort((a, b) => place(a.id) - place(b.id) || a.i - b.i).map((x) => x.id);
  }
  // An idea node is titled by its claim for the reader; its `title` held the card id only to order and match above.
  for (const n of Object.values(nodes)) if (n.level === "idea") n.title = n.claim;

  // Cards at every level: the subtree, in reading order.
  const collect = (id: string): BookCard[] => {
    const n = nodes[id];
    if (n.level !== "card") n.cards = n.children.flatMap(collect);
    return n.cards;
  };
  collect("book");

  // Relations: resolve the target to a node id and record the reverse side.
  for (const { from, rel } of pending) {
    if (nodes[rel.to]) {
      rel.label = nodes[rel.to].title;
      nodes[rel.to].relatedBy.push({ kind: rel.kind, from });
    }
  }
  return { rootId: "book", nodes, version, date };
}

/** Ids from the Book down to `id`, for the breadcrumb. */
export function pathTo(wizard: Wizard, id: string): string[] {
  const out: string[] = [];
  for (let cur: string | null = id; cur; cur = wizard.nodes[cur]?.parent ?? null) {
    if (!wizard.nodes[cur]) break;
    out.unshift(cur);
  }
  return out;
}

export const LEVEL_LABEL: Record<WizardLevel, string> = {
  book: "Book",
  chapter: "Chapter",
  section: "Section",
  idea: "Idea",
  card: "Card",
};
