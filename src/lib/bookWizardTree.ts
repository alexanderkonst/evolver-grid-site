/**
 * Holon tree of the Book for the read-only navigator at /book/wizard (issue #646, Book Wizard W3, epic #580).
 *
 * Book > chapter > section > idea > card. Pure: it reads the generated reader data
 * (src/data/infographicBook.ts, which carries the idea layer of docs/assets/infographics/book/book.yaml)
 * and returns plain nodes. No I/O, no writes. The page only renders what this returns.
 *
 * An idea is a claim. A section's own claim is its idea, and every card without an idea of its own sits under it.
 * A card whose spec carries `ideas:` says something its section does not: it gets an idea node of its own.
 */
import type { BookCard, BookChapter, BookClaim, BookRelation } from "@/data/infographicBook";

export type WizardLevel = "book" | "chapter" | "section" | "idea" | "card";

export interface WizardRelation {
  kind: BookRelation["kind"];
  /** "out": this node says it relates to `number`; "in": `number` says it relates to this node. */
  direction: "out" | "in";
  /** Chapter or section number of the other end. */
  number: string;
  title: string;
}

export interface WizardNode {
  /** Unique, stable: "book", "ch:3.2", "idea:3.2", "idea:3.2:A01", "card:A01". */
  id: string;
  level: WizardLevel;
  title: string;
  /** Chapter / section number as in book.yaml; absent on the Book, ideas and cards. */
  number?: string;
  /** The claim: the shift this node says. Absent where book.yaml has none. */
  claim?: string;
  claimStatus?: "draft" | "signed";
  /** Cards: status word ("draft", "approved") and version ("v4"). Book: its version ("v0.14.1"). */
  status?: string;
  version?: string;
  caption?: string;
  image?: string;
  /** True for a chapter or section book.yaml marks "(to make)" or lists no cards for. */
  coming?: boolean;
  /** The aside after a chapter title. */
  note?: string;
  relations: WizardRelation[];
  children: WizardNode[];
  /** Ids of every card beneath (the card itself for a card): what a change to this node would touch first. */
  cardIds: string[];
}

export interface BookWizardTree {
  root: WizardNode;
  byId: Map<string, WizardNode>;
  /** id of a node -> id of its parent (the root has none). */
  parentOf: Map<string, string>;
}

/** "draft v4" -> { status: "draft", version: "v4" }; "approved" -> { status: "approved" }. */
export function parseCardStatus(raw: string): { status: string; version?: string } {
  const [status = "", ...rest] = raw.trim().split(/\s+/);
  const version = rest.join(" ");
  return version ? { status, version } : { status };
}

/** The Book's version from the first line of BOOK.md: "# … · v0.14.1 (2026-11-29)" -> "v0.14.1". */
export function parseBookVersion(md: string): string | undefined {
  const first = md.split("\n", 1)[0] ?? "";
  return /·\s*(v\d+(?:\.\d+)*)\b/.exec(first)?.[1];
}

function cardNode(card: BookCard): WizardNode {
  return {
    id: `card:${card.id}`,
    level: "card",
    title: card.title,
    ...(card.ideas?.[0] ? { claim: card.ideas[0] } : {}),
    ...parseCardStatus(card.status),
    ...(card.caption ? { caption: card.caption } : {}),
    image: card.image,
    relations: [],
    children: [],
    cardIds: [card.id],
  };
}

function ideaNode(id: string, claim: string | undefined, status: WizardNode["claimStatus"], cards: BookCard[]): WizardNode {
  return {
    id,
    level: "idea",
    title: claim ?? "(no claim yet)",
    ...(claim ? { claim } : {}),
    ...(status ? { claimStatus: status } : {}),
    relations: [],
    children: cards.map(cardNode),
    cardIds: cards.map((c) => c.id),
  };
}

