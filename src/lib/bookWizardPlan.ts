/**
 * Plan builder of the Book Wizard propose path (issue #648, W4 of epic #580; L3 propose path + L4 languages).
 *
 * The same rules as `python3 kit/book_change.py --plan` (docs/templates/book-change.md), computed in the browser from the
 * reader data (src/data/infographicBook.ts) and the list of language-variant files. Pure: no I/O, no writes, no network, no AI.
 * It answers one question before anything is written: what would this change reach?
 *
 * What it can and cannot see, honestly: the reader data carries ids, titles, captions, status, ideas and claims. It does not
 * carry a card's `text:` block, the files' bytes or the Book's lint. So the rules that need only those are exact (what changes,
 * which cards re-render, which variants go stale, how sections reorder, versions, surfaces, blockers of shape), and the rest is
 * named as "checked by the engine" in `notChecked`. The engine's `--plan` stays the authority; the plan here is the preview.
 *
 * Languages (L4): a card's language variants (`B01.es`, `B01.ru`) are one card with `B01`. A wording change to B01 lists every
 * variant as STALE unless the same request changes it too; translation is an explicit step, never silent.
 */
import type { BookChapter, BookClaim } from "@/data/infographicBook";

export const BOOK_REPO = "alexanderkonst/evolver-grid-site";
/** Where change files live, from the repo root (the engine is run from docs/assets/infographics/, where it is `book/changes/`). */
export const CHANGES_DIR = "docs/assets/infographics/book/changes";

export type ChangeKind = "edit-claim" | "edit-title" | "edit-caption" | "rename-term" | "move-card";
export const SUPPORTED: Record<ChangeKind, readonly string[]> = {
  "edit-claim": ["node", "to"],
  "edit-title": ["card", "to"],
  "edit-caption": ["card", "to"],
  "rename-term": ["from", "to"],
  "move-card": ["card", "to"],
};
const PLANNED = ["split-idea", "merge-ideas", "add-idea", "add-language", "restructure"];
export const RENAME_FIELDS = ["title", "caption", "text", "claims"] as const;

export interface ChangeEntry {
  kind: ChangeKind;
  /** edit-claim: "book", a chapter or a section number. */
  node?: string;
  /** edit-title / edit-caption / move-card: a Book card id, or (edit-title / edit-caption) a variant such as "B01.es". */
  card?: string;
  /** rename-term */
  from?: string;
  to: string;
  in?: string[];
  /** move-card placement: a card id of the target section. */
  before?: string;
  after?: string;
  /** edit-claim: Sasha's yes in the request itself. */
  signed?: boolean;
}

export interface ChangeRequest {
  who: string;
  why: string;
  ask: string;
  changes: ChangeEntry[];
}

/** A language variant of a card: `B01.es` is the Spanish variant of `B01`. */
export interface LanguageVariant {
  id: string;
  base: string;
  lang: string;
}

export interface BookData {
  chapters: BookChapter[];
  bookClaim?: BookClaim;
  /** "v0.14.1", from the first line of BOOK.md. */
  bookVersion?: string;
  variants: LanguageVariant[];
  /** Raw text of src/data/courses/*.ts by path, to list where the affected cards are used. Absent: surfaces are not listed. */
  courseFiles?: Record<string, string>;
}

export interface PlanChange {
  kind: ChangeKind;
  summary: string;
  detail: string[];
  ideas: string[];
  cards: string[];
  notes: string[];
  bookBump: "minor" | "major";
}

export interface StaleVariant {
  variant: string;
  base: string;
  lang: string;
  step: string;
}

export interface PlanSurface {
  card: string;
  where: string;
  what: string;
}

export interface Plan {
  id: string;
  who: string;
  date: string;
  changes: PlanChange[];
  rerender: string[];
  rerenderVariants: string[];
  reshuffle: { section: string; before: string[]; after: string[] }[];
  staleVariants: StaleVariant[];
  surfaces: PlanSurface[];
  versions: { book: [string, string] | null; cards: Record<string, [string, string]> };
  warnings: string[];
  blockers: string[];
  /** What the engine checks at --plan / --apply that this preview cannot. */
  notChecked: string[];
}

