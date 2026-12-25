import { describe, expect, it } from "vitest";
import {
  EMPTY_KNOWN,
  LATER_SLEEP_DAYS,
  WEEKLY_KINDS,
  detectTargets,
  metTrunk,
  nextThing,
  shiftLineFor,
  staleOpenRows,
  type HistoryRow,
  type KnownResults,
} from "../nextThing";
import { NEXT_THING_CATALOG, type CatalogItem } from "@/data/nextThingCatalog";
import { getNode } from "@/data/nextThingNodes";

const NOW = new Date("2026-12-19T12:00:00Z");
const daysAgo = (d: number) => new Date(NOW.getTime() - d * 86_400_000).toISOString();

const item = (over: Partial<CatalogItem> & Pick<CatalogItem, "id" | "node">): CatalogItem => ({
  kind: "infographic",
  rank: 1,
  live: true,
  route: "/x",
  title: { ru: over.id, en: over.id },
  ...over,
});

const known = (over: Partial<KnownResults> = {}): KnownResults => ({ ...EMPTY_KNOWN, ...over });
const row = (over: Partial<HistoryRow> & Pick<HistoryRow, "item_id" | "kind" | "node" | "status">): HistoryRow => ({
  offered_at: daysAgo(1),
  resolved_at: null,
  ...over,
});

describe("metTrunk: proofs read from the save", () => {
  it("an empty save meets nothing", () => {
    expect(metTrunk(known()).size).toBe(0);
  });

  it("T1 needs the reveal; T3 needs QoL and resources together", () => {
    expect(metTrunk(known({ topTalent: true })).has("T1")).toBe(true);
    expect(metTrunk(known({ topTalent: true, qolDone: true })).has("T3")).toBe(false);
    expect(metTrunk(known({ topTalent: true, qolDone: true, resourcesDone: true })).has("T3")).toBe(true);
  });

  it("T7 counts a first price or a first sale; T8 counts the mastermind", () => {
    expect(metTrunk(known({ victories: ["first-price"] })).has("T7")).toBe(true);
    expect(metTrunk(known({ victories: ["mastermind"] })).has("T8")).toBe(true);
    expect(metTrunk(known({ victories: ["mastery-practice"] })).has("T7")).toBe(false);
  });

  it("T9 is never met from data yet", () => {
    expect(metTrunk(known({ topTalent: true, victories: ["first-sale", "mastermind"], practiceCount: 99 })).has("T9")).toBe(false);
  });
});

describe("detectTargets: where the player is", () => {
  it("starts at T1 for an empty save", () => {
    expect(detectTargets(known())[0]).toBe("T1");
  });

  it("moves to the first unmet trunk node whose needs are met", () => {
    const targets = detectTargets(known({ topTalent: true }));
    expect(targets[0]).toBe("T2"); // T2 needs only T1
    expect(targets).toContain("T3");
    expect(targets).not.toContain("T1");
    expect(targets).not.toContain("T5"); // needs T4
  });

  it("opens branch nodes only once their parent is met, after the trunk", () => {
    const before = detectTargets(known({ topTalent: true }));
    expect(before).not.toContain("B2.1");
    const after = detectTargets(known({ topTalent: true, qolDone: true, resourcesDone: true }));
    expect(after).toContain("B2.1");
    expect(after.indexOf("B2.1")).toBeGreaterThan(after.indexOf("T4"));
  });
});

