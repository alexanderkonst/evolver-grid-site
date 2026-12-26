import { describe, expect, it } from "vitest";
import {
  LINE_TO_TREE,
  callItemFor,
  callTitle,
  moonCycle,
  pickMoonCall,
  pickNextThing,
  type CallRow,
} from "../moonCall";
import { EMPTY_LINE_KNOWN, buildLine, type LineKnown } from "@/lib/uniquenessLine";
import { EMPTY_KNOWN, nextThing } from "@/lib/nextThing";
import { NEXT_THING_CATALOG } from "@/data/nextThingCatalog";
import { cycleStartMs } from "@/modules/equilibrium/phasePlan";

const DAY = 86_400_000;
// 2026-12-22 10:00 MST: inside the cycle that opened 2026-11-30 (the next one opens 2026-12-30).
const NOW = Date.parse("2026-12-22T17:00:00Z");
const START = cycleStartMs(NOW);

const line = (over: Partial<LineKnown> = {}, lang: "ru" | "en" | "es" = "en") =>
  buildLine({ ...EMPTY_LINE_KNOWN, ...over }, lang);
const iso = (ms: number) => new Date(ms).toISOString();
const row = (over: Partial<CallRow> & Pick<CallRow, "item_id" | "status">): CallRow => ({
  id: over.item_id,
  kind: "button",
  node: "T1",
  offered_at: iso(START + DAY),
  resolved_at: null,
  ...over,
});

const MYTH_DONE: Partial<LineKnown> = { topTalent: "The Weaver", uniquenessPhrase: "I light coherence" };

describe("moonCycle: one call per moon, on the real sky", () => {
  it("starts at Intending and ends at the next Intending, about one synodic month later", () => {
    const c = moonCycle(NOW);
    expect(c.start).toBe(START);
    expect(c.start).toBeLessThanOrEqual(NOW);
    expect(c.next).toBeGreaterThan(NOW);
    const days = (c.next - c.start) / DAY;
    expect(days).toBeGreaterThan(29);
    expect(days).toBeLessThan(30.1);
  });

  it("the next cycle opens on 2026-12-30 (roadmap 4.3)", () => {
    expect(iso(moonCycle(NOW).next).slice(0, 10)).toBe("2026-12-30");
  });
});