// ------------------------------------------------------------------ small helpers
const SHORT = 70;

export function short(s: string, n = SHORT): string {
  const t = s.split(/\s+/).filter(Boolean).join(" ");
  return t.length <= n ? t : `${t.slice(0, n - 1)}…`;
}

const q = (s: string) => JSON.stringify(s);

/** Claims compare equal when they differ only in case, spacing or closing punctuation (kit/ideas.py norm). */
export function normClaim(s: string): string {
  return s.trim().replace(/[.!?:;]+$/, "").trim().replace(/\s+/g, " ").toLowerCase();
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const termRe = (term: string) => new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRe(term)}(?![\\p{L}\\p{N}_])`, "gu");

/** Whole-word, case-sensitive (the engine's has_term). */
export function hasTerm(text: string, term: string): boolean {
  return termRe(term).test(text);
}

/** Whole-word, case-sensitive replace (the engine's replace_term). */
export function replaceTerm(text: string, term: string, to: string): string {
  return text.replace(termRe(term), () => to);
}

/** "approved v3.4" -> "approved v3.4.1"; "draft v4" -> "draft v4.0.1"; no version = it was v1 (the engine's bump_status, patch). */
export function bumpStatus(status: string): string {
  const m = /^(\S+)(?:\s+v(\d+)(?:\.(\d+))?(?:\.(\d+))?)?\s*$/.exec(status.trim());
  if (!m) throw new Error(`cannot read status ${JSON.stringify(status)}`);
  const [a, b, c] = [m[2] ?? "1", m[3] ?? "0", m[4] ?? "0"].map(Number);
  return `${m[1]} v${a}.${b}.${c + 1}`;
}

/** The Book's version: minor `v0.14.1` -> `v0.15`; major `v0.14.1` -> `v1.0` (the engine's bump_header). */
export function bumpBookVersion(version: string, kind: "minor" | "major"): string | undefined {
  const m = /^v(\d+)\.(\d+)(?:\.\d+)?$/.exec(version.trim());
  if (!m) return undefined;
  const [a, b] = [Number(m[1]), Number(m[2])];
  return kind === "major" ? `v${a + 1}.0` : `v${a}.${b + 1}`;
}

/** A card moving inside one chapter is a minor change of the Book; to another chapter it restructures it (major). */
export function moveKind(src: string, dst: string): "minor" | "major" {
  return src.split(".")[0] === dst.split(".")[0] ? "minor" : "major";
}

/** `docs/.../book/adp/B01.es.card.yaml` -> { id: "B01.es", base: "B01", lang: "es" }. Anything else is not a variant. */
export function variantFromPath(path: string): LanguageVariant | undefined {
  const m = /([^/\\]+)\.([a-z]{2})\.card\.yaml$/.exec(path);
  return m ? { id: `${m[1]}.${m[2]}`, base: m[1], lang: m[2] } : undefined;
}

export function variantsFromPaths(paths: string[]): LanguageVariant[] {
  const seen = new Map<string, LanguageVariant>();
  for (const p of paths) {
    const v = variantFromPath(p);
    if (v) seen.set(v.id, v);
  }
  return Array.from(seen.values()).sort((a, b) => a.id.localeCompare(b.id));
}

/** A file-name-safe slug of a few words of the ask: "Shorter caption for B03!" -> "shorter-caption-for-b03". */
export function slugify(text: string, max = 40): string {
  const s = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s.slice(0, max).replace(/-+$/g, "");
}

/** Local calendar date, YYYY-MM-DD (the change file is dated the day it is asked for). */
export function today(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

// ------------------------------------------------------------------ the request
/** The shape rules of a change file (the engine's schema_problems). Empty = well-formed. */
export function requestProblems(req: ChangeRequest): string[] {
  const bad: string[] = [];
  for (const [k, d] of [["who", "who asked"], ["why", "the reason"], ["ask", "the ask, verbatim"]] as const) {
    if (!req[k] || !req[k].trim()) bad.push(`${k} is required (${d})`);
  }
  if (!Array.isArray(req.changes) || req.changes.length === 0) return [...bad, "changes is required: at least one change"];
  req.changes.forEach((e, i) => {
    const where = `change ${i + 1}`;
    const kind = e?.kind as string;
    if (PLANNED.includes(kind)) {
      bad.push(`${where}: kind ${q(kind)} is not supported yet (supported: ${Object.keys(SUPPORTED).join(", ")}); do it by hand with docs/templates/book-change.md`);
    } else if (!(kind in SUPPORTED)) {
      bad.push(`${where}: kind ${q(String(kind))} is not one of ${Object.keys(SUPPORTED).join(", ")}`);
    } else {
      for (const k of SUPPORTED[kind as ChangeKind]) {
        const v = (e as unknown as Record<string, unknown>)[k];
        if (typeof v !== "string" || !v.trim()) bad.push(`${where}: ${kind} needs \`${k}\``);
      }
      if (kind === "rename-term" && e.in !== undefined && !e.in.every((f) => (RENAME_FIELDS as readonly string[]).includes(f))) {
        bad.push(`${where}: rename-term \`in\` must be a list from ${RENAME_FIELDS.join(", ")}`);
      }
      if (kind === "move-card" && e.before && e.after) bad.push(`${where}: move-card takes \`before\` or \`after\`, not both`);
    }
  });
  return bad;
}

