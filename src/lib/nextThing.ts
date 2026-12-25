import { NEXT_THING_CATALOG, type CatalogItem, type ItemKind } from "@/data/nextThingCatalog";
import {
  BRANCHES,
  TRUNK,
  getNode,
  isTrunkId,
  type Lang,
  type NodeId,
  type ShiftLine,
  type TrunkId,
} from "@/data/nextThingNodes";

/**
 * The one-next-thing recommender: which single item moves the player to the next node of the
 * growth tree. Spec: docs/specs/my-ai/one-next-thing.md.
 *
 * Pure and synchronous, no network, no model, no clock of its own: the caller passes what the
 * player knows, their own history and `now`. Same inputs, same pick. No XP, no comparison to others.
 */

/** What My AI knows about the player (spec §2). Built from the save by `useOneNextThing`. */
export interface KnownResults {
  /** The reveal is done: a top talent is named (T1). */
  topTalent: boolean;
  /** A quality-of-life snapshot exists (T3, with `resourcesDone`). */
  qolDone: boolean;
  /** At least one asset / resource is saved (T3, with `qolDone`). */
  resourcesDone: boolean;
  /** The myth (nearest saved form: the uniqueness phrase) is saved (T4). */
  mythSaved: boolean;
  /** A mission is saved (T5). */
  missionSaved: boolean;
  /** Practices done so far (T6). */
  practiceCount: number;
  /** `journey_victories.step_id` of every recorded victory (T7, T8). */
  victories: string[];
  /** Excalibur signals logged: "A" | "B" | "C" | "D" (T2 needs B). Empty until the signal log exists. */
  signals: string[];
}

export const EMPTY_KNOWN: KnownResults = {
  topTalent: false,
  qolDone: false,
  resourcesDone: false,
  mythSaved: false,
  missionSaved: false,
  practiceCount: 0,
  victories: [],
  signals: [],
};

export type RecStatus = "open" | "taken" | "later" | "expired";

/** One row of `next_thing_recommendations` (the player's own). */
export interface HistoryRow {
  item_id: string;
  kind: ItemKind;
  node: NodeId;
  status: RecStatus;
  /** ISO timestamp. */
  offered_at: string;
  /** ISO timestamp, set when Take / Later / expiry happened. */
  resolved_at: string | null;
}

/** At most one new card per kind per week for these kinds (Sasha 2026-12-19: «1 инфографику в неделю», «один курс за раз»). */
export const WEEKLY_KINDS: readonly ItemKind[] = ["infographic", "course"];
export const WEEK_DAYS = 7;
/** A put-off item sleeps this long, then may return (spec §7, guess). */
export const LATER_SLEEP_DAYS = 14;
/** Practices counted as «a kept rhythm» for T6 (spec §3, guess). */
export const HELD_PRACTICE_MIN = 7;

const DAY_MS = 86_400_000;
const daysBetween = (fromIso: string, now: Date): number => (now.getTime() - new Date(fromIso).getTime()) / DAY_MS;

/** The trunk nodes whose proof is visible in the save (spec §3). */
export function metTrunk(k: KnownResults): Set<TrunkId> {
  const met = new Set<TrunkId>();
  const has = (...ids: string[]) => ids.some((id) => k.victories.includes(id));
  if (k.topTalent) met.add("T1");
  if (k.signals.includes("B")) met.add("T2");
  if (k.qolDone && k.resourcesDone) met.add("T3");
  if (k.mythSaved) met.add("T4");
  if (k.missionSaved) met.add("T5");
  if (k.practiceCount >= HELD_PRACTICE_MIN) met.add("T6");
  if (has("webinar", "first-price", "first-sale")) met.add("T7");
  if (has("mastermind")) met.add("T8");
  // T9 (a stranger got the result without the author) has no proof in the save yet.
  return met;
}

/** A branch node is walked once one of its items was taken (the tree's proof is not in the save). */
const branchWalked = (id: NodeId, history: readonly HistoryRow[]): boolean =>
  history.some((h) => h.node === id && h.status === "taken");