describe("pickMoonCall: the rule reads the Uniqueness line, then the one-next-thing catalog", () => {
  it("a new player is called to name their gift (the line's first node, the catalog's button)", () => {
    const pick = pickMoonCall({ line: line(), known: EMPTY_KNOWN, history: [], now: NOW });
    expect(pick.status).toBe("new");
    if (pick.status !== "new") return;
    expect(pick.step.id).toBe("reveal");
    expect(pick.item.id).toBe("button-top-talent");
    expect(pick.item.node).toBe("T1");
  });

  it("a player at «mission» is called through the line's own door to the mission", () => {
    const pick = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history: [], now: NOW });
    expect(pick.status).toBe("new");
    if (pick.status !== "new") return;
    expect(pick.step.id).toBe("mission");
    expect(pick.item.id).toBe("line-mission");
    expect(pick.item.route).toBe("/rite/mission"); // roadmap 4.2: the mission is walked as a rite
    expect(pick.item.node).toBe(LINE_TO_TREE.mission);
  });

  it("a door taken in an earlier moon gives way to the next item of the same node", () => {
    const history = [row({ item_id: "line-mission", node: "T5", status: "taken", offered_at: iso(START - 20 * DAY), resolved_at: iso(START - 20 * DAY) })];
    const pick = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history, now: NOW });
    expect(pick.status).toBe("new");
    if (pick.status !== "new") return;
    expect(pick.step.id).toBe("mission");
    expect(pick.item.id).toBe("info-S02");
  });

  it("when everything of the node was taken, the line's own door comes back (a door never expires)", () => {
    const history = ["line-mission", "info-S02", "info-ideal-client-01"].map((id) =>
      row({ item_id: id, node: "T5", status: "taken", offered_at: iso(START - 40 * DAY), resolved_at: iso(START - 40 * DAY) }),
    );
    const pick = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history, now: NOW });
    expect(pick.status).toBe("new");
    if (pick.status === "new") expect(pick.item.id).toBe("line-mission");
  });

  it("one per moon: a call already offered this moon is the call, nothing new is picked", () => {
    const history = [row({ item_id: "button-top-talent", status: "open" })];
    const pick = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history, now: NOW });
    expect(pick.status).toBe("this-moon");
    if (pick.status !== "this-moon") return;
    expect(pick.row.item_id).toBe("button-top-talent");
    expect(pick.answer).toBeNull();
  });

  it("an answered call stays this moon's call with its answer: no second call in the same moon", () => {
    for (const status of ["taken", "later"] as const) {
      const history = [row({ item_id: "line-mission", node: "T5", status, resolved_at: iso(START + 2 * DAY) })];
      const pick = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history, now: NOW });
      expect(pick.status).toBe("this-moon");
      if (pick.status === "this-moon") expect(pick.answer).toBe(status);
    }
  });

  it("an unanswered card survives the change of moon", () => {
    const old = row({ id: "old", item_id: "line-mission", node: "T5", status: "open", offered_at: iso(START - 3 * DAY) });
    const pick = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history: [old], now: NOW });
    expect(pick).toMatchObject({ row: old, answer: null });
  });

  it("at Excalibur (no free door on the line) the call comes from the one-next-thing rule", () => {
    const k = { ...EMPTY_KNOWN, topTalent: true, mythSaved: true, missionSaved: true };
    const pick = pickMoonCall({
      line: line({ ...MYTH_DONE, missionTitle: "For founders", offerSaved: true }),
      known: k,
      history: [],
      now: NOW,
    });
    expect(pick.status).toBe("new");
    if (pick.status !== "new") return;
    expect(pick.step.id).toBe("excalibur");
    expect(NEXT_THING_CATALOG.some((c) => c.id === pick.item.id)).toBe(true);
  });

  it("a fallback call at Excalibur keeps its originating step when the board is revisited", () => {
    const k = { ...EMPTY_KNOWN, topTalent: true, mythSaved: true, missionSaved: true, qolDone: true, resourcesDone: true, practiceCount: 7 };
    const input = {
      line: line({ ...MYTH_DONE, missionTitle: "For founders", offerSaved: true }),
      known: k,
      now: NOW,
    };
    const first = pickMoonCall({ ...input, history: [] });
    expect(first.status).toBe("new");
    if (first.status !== "new") return;
    expect(first.step.id).toBe("excalibur");
    // The row as the hook stores it, and the same board visited again later in the moon.
    const stored = row({ id: "fallback", item_id: first.item.id, node: first.item.node, status: "open", offered_at: iso(START + DAY) });
    const again = pickMoonCall({ ...input, history: [stored] });
    expect(again.status).toBe("this-moon");
    if (again.status !== "this-moon") return;
    expect(again.item.id).toBe(first.item.id);
    expect(again.step.id).toBe("excalibur");
    expect(again.step.state).not.toBe("shown");
    expect(again.answer).toBeNull();
  });

  it("same inputs, same call", () => {
    const a = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history: [], now: NOW });
    const b = pickMoonCall({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history: [], now: NOW });
    expect(a).toEqual(b);
  });
});

describe("callItemFor / callTitle: every call item speaks EN, RU and ES", () => {
  it("finds line doors and catalog items by id, and nothing else", () => {
    expect(callItemFor("line-myth")?.route).toBe("/rite/myth"); // roadmap 4.2
    expect(callItemFor("button-top-talent")?.route).toBe("/zone-of-genius/entry");
    expect(callItemFor("nope")).toBeUndefined();
  });

  it("every catalog item and line door has a Spanish title", () => {
    for (const c of NEXT_THING_CATALOG) {
      expect(c.title.es, c.id).toBeTruthy();
    }
    for (const id of ["line-myth", "line-mission", "line-offer"]) {
      const item = callItemFor(id)!;
      for (const l of ["ru", "en", "es"] as const) expect(callTitle(item, l), `${id} ${l}`).toBeTruthy();
    }
  });
});