/** The change file, as YAML the engine reads (every string JSON-quoted: valid YAML, no escaping surprises). */
export function toChangeYaml(req: ChangeRequest): string {
  const str = (s: string) => q(s).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  const L = [`who: ${str(req.who)}`, `why: ${str(req.why)}`, `ask: ${str(req.ask)}`, "changes:"];
  for (const e of req.changes) {
    L.push(`  - kind: ${e.kind}`);
    if (e.node !== undefined) L.push(`    node: ${str(e.node)}`);
    if (e.card !== undefined) L.push(`    card: ${str(e.card)}`);
    if (e.from !== undefined) L.push(`    from: ${str(e.from)}`);
    L.push(`    to: ${str(e.to)}`);
    if (e.in) L.push(`    in: [${e.in.map(str).join(", ")}]`);
    if (e.before) L.push(`    before: ${str(e.before)}`);
    if (e.after) L.push(`    after: ${str(e.after)}`);
    if (e.signed) L.push("    signed: true");
  }
  return `${L.join("\n")}\n`;
}

// ------------------------------------------------------------------ the Book as the reader data says it
interface MNode {
  number: string;
  title: string;
  claim?: string;
  claimStatus?: string;
  coming: boolean;
  cards: string[];
  sections: string[];
}

interface MCard {
  id: string;
  title: string;
  caption?: string;
  status: string;
  ideas?: string[];
  section: string;
}

class Model {
  nodes = new Map<string, MNode>();
  cards = new Map<string, MCard>();
  /** Top-level chapter numbers in order. */
  tops: string[] = [];
  bookClaim?: string;
  variants: LanguageVariant[];

  constructor(data: BookData) {
    this.bookClaim = data.bookClaim?.claim;
    let part: MNode | undefined;
    for (const ch of data.chapters) {
      const node: MNode = {
        number: ch.number,
        title: ch.title,
        claim: ch.claim,
        claimStatus: ch.claimStatus,
        coming: ch.coming,
        cards: ch.cards.map((c) => c.id),
        sections: [],
      };
      this.nodes.set(ch.number, node);
      for (const c of ch.cards) {
        this.cards.set(c.id, { id: c.id, title: c.title, caption: c.caption, status: c.status, ideas: c.ideas ? [...c.ideas] : undefined, section: ch.number });
      }
      if (ch.depth === 1) {
        part = node;
        this.tops.push(ch.number);
      } else if (part && ch.number.startsWith(`${part.number}.`)) {
        part.sections.push(ch.number);
      } else {
        this.tops.push(ch.number);
      }
    }
    this.variants = data.variants.filter((v) => this.cards.has(v.base));
  }