describe("nextThing: the pick rule", () => {
  const catalog = [
    item({ id: "a-t1-info", node: "T1", kind: "infographic", rank: 2 }),
    item({ id: "a-t1-btn", node: "T1", kind: "button", rank: 1 }),
    item({ id: "a-t3-info", node: "T3", kind: "infographic" }),
    item({ id: "a-t2-gap", node: "T2", live: false }),
  ];

  it("picks an item of the target node, lowest rank first", () => {
    const r = nextThing(known(), [], catalog, NOW);
    expect(r.status).toBe("new");
    if (r.status === "new") {
      expect(r.item.id).toBe("a-t1-btn");
      expect(r.node).toBe("T1");
    }
  });

  it("is deterministic: same inputs, same pick", () => {
    const a = nextThing(known(), [], catalog, NOW);
    const b = nextThing(known(), [], [...catalog].reverse(), NOW);
    expect(a).toEqual(b);
  });

  it("skips a node that has no live item instead of waiting on it", () => {
    // T1 met; T2 has only a non-live item, so the pick moves on to T3.
    const r = nextThing(known({ topTalent: true }), [], catalog, NOW);
    expect(r.status === "new" && r.item.id).toBe("a-t3-info");
  });

  it("never offers an item whose node is already met", () => {
    const r = nextThing(known({ topTalent: true }), [], catalog, NOW);
    expect(r.status === "new" && r.node).not.toBe("T1");
  });

  it("returns none when nothing is eligible", () => {
    expect(nextThing(known(), [], [], NOW).status).toBe("none");
  });

  it("prefers live items; a non-live item is never offered", () => {
    const r = nextThing(known(), [], [item({ id: "x", node: "T1", live: false })], NOW);
    expect(r.status).toBe("none");
  });
});

describe("waiting: a recommendation hangs until taken or put off", () => {
  const catalog = [item({ id: "i1", node: "T1" }), item({ id: "b1", node: "T1", kind: "button", rank: 2 })];

  it("returns the open row unchanged, even after weeks", () => {
    const open = row({ item_id: "i1", kind: "infographic", node: "T1", status: "open", offered_at: daysAgo(40) });
    const r = nextThing(known(), [open], catalog, NOW);
    expect(r.status).toBe("waiting");
    if (r.status === "waiting") expect(r.row).toBe(open);
  });

  it("mints nothing new while one is open (so never two open of one kind)", () => {
    const open = row({ item_id: "b1", kind: "button", node: "T1", status: "open" });
    expect(nextThing(known(), [open], catalog, NOW).status).toBe("waiting");
  });

  it("drops a waiting row whose item left the catalog and picks fresh", () => {
    const open = row({ item_id: "gone", kind: "infographic", node: "T1", status: "open" });
    expect(nextThing(known(), [open], catalog, NOW).status).toBe("new");
  });

  it("drops a waiting row whose node the player has meanwhile met", () => {
    const open = row({ item_id: "i1", kind: "infographic", node: "T1", status: "open" });
    const r = nextThing(known({ topTalent: true }), [open], catalog, NOW);
    expect(r.status).not.toBe("waiting");
  });
});

describe("Take and Later", () => {
  const catalog = [item({ id: "b1", node: "T1", kind: "button", rank: 1 }), item({ id: "b2", node: "T1", kind: "button", rank: 2 })];

  it("a taken item never comes back", () => {
    const history = [row({ item_id: "b1", kind: "button", node: "T1", status: "taken", offered_at: daysAgo(100), resolved_at: daysAgo(99) })];
    const r = nextThing(known(), history, catalog, NOW);
    expect(r.status === "new" && r.item.id).toBe("b2");
  });

  it("a Later item sleeps, then may return", () => {
    const sleeping = [row({ item_id: "b1", kind: "button", node: "T1", status: "later", resolved_at: daysAgo(LATER_SLEEP_DAYS - 1) })];
    const r1 = nextThing(known(), sleeping, catalog, NOW);
    expect(r1.status === "new" && r1.item.id).toBe("b2");

    const rested = [row({ item_id: "b1", kind: "button", node: "T1", status: "later", resolved_at: daysAgo(LATER_SLEEP_DAYS + 1) })];
    const r2 = nextThing(known(), rested, catalog, NOW);
    expect(r2.status === "new" && r2.item.id).toBe("b1");
  });

  it("a branch node is walked once one of its items is taken", () => {
    const k = known({ topTalent: true, qolDone: true, resourcesDone: true, missionSaved: true, mythSaved: true });
    const history = [row({ item_id: "p1", kind: "practice", node: "B2.1", status: "taken", resolved_at: daysAgo(2) })];
    expect(detectTargets(k, history)).not.toContain("B2.1");
  });
});