/** The idea nodes of one chapter or section: its own claim holds the cards without an idea of their own. */
function ideasOf(ch: BookChapter): WizardNode[] {
  if (ch.cards.length === 0) return [];
  const own = ch.cards.filter((c) => c.ideas && c.ideas.length > 0);
  const plain = ch.cards.filter((c) => !(c.ideas && c.ideas.length > 0));
  const out: WizardNode[] = [];
  if (plain.length > 0) out.push(ideaNode(`idea:${ch.number}`, ch.claim, ch.claimStatus, plain));
  for (const c of own) out.push(ideaNode(`idea:${ch.number}:${c.id}`, c.ideas?.[0], undefined, [c]));
  return out;
}

function dedupe(ids: string[]): string[] {
  return Array.from(new Set(ids));
}

export function buildBookWizardTree(
  title: string,
  chapters: BookChapter[],
  bookClaim?: BookClaim,
  bookVersion?: string,
): BookWizardTree {
  const titles = new Map(chapters.map((c) => [c.number, c.title]));
  const nodes = new Map<string, WizardNode>();
  const rootChildren: WizardNode[] = [];
  let part: WizardNode | undefined;

  for (const ch of chapters) {
    const children = ideasOf(ch);
    const node: WizardNode = {
      id: `ch:${ch.number}`,
      level: ch.depth === 1 ? "chapter" : "section",
      title: ch.title,
      number: ch.number,
      ...(ch.claim ? { claim: ch.claim } : {}),
      ...(ch.claimStatus ? { claimStatus: ch.claimStatus } : {}),
      ...(ch.note ? { note: ch.note } : {}),
      ...(ch.coming ? { coming: true } : {}),
      relations: (ch.relates ?? []).map((r) => ({
        kind: r.kind,
        direction: "out" as const,
        number: r.to,
        title: titles.get(r.to) ?? "?",
      })),
      children,
      cardIds: dedupe(children.flatMap((c) => c.cardIds)),
    };
    nodes.set(node.id, node);
    if (ch.depth === 1) {
      part = node;
      rootChildren.push(node);
    } else if (part) {
      // A section follows its part in reading order and numbers as "<part>.N".
      const owner = part.number && ch.number.startsWith(`${part.number}.`) ? part : undefined;
      (owner ?? { children: rootChildren }).children.push(node);
      if (owner) owner.cardIds = dedupe([...owner.cardIds, ...node.cardIds]);
    } else {
      rootChildren.push(node);
    }
  }

  // Incoming relations: who says it relates to this node (what a change here also reaches).
  for (const ch of chapters) {
    for (const r of ch.relates ?? []) {
      nodes.get(`ch:${r.to}`)?.relations.push({
        kind: r.kind,
        direction: "in",
        number: ch.number,
        title: ch.title,
      });
    }
  }

  const root: WizardNode = {
    id: "book",
    level: "book",
    title,
    ...(bookClaim ? { claim: bookClaim.claim, claimStatus: bookClaim.claimStatus } : {}),
    ...(bookVersion ? { version: bookVersion } : {}),
    relations: [],
    children: rootChildren,
    cardIds: dedupe(rootChildren.flatMap((c) => c.cardIds)),
  };

  const byId = new Map<string, WizardNode>([["book", root]]);
  const parentOf = new Map<string, string>();
  const walk = (n: WizardNode) => {
    for (const c of n.children) {
      byId.set(c.id, c);
      parentOf.set(c.id, n.id);
      walk(c);
    }
  };
  walk(root);
  return { root, byId, parentOf };
}

/** The nodes from the Book down to `id`, for the breadcrumb. Empty when `id` is unknown. */
export function pathTo(tree: BookWizardTree, id: string): WizardNode[] {
  const out: WizardNode[] = [];
  let cur: string | undefined = id;
  while (cur) {
    const n = tree.byId.get(cur);
    if (!n) return [];
    out.unshift(n);
    cur = tree.parentOf.get(cur);
  }
  return out;
}