  /** Every card in Book order (a node's own cards, then its sections'). */
  order(): string[] {
    const out: string[] = [];
    const walk = (n: string) => {
      const node = this.nodes.get(n);
      if (!node) return;
      out.push(...node.cards);
      node.sections.forEach(walk);
    };
    this.tops.forEach(walk);
    return out;
  }

  subtree(node: string): string[] {
    if (node === "book") return this.order();
    const n = this.nodes.get(node);
    if (!n) return [];
    return [...n.cards, ...n.sections.flatMap((s) => this.subtree(s))];
  }

  claim(node: string): string | undefined {
    return node === "book" ? this.bookClaim : this.nodes.get(node)?.claim;
  }

  setClaim(node: string, to: string, status: "draft" | "signed") {
    if (node === "book") {
      this.bookClaim = to;
      return;
    }
    const n = this.nodes.get(node);
    if (n) {
      n.claim = to;
      n.claimStatus = status;
    }
  }

  variantsOf(cid: string): LanguageVariant[] {
    return this.variants.filter((v) => v.base === cid);
  }

  variant(id: string): LanguageVariant | undefined {
    return this.variants.find((v) => v.id === id);
  }

  /** Claims anywhere in the tree except `skipNode`'s own: the idea layer's "one claim, one node" rule. */
  claimsElsewhere(skipNode: string): string[] {
    const out: string[] = [];
    if (skipNode !== "book" && this.bookClaim) out.push(this.bookClaim);
    for (const [num, n] of this.nodes) if (num !== skipNode && n.claim) out.push(n.claim);
    for (const c of this.cards.values()) out.push(...(c.ideas ?? []));
    return out;
  }
}

const statusWord = (s?: string) => (s ? s.trim().split(/\s+/)[0] : "");

// ------------------------------------------------------------------ the simulation
interface Entry {
  n: number;
  blockers: string[];
  warnings: string[];
  change: PlanChange;
  /** English cards whose wording changed (they re-render, their status takes a patch, their variants go stale). */
  wording: string[];
  /** Variant ids whose wording this change writes. */
  wordingVariants: string[];
  /** Cards whose spec is touched without a wording change (a move). */
  touched: string[];
  reshuffle: { section: string; before: string[]; after: string[] }[];
}

const newEntry = (n: number, kind: ChangeKind): Entry => ({
  n,
  blockers: [],
  warnings: [],
  change: { kind, summary: "", detail: [], ideas: [], cards: [], notes: [], bookBump: "minor" },
  wording: [],
  wordingVariants: [],
  touched: [],
  reshuffle: [],
});

const block = (en: Entry, msg: string) => void en.blockers.push(`change ${en.n}: ${msg}`);
const warn = (en: Entry, msg: string) => void en.warnings.push(`change ${en.n}: ${msg}`);

function doEditClaim(en: Entry, m: Model, e: ChangeEntry) {
  const node = String(e.node);
  if (node !== "book" && !m.nodes.has(node)) return block(en, `no node ${q(node)} in the Book (use \`book\` or a chapter or section number)`);
  const old = m.claim(node) ?? "";
  const next = String(e.to);
  if (old === next) return block(en, `no change: claim ${node} already reads ${q(short(next))}`);
  if (m.claimsElsewhere(node).some((c) => normClaim(c) === normClaim(next))) {
    return block(en, `the Book would not pass its own checks: duplicate claim: ${q(short(next))} is already said by another node (one claim, one node)`);
  }
  const title = node === "book" ? "the Book" : m.nodes.get(node)!.title;
  const signed = Boolean(e.signed);
  m.setClaim(node, next, signed ? "signed" : "draft");
  const cards = m.subtree(node);
  en.change.summary = `claim ${node}: ${q(short(old, 50))} -> ${q(short(next, 50))}`;
  en.change.ideas = [`claim ${node} (${title}): ${q(old)} -> ${q(next)}`, `cards whose idea this is: ${cards.length ? cards.join(", ") : "none"} (${cards.length})`];
  en.change.notes.push(`claim_status becomes ${signed ? "signed (the request says so)" : "draft: a changed claim needs Sasha’s signature"}`);
  en.change.bookBump = "minor";
}

