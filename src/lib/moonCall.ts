import { NEXT_THING_CATALOG, type CatalogItem, type ItemKind } from "@/data/nextThingCatalog";
import type { NodeId, TrunkId } from "@/data/nextThingNodes";
import { LATER_SLEEP_DAYS, nextThing, type HistoryRow, type KnownResults } from "@/lib/nextThing";
import { LINE, type LineLang, type LineNodeId, type LineNodeView } from "@/lib/uniquenessLine";
import { cycleStartMs } from "@/modules/equilibrium/phasePlan";

/**
 * The moon call: one call on the Quest Board per moon, in place of the menu (roadmap row 4, step 4.3;
 * row 5 «make it the moon call»). Spec: docs/02-strategy/roadmap.md «Step 4 in detail» 4.3;
 * the board's rules: docs/02-strategy/player-path-v1-quests-2026-12.md §2.
 *
 * Pure and synchronous: the caller passes the player's Uniqueness line (4.4), what My AI knows
 * (row 5), their own call history and `now`. Same inputs, same call. No XP, no streak, no comparison.
 *
 * An open row stays until answered, even across lunar rounds.
 */

/** The line node → the growth-tree trunk node the one-next-thing catalog files it under. */
export const LINE_TO_TREE: Partial<Record<LineNodeId, TrunkId>> = {
  reveal: "T1",
  myth: "T4",
  mission: "T5",
  offer: "T7",
};

export type CallAnswer = "taken" | "later";

/** One row of the player's call history (a `next_thing_recommendations` row, or the guest's copy on the device). */
export type CallRow = HistoryRow & { id: string };

/** A door the call can open: a catalog item or one of the line's own doors. */
export interface CallItem {
  id: string;
  kind: ItemKind;
  node: NodeId;
  route: string;
  title: { ru: string; en: string; es?: string };
}

const LINE_DOOR_PREFIX = "line-";

/** The line's own doors: every node with a free page and a place on the growth tree. */
export const LINE_DOORS: readonly CallItem[] = LINE.flatMap((n) => {
  const node = LINE_TO_TREE[n.id];
  return node && n.to
    ? [{ id: `${LINE_DOOR_PREFIX}${n.id}`, kind: "button" as const, node, route: n.to, title: n.title }]
    : [];
});

const fromCatalog = (c: CatalogItem): CallItem => ({ id: c.id, kind: c.kind, node: c.node, route: c.route, title: c.title });

/** A call item by its stored id (line door or catalog item); undefined when it no longer exists. */
export function callItemFor(id: string): CallItem | undefined {
  const door = LINE_DOORS.find((d) => d.id === id);
  if (door) return door;
  const c = NEXT_THING_CATALOG.find((x) => x.id === id);
  return c ? fromCatalog(c) : undefined;
}

export const callTitle = (item: CallItem, lang: LineLang): string => item.title[lang] ?? item.title.en;

export const isLineDoor = (item: CallItem): boolean => item.id.startsWith(LINE_DOOR_PREFIX);

export interface MoonCycle {
  /** First minute of this moon's Intending (ms). */
  start: number;
  /** First minute of the next moon's Intending (ms): when the next call comes. */
  next: number;
}

const DAY_MS = 86_400_000;

export function moonCycle(now: number): MoonCycle {
  const start = cycleStartMs(now);
  // A synodic month is ~29.5 days; 32 days after the start sits inside the next cycle.
  const next = cycleStartMs(start + 32 * DAY_MS);
  return { start, next };
}

export type MoonCallPick =
  | { status: "none" }
  | { status: "this-moon"; row: CallRow; item: CallItem; step: LineNodeView; answer: CallAnswer | null }
  | { status: "new"; item: CallItem; step: LineNodeView; source: "line" | "v1" };

interface PickInput {
  line: readonly (LineNodeView & { price?: number })[];
  known: KnownResults;
  history: readonly CallRow[];
  now: number;
}