describe("pickNextThing", () => {
  const state = { line: line(MYTH_DONE), now: NOW, known: EMPTY_KNOWN, history: [] };

  it("reuses the current open call before the line and breaks timestamp ties by row id", () => {
    const a = row({ id: "a", item_id: "button-top-talent", status: "open" });
    const b = row({ id: "b", item_id: "line-mission", status: "open" });
    expect(pickNextThing({ ...state, history: [b, a] })).toMatchObject({ row: a, answer: null });
  });

  it("takes the unfinished step, preferring lower Fibonacci prices then line order", () => {
    const mission = state.line.find((n) => n.state === "here")!;
    const reveal = line()[0];
    expect(pickNextThing(state)).toMatchObject({ source: "line", step: mission });
    for (const price of [3, 5]) {
      const tied = [{ ...reveal, price: 5 }, { ...mission, price }];
      expect(pickNextThing({ ...state, line: tied })).toMatchObject({
        step: { id: price === 3 ? "mission" : "reveal" },
      });
    }
  });

  it("uses v1 when the next line node has no door", () => {
    const atEnd = line({ ...MYTH_DONE, missionTitle: "Teach", offerSaved: true });
    expect(pickNextThing({ ...state, line: atEnd })).toMatchObject({ source: "v1", item: { id: "button-top-talent" } });
  });
});

/** Roadmap 4.3 (judge FAIL #4): each call is answered Беру · Позже · Не моё. «Не моё» is never offered again. */
describe("«Не моё»: a call the player sets aside for good", () => {
  it("counts as this moon's answer: the card goes quiet with the receipt, no second call this moon", () => {
    const pick = pickMoonCall({
      line: line(),
      known: EMPTY_KNOWN,
      history: [row({ item_id: "button-top-talent", status: "not_mine", resolved_at: iso(START + 2 * DAY) })],
      now: NOW,
    });
    expect(pick.status).toBe("this-moon");
    if (pick.status === "this-moon") expect(pick.answer).toBe("not_mine");
  });

  it("is never offered again in a later moon, while «Later» only sleeps", () => {
    const before = START - 40 * DAY;
    const notMine = pickMoonCall({
      line: line(),
      known: EMPTY_KNOWN,
      history: [row({ item_id: "button-top-talent", status: "not_mine", offered_at: iso(before), resolved_at: iso(before) })],
      now: NOW,
    });
    expect(notMine.status).toBe("new");
    if (notMine.status === "new") expect(notMine.item.id).not.toBe("button-top-talent");
  });

  it("is not offered by the catalog fallback either", () => {
    const all = NEXT_THING_CATALOG.filter((c) => c.live).map((c) =>
      row({ id: `nm-${c.id}`, item_id: c.id, status: "not_mine", offered_at: iso(START - 40 * DAY) }),
    );
    const pick = pickNextThing({ line: line({ topTalent: "a", uniquenessPhrase: "b", missionTitle: "c", offerSaved: true }), known: EMPTY_KNOWN, history: all, now: NOW });
    if (pick.status === "new") expect(all.map((r) => r.item_id)).not.toContain(pick.item.id);
  });
});

describe("«Не моё» in the table: an expired row plus a marker", () => {
  it("reads an expired row with its marker as «Не моё», and leaves other expired rows alone", async () => {
    const { withNotMine, notMineStepId, isNotMineStepId } = await import("../moonCall");
    const rows = [
      row({ item_id: "button-top-talent", status: "expired" }),
      row({ item_id: "info-ideal-client-07", status: "expired" }),
      row({ item_id: "line-myth", status: "taken" }),
    ];
    const read = withNotMine(rows, [notMineStepId("button-top-talent"), notMineStepId("line-myth")]);
    expect(read.map((r) => r.status)).toEqual(["not_mine", "expired", "taken"]);
    expect(notMineStepId("course-consciousness-meets-science").length).toBeLessThanOrEqual(40);
    expect(isNotMineStepId(notMineStepId("x"))).toBe(true);
    expect(isNotMineStepId("rite-myth-door")).toBe(false);
  });
});