function doEditText(en: Entry, m: Model, e: ChangeEntry, field: "title" | "caption") {
  const cid = String(e.card);
  const next = String(e.to);
  const card = m.cards.get(cid);
  const variant = card ? undefined : m.variant(cid);
  if (!card && !variant) return block(en, `${cid}: not a card in the Book and not a language variant of one`);
  if (variant) {
    // The variant's own wording is not in the reader data: the engine checks "no change" and renders it.
    en.wordingVariants = [cid];
    en.change.cards = [cid];
    en.change.summary = `${field} of ${cid}: -> ${q(short(next, 45))}`;
    en.change.detail = [`now: ${next}`];
    en.change.notes.push(`a ${variant.lang} variant of ${variant.base}: it is its own change, and it renders`);
    en.change.bookBump = "minor";
    return;
  }
  const c = card!;
  const old = c[field];
  if (old === undefined) return block(en, `${cid}: no top-level \`${field}:\` line in its spec`);
  if (old === next) return block(en, `no change: ${cid} ${field} already reads ${q(short(next))}`);
  c[field] = next;
  if (field === "title" && c.ideas?.[0] && normClaim(c.ideas[0]) === normClaim(old)) {
    c.ideas[0] = next;
    en.change.notes.push("its `ideas:` line followed the title");
  }
  en.wording = [cid];
  en.change.cards = [cid];
  en.change.summary = `${field} of ${cid}: ${q(short(old, 45))} -> ${q(short(next, 45))}`;
  en.change.detail = [`was: ${old}`, `now: ${next}`];
  if (statusWord(c.status) === "approved") {
    warn(en, `${cid} is approved: the new ${field} is not approved until Sasha says so (the request carries his ask)`);
  }
  en.change.bookBump = "minor";
}

function doRenameTerm(en: Entry, m: Model, e: ChangeEntry) {
  const term = String(e.from);
  const to = String(e.to);
  const fields = e.in && e.in.length ? e.in : [...RENAME_FIELDS];
  if (term === to) return block(en, `no change: \`from\` and \`to\` are the same (${q(term)})`);
  const hits: string[] = [];
  for (const cid of m.order()) {
    const c = m.cards.get(cid)!;
    const oldTitle = c.title;
    let hit = false;
    if (fields.includes("title") && hasTerm(c.title, term)) {
      c.title = replaceTerm(c.title, term, to);
      hit = true;
    }
    if (fields.includes("caption") && c.caption && hasTerm(c.caption, term)) {
      c.caption = replaceTerm(c.caption, term, to);
      hit = true;
    }
    if (!hit) continue;
    if (c.title !== oldTitle && c.ideas?.[0] && normClaim(c.ideas[0]) === normClaim(oldTitle)) c.ideas[0] = c.title;
    hits.push(cid);
  }
  const claims: string[] = [];
  if (fields.includes("claims")) {
    for (const node of ["book", ...m.nodes.keys()]) {
      const old = m.claim(node);
      if (old && hasTerm(old, term)) {
        const next = replaceTerm(old, term, to);
        if (m.claimsElsewhere(node).some((c) => normClaim(c) === normClaim(next))) {
          return block(en, `the Book would not pass its own checks: duplicate claim: ${q(short(next))} is already said by another node (one claim, one node)`);
        }
        m.setClaim(node, next, "draft");
        claims.push(node);
      }
    }
  }
  if (hits.length === 0 && claims.length === 0) {
    if (!fields.includes("text")) {
      return block(en, `${q(term)} not found in any title, caption or claim of the Book`);
    }
    warn(en, `${q(term)} is in no title, caption or claim; the cards' \`text:\` blocks are not in the reader data, so the engine's plan is the one that says if it is there`);
  }
  en.wording = hits;
  en.change.cards = hits;
  en.change.ideas = claims.map((n) => `claim ${n} reworded (${q(m.claim(n) ?? "")})`);
  if (claims.length) en.change.notes.push(`claims ${claims.join(", ")} become draft (reworded; Sasha signs)`);
  en.change.summary = `rename ${q(term)} -> ${q(to)} in ${hits.length} card(s)` + (claims.length ? ` and ${claims.length} claim(s)` : "");
  en.change.bookBump = "minor";
}