/** The line node a stored call was for: the node of its tree id, else where the player stands. */
function stepFor(item: CallItem, line: readonly LineNodeView[], here: LineNodeView): LineNodeView {
  if (isLineDoor(item)) {
    const id = item.id.slice(LINE_DOOR_PREFIX.length);
    return line.find((n) => n.id === id) ?? here;
  }
  // Where the line has no free door (Excalibur, the container) the call came from the one-next-thing
  // fallback, filed under a tree node that maps back to a different, already shown line step. It keeps
  // the step it was offered at: «here».
  if (doorsFor(here).length === 0) return here;
  const lineId = (Object.keys(LINE_TO_TREE) as LineNodeId[]).find((k) => LINE_TO_TREE[k] === item.node);
  const node = lineId ? line.find((n) => n.id === lineId) : undefined;
  // A call for a node the player has since passed still reads as that node; a branch item reads as «here».
  return node ?? here;
}

/** The doors of one line node, in the rule's order (3). */
function doorsFor(step: LineNodeView): CallItem[] {
  const node = LINE_TO_TREE[step.id];
  if (!node) return [];
  const items = NEXT_THING_CATALOG.filter((c) => c.node === node && c.live)
    .sort((a, b) => a.rank - b.rank || (a.id < b.id ? -1 : 1))
    .map(fromCatalog);
  const door = LINE_DOORS.filter((d) => d.id === `${LINE_DOOR_PREFIX}${step.id}`);
  return [...items.filter((i) => i.kind === "button"), ...door, ...items.filter((i) => i.kind !== "button")];
}

/** Keep the board's answered receipt for the rest of the round. */
export function pickMoonCall(input: PickInput): MoonCallPick {
  const { history, now, line } = input;
  const { start } = moonCycle(now);
  const answered = history.find((r) => Date.parse(r.offered_at) >= start && (r.status === "taken" || r.status === "later"));
  if (answered && !history.some((r) => r.status === "open")) {
    const item = callItemFor(answered.item_id);
    const here = line.find((n) => n.state === "here") ?? line.at(-1);
    if (!item || !here) return { status: "none" };
    return { status: "this-moon", row: answered, item, step: stepFor(item, line, here), answer: answered.status as CallAnswer };
  }
  return pickNextThing(input);
}

export function pickNextThing({ line, known, history, now }: PickInput): MoonCallPick {
  // The line currently has one "here". For simultaneous steps prefer the lowest
  // Fibonacci price, then preserve line order. Unpriced free steps cost zero.
  const here = line.filter((n) => n.state === "here")
    .sort((a, b) => (a.price ?? 0) - (b.price ?? 0))[0];
  const anchor = here ?? line.at(-1);
  if (!anchor) return { status: "none" };

  // Newest first puts this round ahead of any carried open row.
  const open = history.filter((r) => r.status === "open" && Date.parse(r.offered_at) <= now)
    .sort((a, b) => Date.parse(b.offered_at) - Date.parse(a.offered_at) || a.id.localeCompare(b.id))[0];
  if (open) {
    const item = callItemFor(open.item_id);
    if (!item) return { status: "none" };
    return { status: "this-moon", row: open, item, step: stepFor(item, line, anchor), answer: null };
  }

  // 3. The doors of the node the player stands on.
  const taken = new Set(history.filter((r) => r.status === "taken").map((r) => r.item_id));
  const sleeping = new Set(
    history
      .filter((r) => r.status === "later" && now - Date.parse(r.resolved_at ?? r.offered_at) < LATER_SLEEP_DAYS * DAY_MS)
      .map((r) => r.item_id),
  );
  const doors = here ? doorsFor(here) : [];
  if (doors.length > 0) {
    const item = doors.find((d) => !taken.has(d.id) && !sleeping.has(d.id)) ?? doors.find(isLineDoor) ?? doors[0];
    return { status: "new", item, step: here, source: "line" };
  }

  // 4. No free door on the line here: the one-next-thing rule picks.
  const next = nextThing(known, history, NEXT_THING_CATALOG, new Date(now));
  if (next.status === "none") return { status: "none" };
  return { status: "new", item: fromCatalog(next.item), step: anchor, source: "v1" };
}