describe("weekly cadence: one infographic and one course a week", () => {
  it("lists infographic and course as the weekly kinds", () => {
    expect([...WEEKLY_KINDS].sort()).toEqual(["course", "infographic"]);
  });

  it("no new infographic within seven days of the last one, whatever became of it", () => {
    const catalog = [item({ id: "i2", node: "T1", kind: "infographic" })];
    const history = [row({ item_id: "i1", kind: "infographic", node: "T1", status: "taken", offered_at: daysAgo(6), resolved_at: daysAgo(5) })];
    expect(nextThing(known(), history, catalog, NOW).status).toBe("none");
  });

  it("a new infographic is allowed after seven days", () => {
    const catalog = [item({ id: "i2", node: "T1", kind: "infographic" })];
    const history = [row({ item_id: "i1", kind: "infographic", node: "T1", status: "taken", offered_at: daysAgo(7), resolved_at: daysAgo(6) })];
    expect(nextThing(known(), history, catalog, NOW).status).toBe("new");
  });

  it("an infographic last week does not block a course or a button", () => {
    const history = [row({ item_id: "i1", kind: "infographic", node: "T1", status: "taken", offered_at: daysAgo(1), resolved_at: daysAgo(1) })];
    for (const kind of ["course", "button"] as const) {
      const catalog = [item({ id: `x-${kind}`, node: "T1", kind })];
      expect(nextThing(known(), history, catalog, NOW).status).toBe("new");
    }
  });

  it("when the weekly kind is blocked the pick falls to the next eligible item", () => {
    const catalog = [item({ id: "i2", node: "T1", kind: "infographic", rank: 1 }), item({ id: "b1", node: "T1", kind: "button", rank: 2 })];
    const history = [row({ item_id: "i1", kind: "infographic", node: "T1", status: "later", offered_at: daysAgo(2), resolved_at: daysAgo(2) })];
    const r = nextThing(known(), history, catalog, NOW);
    expect(r.status === "new" && r.item.id).toBe("b1");
  });
});

describe("shiftLineFor: the card's reason", () => {
  it("uses the node's rule-11 line unless the item has its own", () => {
    const plain = item({ id: "p", node: "T1" });
    expect(shiftLineFor(plain, "ru")?.now).toContain("назвать свой дар");
    const own = item({ id: "o", node: "T1", shift: { ru: { when: "w", was: "a", now: "n" }, en: { when: "w", was: "a", now: "n" } } });
    expect(shiftLineFor(own, "en")?.now).toBe("n");
  });
});

it("never offers or resumes a practice", () => {
  const catalog = [item({ id: "p", kind: "practice", node: "T1" })];
  const open = row({ item_id: "p", kind: "practice", node: "T1", status: "open" });
  expect(nextThing(known(), [], catalog, NOW).status).toBe("none");
  expect(nextThing(known(), [open], catalog, NOW).status).toBe("none");
  expect(staleOpenRows(known(), [open], catalog)).toEqual([open]);
});

describe("the real catalog", () => {
  it("has unique ids, known nodes, a route and a title in both languages", () => {
    const ids = NEXT_THING_CATALOG.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of NEXT_THING_CATALOG) {
      expect(getNode(c.node), c.id).toBeDefined();
      expect(c.route.startsWith("/"), c.id).toBe(true);
      expect(c.title.ru && c.title.en, c.id).toBeTruthy();
      expect(shiftLineFor(c, "ru")?.now, c.id).toBeTruthy();
      expect(shiftLineFor(c, "en")?.now, c.id).toBeTruthy();
    }
  });

  it("gives a brand-new player the reveal first, and never more than one card", () => {
    const r = nextThing(EMPTY_KNOWN, [], NEXT_THING_CATALOG, NOW);
    expect(r.status === "new" && r.node).toBe("T1");
  });

  it("stale open rows are reported for closing", () => {
    const open = row({ item_id: "gone", kind: "infographic", node: "T1", status: "open" });
    expect(staleOpenRows(known(), [open], NEXT_THING_CATALOG)).toEqual([open]);
  });
});