function doMoveCard(en: Entry, m: Model, e: ChangeEntry) {
  const cid = String(e.card);
  const to = String(e.to);
  const c = m.cards.get(cid);
  if (!c) {
    if (m.variant(cid)) return block(en, `${cid}: a language variant is not in book.yaml; move its English card`);
    return block(en, `${cid}: not a card in the Book and not a language variant of one`);
  }
  const tgt = m.nodes.get(to);
  if (!tgt) return block(en, `no section ${q(to)} in the Book`);
  const src = c.section;
  if (tgt.sections.length) return block(en, `${to} holds sections; name one of them (${tgt.sections.join(", ")})`);
  if (tgt.coming && tgt.cards.length === 0) {
    return block(en, `target section ${to} is to-make and lists no cards: change its status in book.yaml first`);
  }
  const anchor = e.before || e.after;
  if (anchor && (!tgt.cards.includes(anchor) || anchor === cid)) {
    return block(en, `${anchor} is not in section ${to} (its cards: ${tgt.cards.filter((x) => x !== cid).join(", ") || "none"})`);
  }
  const srcBefore = [...m.nodes.get(src)!.cards];
  const afterSrc = srcBefore.filter((x) => x !== cid);
  const base = (src === to ? afterSrc : [...tgt.cards]).filter((x) => x !== cid);
  const k = anchor ? base.indexOf(anchor) + (e.before ? 0 : 1) : base.length;
  const afterTgt = [...base.slice(0, k), cid, ...base.slice(k)];
  if (src === to && afterTgt.join("\u0000") === srcBefore.join("\u0000")) return block(en, `no change: ${cid} already sits there in section ${to}`);
  const tgtBefore = [...tgt.cards];
  m.nodes.get(src)!.cards = afterSrc;
  tgt.cards = afterTgt;
  c.section = to;
  en.change.cards = [cid, ...m.variantsOf(cid).map((v) => v.id)];
  en.touched = [...en.change.cards];
  en.reshuffle = src !== to ? [{ section: src, before: srcBefore, after: afterSrc }, { section: to, before: tgtBefore, after: afterTgt }] : [{ section: to, before: tgtBefore, after: afterTgt }];
  if (src !== to && afterSrc.length === 0) {
    warn(en, `section ${src} is left empty: set \`status: to-make\` in book.yaml or give it a card (the contents would show it bare)`);
  }
  en.change.summary = `move ${cid} from ${src} to ${to}` + (e.before ? ` before ${e.before}` : e.after ? ` after ${e.after}` : "");
  en.change.bookBump = moveKind(src, to);
  if (en.change.bookBump === "major") {
    en.change.notes.push(`restructure: the card changes chapter (${src.split(".")[0]} -> ${to.split(".")[0]}), the Book's version goes up by a major`);
  }
}

/** Where the affected cards are used outside the Book: course data that names the image, and the copy the course serves. */
export function findSurfaces(ids: string[], courseFiles: Record<string, string> | undefined): PlanSurface[] {
  if (!courseFiles) return [];
  const out: PlanSurface[] = [];
  const seen = new Set<string>();
  const push = (s: PlanSurface) => {
    const k = `${s.card}|${s.where}`;
    if (!seen.has(k)) {
      seen.add(k);
      out.push(s);
    }
  };
  const files = Object.keys(courseFiles).sort();
  for (const cid of ids) {
    const pat = new RegExp(`/${escapeRe(cid)}(?:\\.[a-z]{2})?\\.png`);
    const url = new RegExp(`["'\`](/infographics/courses/[^"'\`]*/${escapeRe(cid)}(?:\\.[a-z]{2})?\\.png)["'\`]`);
    for (const path of files) {
      const name = path.split(/[\\/]/).pop();
      courseFiles[path].split("\n").forEach((line, i) => {
        if (!pat.test(line)) return;
        push({ card: cid, where: `src/data/courses/${name}:${i + 1}`, what: "the course names this card's image; the text around it may quote the card" });
        const u = url.exec(line);
        if (u) push({ card: cid, where: `public${u[1]}`, what: "the copy the course serves: copy the re-rendered PNG over it (a manual step)" });
      });
    }
  }
  return out;
}