const nodeOpen = (id: NodeId, met: Set<TrunkId>, history: readonly HistoryRow[]): boolean =>
  isTrunkId(id) ? !met.has(id) : !branchWalked(id, history);

/**
 * The nodes the player may walk next, in order (spec §3): unmet trunk nodes whose needs are met,
 * then unwalked branch nodes whose parent trunk node is met, in branch order.
 */
export function detectTargets(k: KnownResults, history: readonly HistoryRow[] = []): NodeId[] {
  const met = metTrunk(k);
  const trunk = TRUNK.filter((n) => !met.has(n.id as TrunkId) && n.needs.every((d) => met.has(d))).map((n) => n.id);
  const branches = BRANCHES.filter(
    (n) => n.parent !== undefined && met.has(n.parent) && n.needs.every((d) => met.has(d)) && !branchWalked(n.id, history),
  ).map((n) => n.id);
  return [...trunk, ...branches];
}

/** The card's reason: the item's own rule-11 line, else its node's (spec §6). */
export function shiftLineFor(item: CatalogItem, lang: Lang): ShiftLine | undefined {
  return item.shift?.[lang] ?? getNode(item.node)?.shift[lang];
}

export type NextThingResult =
  | { status: "none" }
  | { status: "waiting"; row: HistoryRow; item: CatalogItem }
  | { status: "new"; item: CatalogItem; node: NodeId };

const byRank = (a: CatalogItem, b: CatalogItem): number => a.rank - b.rank || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/**
 * The open rows that should be closed as `expired` before a fresh pick: their item left the
 * catalog or their node has been met meanwhile. The caller writes the status; this stays pure.
 */
export function staleOpenRows(
  k: KnownResults,
  history: readonly HistoryRow[],
  catalog: readonly CatalogItem[] = NEXT_THING_CATALOG,
): HistoryRow[] {
  const met = metTrunk(k);
  return history.filter(
    (h) => h.status === "open" && (h.kind === "practice" || !catalog.some((c) => c.kind !== "practice" && c.id === h.item_id) || !nodeOpen(h.node, met, history)),
  );
}

/**
 * The single recommendation (spec §4). Waiting wins; otherwise the first target node with an
 * eligible item gives its lowest-ranked item. Eligible = live, not taken, not sleeping after Later,
 * and its kind not blocked by the weekly cadence.
 */
export function nextThing(
  k: KnownResults,
  history: readonly HistoryRow[],
  catalog: readonly CatalogItem[] = NEXT_THING_CATALOG,
  now: Date = new Date(),
): NextThingResult {
  const stale = new Set(staleOpenRows(k, history, catalog));
  const open = history
    .filter((h) => h.status === "open" && !stale.has(h))
    .sort((a, b) => a.offered_at.localeCompare(b.offered_at))[0];
  if (open) {
    const item = catalog.find((c) => c.id === open.item_id);
    if (item) return { status: "waiting", row: open, item };
  }

  const taken = new Set(history.filter((h) => h.status === "taken").map((h) => h.item_id));
  const sleeping = new Set(
    history
      .filter((h) => h.status === "later" && daysBetween(h.resolved_at ?? h.offered_at, now) < LATER_SLEEP_DAYS)
      .map((h) => h.item_id),
  );
  const kindBlocked = (kind: ItemKind): boolean =>
    WEEKLY_KINDS.includes(kind) && history.some((h) => h.kind === kind && daysBetween(h.offered_at, now) < WEEK_DAYS);

  for (const node of detectTargets(k, history)) {
    const eligible = catalog
      .filter((c) => c.kind !== "practice" && c.node === node && c.live && !taken.has(c.id) && !sleeping.has(c.id) && !kindBlocked(c.kind))
      .sort(byRank);
    if (eligible.length > 0) return { status: "new", item: eligible[0], node };
  }
  return { status: "none" };
}