// Issue #910 (row 5, part 2; card docs/tasks/R5b.md): the order of the rule, and the card that hangs.
describe("pickNextThing: (a) the open call, (b) the line, (c) v1, in that order", () => {
  const EXCALIBUR = line({ ...MYTH_DONE, missionTitle: "For founders", offerSaved: true });
  const known = { ...EMPTY_KNOWN, topTalent: true, mythSaved: true, missionSaved: true };

  it("(a) beats (b): an open call is the card even when the line stands on a different step", () => {
    // The line says «mission», the open row is for «myth»: the open row wins.
    const hanging = row({ id: "hang", item_id: "line-myth", node: "T4", status: "open" });
    const pick = pickNextThing({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history: [hanging], now: NOW });
    expect(pick).toMatchObject({ status: "this-moon", row: hanging, answer: null, item: { id: "line-myth" }, step: { id: "myth" } });
  });

  it("(a) beats (c): an open call is the card at Excalibur too, with the step it was offered at", () => {
    const first = pickNextThing({ line: EXCALIBUR, known, history: [], now: NOW });
    expect(first).toMatchObject({ status: "new", source: "v1" });
    if (first.status !== "new") return;
    const hanging = row({ id: "hang", item_id: first.item.id, node: first.item.node, kind: first.item.kind, status: "open" });
    expect(pickNextThing({ line: EXCALIBUR, known, history: [hanging], now: NOW })).toMatchObject({
      status: "this-moon",
      row: hanging,
      step: { id: "excalibur" },
    });
  });

  it("(b) is read from the line: the step is the one the save leaves unfinished, whatever the v1 rule would say", () => {
    const pick = pickNextThing({ line: line(MYTH_DONE), known, history: [], now: NOW });
    expect(pick).toMatchObject({ status: "new", source: "line", step: { id: "mission" }, item: { id: "line-mission" } });
  });

  it("(c) is the v1 pick only where the line has no free door, and it is the same pick the v1 rule makes", () => {
    const pick = pickNextThing({ line: EXCALIBUR, known, history: [], now: NOW });
    const v1 = nextThing(known, [], NEXT_THING_CATALOG, new Date(NOW));
    expect(v1.status).toBe("new");
    if (pick.status !== "new" || v1.status !== "new") return;
    expect(pick.source).toBe("v1");
    expect(pick.item.id).toBe(v1.item.id);
  });

  it("(b) ties: lower Fibonacci price first; equal prices keep the line's order; the same state gives the same step", () => {
    const [reveal, , , myth] = line();
    const here = (n: typeof reveal, price: number) => ({ ...n, state: "here" as const, price });
    const pick = (a: number, b: number) =>
      pickNextThing({ line: [here(reveal, a), here(myth, b)], known: EMPTY_KNOWN, history: [], now: NOW });
    expect(pick(8, 3)).toMatchObject({ step: { id: "myth" } });
    expect(pick(3, 8)).toMatchObject({ step: { id: "reveal" } });
    expect(pick(5, 5)).toMatchObject({ step: { id: "reveal" } });
    expect(pick(5, 5)).toEqual(pick(5, 5));
  });

  it("the card hangs: with an unanswered row, no new item is picked for any place on the line, in any moon", () => {
    const places = [
      line(),
      line({ topTalent: "The Weaver" }),
      line(MYTH_DONE),
      line({ ...MYTH_DONE, missionTitle: "For founders" }),
      EXCALIBUR,
    ];
    for (const offered of [START + DAY, START - 3 * DAY, START - 70 * DAY]) {
      const hanging = row({ id: "hang", item_id: "button-top-talent", status: "open", offered_at: iso(offered) });
      for (const l of places) {
        const pick = pickNextThing({ line: l, known, history: [hanging], now: NOW });
        expect(pick.status, `a card offered ${(NOW - offered) / DAY} days ago`).toBe("this-moon");
        if (pick.status === "this-moon") expect(pick.row).toBe(hanging);
      }
    }
  });

  it("the card is released only by Take or Later: after either, the next call is a new pick", () => {
    for (const status of ["taken", "later"] as const) {
      const answered = row({ id: "done", item_id: "line-mission", node: "T5", status, offered_at: iso(START - 40 * DAY), resolved_at: iso(START - 40 * DAY) });
      expect(pickNextThing({ line: line(MYTH_DONE), known: EMPTY_KNOWN, history: [answered], now: NOW }).status).toBe("new");
    }
  });
});