const NOT_CHECKED = [
  "the cards' `text:` blocks (a term inside a drawing's text) are not in the reader data",
  "the Book's own lint (manifest, idea layer, module rules, card word count and margins) runs in the engine's `--plan` and `--apply`",
  "the exact list of files edited and the wording of language variants",
];

/**
 * The impact set of a change request: the same rules as `book_change.py --plan`, on the reader data.
 * Never throws on a bad request: it returns blockers instead. Writes nothing.
 */
export function buildPlan(req: ChangeRequest, data: BookData, opts: { date?: string } = {}): Plan {
  const date = opts.date ?? today();
  const slug = slugify(req.ask) || slugify(req.changes?.[0]?.kind ?? "") || "change";
  const plan: Plan = {
    id: `${date}-${slug}`,
    who: req.who,
    date,
    changes: [],
    rerender: [],
    rerenderVariants: [],
    reshuffle: [],
    staleVariants: [],
    surfaces: [],
    versions: { book: null, cards: {} },
    warnings: [],
    blockers: requestProblems(req),
    notChecked: NOT_CHECKED,
  };
  if (plan.blockers.length) return plan;

  const m = new Model(data);
  let bookVersion = data.bookVersion;
  const firstBookVersion = data.bookVersion;
  const wording: string[] = [];
  const wordingVariants: string[] = [];
  const changedCards = new Set<string>();

  for (let i = 0; i < req.changes.length; i++) {
    const e = req.changes[i];
    const en = newEntry(i + 1, e.kind);
    switch (e.kind) {
      case "edit-claim":
        doEditClaim(en, m, e);
        break;
      case "edit-title":
        doEditText(en, m, e, "title");
        break;
      case "edit-caption":
        doEditText(en, m, e, "caption");
        break;
      case "rename-term":
        doRenameTerm(en, m, e);
        break;
      case "move-card":
        doMoveCard(en, m, e);
        break;
    }
    plan.blockers.push(...en.blockers);
    plan.warnings.push(...en.warnings);
    if (en.blockers.length) break;
    for (const cid of en.wording) {
      const c = m.cards.get(cid)!;
      const before = plan.versions.cards[cid]?.[0] ?? c.status;
      c.status = bumpStatus(c.status);
      plan.versions.cards[cid] = [before, c.status];
      wording.push(cid);
      changedCards.add(cid);
    }
    wordingVariants.push(...en.wordingVariants);
    for (const cid of en.touched) {
      if (m.cards.has(cid)) changedCards.add(cid);
    }
    if (bookVersion) {
      const next = bumpBookVersion(bookVersion, en.change.bookBump);
      if (next) bookVersion = next;
    }
    plan.changes.push(en.change);
    plan.reshuffle.push(...en.reshuffle);
  }
  if (plan.blockers.length) return plan;

  plan.rerender = m.order().filter((cid) => changedCards.has(cid));
  plan.rerenderVariants = Array.from(new Set(wordingVariants)).sort();
  const changedVariants = new Set(wordingVariants);
  for (const cid of Array.from(new Set(wording)).sort()) {
    for (const v of m.variantsOf(cid)) {
      if (!changedVariants.has(v.id)) {
        plan.staleVariants.push({
          variant: v.id,
          base: cid,
          lang: v.lang,
          step: `translate the new wording of ${cid} into ${v.lang}, then render it; this change does not touch ${v.id}`,
        });
      }
    }
  }
  // One row per section: its order before the first change and after the last.
  const rows = new Map<string, { section: string; before: string[]; after: string[] }>();
  for (const r of plan.reshuffle) {
    const row = rows.get(r.section);
    if (row) row.after = r.after;
    else rows.set(r.section, { ...r });
  }
  plan.reshuffle = Array.from(rows.values()).filter((r) => r.before.join(",") !== r.after.join(","));
  const surfaceIds = Array.from(new Set([...wording, ...plan.rerenderVariants.map((v) => m.variant(v)?.base).filter((b): b is string => Boolean(b))])).sort();
  plan.surfaces = findSurfaces(surfaceIds, data.courseFiles);
  plan.versions.book = bookVersion && firstBookVersion && bookVersion !== firstBookVersion ? [firstBookVersion, bookVersion] : null;
  plan.warnings = Array.from(new Set(plan.warnings));
  return plan;
}

// ------------------------------------------------------------------ Approve: the prefilled GitHub issue for @claude
export interface IssueLink {
  url: string;
  title: string;
  body: string;
  /** docs/assets/infographics/book/changes/YYYY-MM-DD-<slug>.yaml */
  filePath: string;
  yaml: string;
  /** True when the whole request did not fit a link: the issue opens with the header only, and the YAML is copied by hand. */
  tooLong: boolean;
}

/** GitHub refuses very long new-issue URLs; stay well under. */
export const MAX_URL = 7000;

function planLines(plan: Plan): string[] {
  const L = [
    `- cards to re-render (${plan.rerender.length}): ${plan.rerender.join(", ") || "none"}`,
    plan.staleVariants.length
      ? `- language variants now STALE (${plan.staleVariants.length}), translation is an explicit step: ${plan.staleVariants.map((v) => v.variant).join(", ")}`
      : "- language variants stale: none",
  ];
  if (plan.rerenderVariants.length) L.push(`- language variants this request writes and renders: ${plan.rerenderVariants.join(", ")}`);
  if (plan.reshuffle.length) L.push(`- sections whose order changes: ${plan.reshuffle.map((r) => r.section).join(", ")}`);
  if (plan.surfaces.length) L.push(`- other surfaces: ${plan.surfaces.map((s) => `${s.card} ${s.where}`).join("; ")}`);
  if (plan.versions.book) L.push(`- versions: Book ${plan.versions.book[0]} -> ${plan.versions.book[1]}`);
  for (const w of plan.warnings) L.push(`- warning: ${w}`);
  return L;
}

/**
 * The new-issue link the Approve button opens. No write, no API call: the browser opens GitHub, a person presses Submit, and
 * `@claude` takes it from the request (docs/templates/book-change.md: W1 the file, W2 the plan, W4 apply, W5 the steps the engine leaves).
 */
export function buildIssueLink(req: ChangeRequest, plan: Plan, repo: string = BOOK_REPO): IssueLink {
  const file = `${plan.id}.yaml`;
  const filePath = `${CHANGES_DIR}/${file}`;
  const yaml = toChangeYaml(req);
  const title = `Book change: ${short(req.ask, 70)}`;
  const head = [
    "@claude Template: docs/templates/book-change.md (book-change v1.1)",
    "",
    `A change to the Book, asked from the Book navigator (/book/wizard, Wizard W4 of #580). Write the request below as \`${filePath}\` (exactly as it is), then:`,
    "1. From `docs/assets/infographics/`, run `python3 kit/book_change.py --plan` on it and read the plan against the ask. If it is BLOCKED or reaches more than the plan below says, stop and say so in a comment: do not apply.",
    "2. If it matches, `python3 kit/book_change.py --apply` it, do the steps the plan lists and the engine does not (stale language variants are translated only as their own explicit changes, never silently; copy re-rendered PNGs over the course copies), keep `python3 kit/book_build.py --check` and the kit tests green.",
    "3. A changed claim stays `draft` and an approved card is not marked approved again without Sasha's yes in this issue. Open the PR with the trace line and `Template change: …`.",
    "",
  ];
  const tail = ["", "The plan the navigator showed (a preview computed in the browser; the engine's `--plan` is the authority):", ...planLines(plan)];
  const full = [...head, "```yaml", yaml.trimEnd(), "```", ...tail].join("\n");
  const link = (body: string) => `https://github.com/${repo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  let url = link(full);
  let body = full;
  let tooLong = false;
  if (url.length > MAX_URL) {
    tooLong = true;
    body = [...head, `(The request was too long for a link. Paste it here: it is in your clipboard after "Copy request", or it is the YAML in the navigator.)`].join("\n");
    url = link(body);
  }
  return { url, title, body, filePath, yaml, tooLong };
}
