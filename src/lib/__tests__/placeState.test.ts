import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { JOURNEY_MAIN, stepOpen, type JourneyItemId } from "@/data/journeySequence";
import { journeyRows } from "@/lib/questBoard";
import { ORACLE_READING, VILLAGE_PLACES, getVillagePlace, type VillagePlaceKey } from "@/data/villagePlaces";
import { GROWTH_STEPS, growthStepClosedLine, growthStepPlace, growthStepState } from "@/modules/library/growthSteps";
import { PlaceState } from "@/components/game/PlaceState";
import {
  awaitingSave,
  closedLine,
  closedShortLine,
  emptyPlaceSave,
  gatedByUnsavedTalent,
  houseLit,
  moveTitle,
  nextJourneyStep,
  nextMove,
  nextMoveCopy,
  openPlaceKeys,
  placeLine,
  placeSaveFromSheet,
  placeState,
  whatChanged,
  type PlaceEvent,
  type PlaceSaveSource,
  type PlaceStateName,
} from "../placeState";

const TUESDAY = new Date("2026-10-27T18:00:00Z");

const place = (key: VillagePlaceKey) => {
  const p = getVillagePlace(key);
  if (!p) throw new Error(`no place ${key}`);
  return p;
};

/** A save in which exactly these Journey steps are done. */
const saveWith = (
  done: JourneyItemId[],
  opts: { offerSaved?: boolean; victories?: string[]; events?: Partial<Record<PlaceEvent, boolean>>; now?: Date } = {},
) => {
  const sheet: PlaceSaveSource = {
    chain: JOURNEY_MAIN.map((i) => ({ id: i.id, done: done.includes(i.id) })),
    offerSaved: opts.offerSaved,
    victories: opts.victories,
  };
  return placeSaveFromSheet(sheet, opts.now ?? TUESDAY, opts.events);
};

const statesOf = (save: ReturnType<typeof saveWith>) =>
  Object.fromEntries(VILLAGE_PLACES.map((p) => [p.key, placeState(p, save)])) as Record<VillagePlaceKey, PlaceStateName>;

describe("placeState: unlock order (§14.3)", () => {
  it("a guest sees Reception next, Quest Board, Academy, Café, FMF and My AI open, everything else closed", () => {
    const s = statesOf(saveWith([]));
    expect(s.reception).toBe("next");
    expect(s.academy).toBe("open");
    expect(s["fire-circle"]).toBe("open");
    expect(s.cafe).toBe("open");
    expect(s.oracle).toBe("open"); // My AI is open to guests, partly lit (issue #224)
    expect(s["quest-board"]).toBe("open");
    for (const k of ["house", "workshop", "market", "coworking", "town-hall"] as const) {
      expect(s[k]).toBe("closed");
    }
  });

  it("an empty save is the same as a guest", () => {
    expect(placeState(place("house"), emptyPlaceSave(TUESDAY))).toBe("closed");
    expect(placeState(place("reception"), emptyPlaceSave(TUESDAY))).toBe("next");
  });

  it("Top Talent saved opens Home; Reception is done; My AI stays open", () => {
    const s = statesOf(saveWith(["find-top-talent"]));
    expect(s.reception).toBe("done");
    expect(s.house).toBe("next"); // mission is the next move, and it lives in the House
    expect(s["quest-board"]).toBe("open");
    expect(s.oracle).toBe("open");
    expect(s.workshop).toBe("closed");
    expect(s.cafe).toBe("open");
    expect(s.market).toBe("closed");
  });

  it("Mission saved opens the Workshop; the Café was already open", () => {
    const s = statesOf(saveWith(["find-top-talent", "discover-mission"]));
    expect(s.workshop).toBe("open");
    expect(s.cafe).toBe("open");
    expect(s.house).toBe("next"); // QoL is next
    expect(s.market).toBe("closed");
    expect(s.coworking).toBe("closed");
  });

  it("the House is done when mission, QoL and assets are; then the Workshop is the next move", () => {
    const s = statesOf(saveWith(["find-top-talent", "discover-mission", "assess-qol", "map-assets"]));
    expect(s.house).toBe("done");
    expect(s.workshop).toBe("next");
  });

  it("Co-working opens on the triad (talent + mission + assets), with QoL skipped and no offer saved", () => {
    const s = statesOf(saveWith(["find-top-talent", "discover-mission", "map-assets"]));
    expect(s.coworking).toBe("open");
    expect(s.market).toBe("closed"); // Market still waits on a saved offer
    expect(s["town-hall"]).toBe("closed");
  });

  it("Co-working stays closed while any of talent, mission or assets is missing", () => {
    for (const done of [
      ["find-top-talent", "discover-mission"],
      ["find-top-talent", "map-assets"],
      ["discover-mission", "map-assets"],
      ["find-top-talent", "discover-mission", "assess-qol"],
    ] as JourneyItemId[][]) {
      expect(placeState(place("coworking"), saveWith(done)), done.join("+")).toBe("closed");
    }
  });

  it("an offer / tagline saved opens Market and Co-working and finishes the Workshop", () => {
    const s = statesOf(
      saveWith(["find-top-talent", "discover-mission", "assess-qol", "map-assets"], { offerSaved: true }),
    );
    expect(s.workshop).toBe("done");
    expect(s.market).toBe("open");
    expect(s.coworking).toBe("open");
    expect(s["town-hall"]).toBe("closed");
  });

  it("Town Hall stays closed until a first sale is recorded", () => {
    const save = saveWith(["find-top-talent", "discover-mission"], { offerSaved: true });
    expect(placeState(place("town-hall"), save)).toBe("closed");
    const sold = saveWith(["find-top-talent", "discover-mission"], { offerSaved: true, events: { "first-sale": true } });
    expect(placeState(place("town-hall"), sold)).toBe("open");
    expect(placeState(place("market"), sold)).toBe("done");
  });

  it("the first-sale victory the player recorded (J12) opens Town Hall and lights the house; no other victory does", () => {
    const base = ["find-top-talent", "discover-mission"] as JourneyItemId[];
    const none = saveWith(base, { offerSaved: true, victories: [] });
    expect(houseLit(none)).toBe(false);

    for (const other of ["webinar", "mastermind", "mastery-practice", "first-price", "journey-step", "academy-welcome"]) {
      const save = saveWith(base, { offerSaved: true, victories: [other] });
      expect(placeState(place("town-hall"), save), other).toBe("closed");
      expect(houseLit(save), other).toBe(false);
    }

    const sold = saveWith(base, { offerSaved: true, victories: ["first-price", "first-sale"] });
    expect(placeState(place("town-hall"), sold)).toBe("open");
    expect(placeState(place("market"), sold)).toBe("done");
    expect(houseLit(sold)).toBe(true);
  });

  it("J10 and J11 victories are read into the save as their own events", () => {
    const save = saveWith(["find-top-talent"], { victories: ["mastery-practice", "first-price"] });
    expect(save.met["mastery-practice"]).toBe(true);
    expect(save.met["first-price"]).toBe(true);
    expect(save.met["first-sale"]).toBeUndefined();
    // A guest, or a save with no victories table, has none of them.
    expect(placeSaveFromSheet({ chain: [] }).met).toEqual({});
  });

  it("R4g: the myth rite opens «Discover your mission» before the top talent is saved", () => {
    const rite = { myth: { sentence: "Теперь я могу…", at: "2026-12-26T00:00:00Z" } } as unknown as PlaceSaveSource["riteShifts"];
    const chain = JOURNEY_MAIN.map((i) => ({ id: i.id, done: false }));
    const without = placeSaveFromSheet({ chain }, TUESDAY);
    const withRite = placeSaveFromSheet({ chain, riteShifts: rite }, TUESDAY);
    expect(without.met["myth-rite"]).toBeUndefined();
    expect(withRite.met["myth-rite"]).toBe(true);
    // Stays the first step while the rite is not walked; after the rite the mission step is open.
    expect(journeyRows(without).find((r) => r.id === "discover-mission")?.state).toBe("closed");
    const after = journeyRows(withRite).find((r) => r.id === "discover-mission");
    expect(after?.state).not.toBe("closed");
    expect(stepOpen(JOURNEY_MAIN.find((i) => i.id === "assess-qol")!, (id) => withRite.met[id as never] === true)).toBe(false);
  });

  it("the single next move is the first step whose requirements are met", () => {
    expect(nextJourneyStep(saveWith([]))).toBe("find-top-talent");
    expect(nextJourneyStep(saveWith(["find-top-talent"]))).toBe("discover-mission");
    expect(nextJourneyStep(saveWith(["find-top-talent", "discover-mission"]))).toBe("assess-qol");
    expect(nextJourneyStep(saveWith(["find-top-talent", "discover-mission", "assess-qol"]))).toBe("map-assets");
  });

  it("at most one place is next", () => {
    for (const done of [[], ["find-top-talent"], ["find-top-talent", "discover-mission"]] as JourneyItemId[][]) {
      const s = statesOf(saveWith(done));
      expect(Object.values(s).filter((v) => v === "next")).toHaveLength(1);
    }
  });
});

describe("placeState: live", () => {
  it("the Academy has no live window (the Nov 4 webinar is past and gone)", () => {
    expect(place("academy").rule.live).toBeUndefined();
    const onTheDay = saveWith([], { now: new Date("2026-11-04T15:30:00Z") });
    expect(placeState(place("academy"), onTheDay)).toBe("open");
  });

  it("FMF is live Monday to Wednesday of each lunar cycle (Mexico City), e.g. Dec 7–9, 2026", () => {
    const at = (iso: string) => placeState(place("fire-circle"), saveWith([], { now: new Date(iso) }));
    expect(at("2026-12-06T23:59:00-06:00")).toBe("open");
    expect(at("2026-12-07T10:00:00-06:00")).toBe("live");
    expect(at("2026-12-08T10:00:00-06:00")).toBe("live");
    expect(at("2026-12-09T22:00:00-06:00")).toBe("live");
    expect(at("2026-12-10T00:00:00-06:00")).toBe("open");
    // a later cycle, through `also`
    expect(at("2027-03-29T10:00:00-06:00")).toBe("live");
  });
});

describe("closed lines come from data (§14.3)", () => {
  it("reads «Opens when <real event>. Inside: <result>.»", () => {
    expect(closedLine(place("house"))).toBe(
      "Opens when your top talent is saved to your account. Inside: your crystal, mission and save file.",
    );
    expect(closedLine(place("workshop"))).toBe(
      "Opens when your mission is saved. Inside: the founders' collective and the tools to build your business.",
    );
    expect(placeLine(place("town-hall"), "closed")).toMatch(/^Opens when your first sale is recorded\. Inside: .+\.$/);
  });

  it("the rail's lock tooltip says «Opens with your first sale.» for Town Hall, and the whole line elsewhere (#443 A2)", () => {
    expect(closedShortLine(place("town-hall"))).toBe("Opens with your first sale.");
    expect(closedShortLine(place("workshop"))).toBe(closedLine(place("workshop")));
    // the long line is untouched: the map and the top bar still read it
    expect(closedLine(place("town-hall"))).toMatch(/^Opens when your first sale is recorded\./);
  });

  it("every place that can be closed has a line, and always-open places have none", () => {
    for (const p of VILLAGE_PLACES) {
      if (p.rule.opens) expect(closedLine(p), p.key).toMatch(/^Opens when .+\. Inside: .+\.$/);
      else expect(closedLine(p), p.key).toBe("");
    }
  });

  it("only Reception, Quest Board, Academy, FMF, Café and My AI are open for a guest", () => {
    const open = VILLAGE_PLACES.filter((p) => !p.rule.opens).map((p) => p.key);
    expect(open.sort()).toEqual(["academy", "cafe", "fire-circle", "oracle", "quest-board", "reception"]);
  });
});

describe("rules point at the Journey, they do not restate it", () => {
  const events: PlaceEvent[] = ["offer-saved", "triad", "mastery-practice", "first-price", "first-sale", "productize-session", "founder-academy", "deeper-access"];
  const known = new Set<string>([...JOURNEY_MAIN.map((i) => i.id), ...events]);

  it("every requirement names a Journey step or a known event", () => {
    const rules = [...VILLAGE_PLACES.map((p) => p.rule), ORACLE_READING.rule, ...GROWTH_STEPS.map((s) => s.rule ?? {})];
    for (const r of rules) {
      if (r.opens) expect(known.has(r.opens), r.opens).toBe(true);
      for (const s of r.steps ?? []) expect(known.has(s), s).toBe(true);
    }
  });

  it("the House opens on the step that the mission step itself requires", () => {
    const mission = JOURNEY_MAIN.find((i) => i.id === "discover-mission");
    expect(mission?.requires).toContain(place("house").rule.opens);
  });
});

describe("rooms below place level", () => {
  it("the Oracle Reading is closed until the top talent is saved, done once the deeper view is bought", () => {
    expect(placeState(ORACLE_READING, emptyPlaceSave(TUESDAY))).toBe("closed");
    expect(placeState(ORACLE_READING, { met: { "find-top-talent": true }, now: TUESDAY })).toBe("open");
    expect(
      placeState(ORACLE_READING, { met: { "find-top-talent": true, "deeper-access": true }, now: TUESDAY }),
    ).toBe("done");
  });

  it("Founder Academy and Mystery School are closed, with their lines; the rest are open", () => {
    const states = Object.fromEntries(GROWTH_STEPS.map((s) => [s.id, growthStepState(s)]));
    expect(states["founder-academy"]).toBe("closed");
    expect(states["integral-mystery-school"]).toBe("closed");
    expect(states["foundational-videos"]).toBe("open");
    const founder = GROWTH_STEPS.find((s) => s.id === "founder-academy")!;
    expect(growthStepClosedLine(founder)).toMatch(/^Opens when .+Private Founder-Market Fit Session\. Inside: .+\.$/);
    expect(growthStepPlace(founder).line).toBe(founder.description);
  });
});

describe("no barrier words in anything a player reads", () => {
  const barrier = /\b(lock(s|ed|ing)?|gate|access denied|unlock(s|ed|ing)?|coming soon)\b/i;
  it("place lines, closed lines and live lines", () => {
    for (const p of VILLAGE_PLACES) {
      expect(p.line, p.key).not.toMatch(barrier);
      expect(closedLine(p), p.key).not.toMatch(barrier);
      expect(p.rule.live?.line ?? "", p.key).not.toMatch(barrier);
    }
    expect(closedLine(ORACLE_READING)).not.toMatch(barrier);
    for (const s of GROWTH_STEPS) expect(growthStepClosedLine(s), s.id).not.toMatch(barrier);
  });
});

describe("PlaceState component", () => {
  const render = (state: PlaceStateName) =>
    renderToStaticMarkup(
      createElement(PlaceState, {
        state,
        scene: "scene",
        line: state === "closed" ? "Opens when your mission is saved. Inside: your offer." : undefined,
        action: createElement("a", { href: "/enter" }, "ENTER"),
      }),
    );

  it("exposes the state for skins to map", () => {
    for (const s of ["closed", "open", "next", "done", "live"] as PlaceStateName[]) {
      expect(render(s)).toContain(`data-place-state="${s}"`);
    }
  });

  it("closed has no ENTER, is aria-disabled and carries its line as text", () => {
    const html = render("closed");
    expect(html).not.toContain("ENTER");
    expect(html).toContain('aria-disabled="true"');
    expect(html).toContain("Opens when your mission is saved. Inside: your offer.");
  });

  it("every other state keeps ENTER and is not aria-disabled", () => {
    for (const s of ["open", "next", "done", "live"] as PlaceStateName[]) {
      const html = render(s);
      expect(html, s).toContain("ENTER");
      expect(html, s).not.toContain("aria-disabled");
    }
  });

  it("next, done and live name themselves in words, not only colour", () => {
    expect(render("next")).toContain(">Next<");
    expect(render("done")).toContain(">Done<");
    expect(render("live")).toContain(">Live<");
  });
});

describe("nextMove: one next move (§14.6)", () => {
  const move = (done: JourneyItemId[], opts: Parameters<typeof saveWith>[1] = {}) =>
    nextMove(VILLAGE_PLACES, saveWith(done, opts));

  it("keeps the call title and route even when the Journey would offer another move", () => {
    const call = { id: "info-S01", title: "Ты не потерян. Ты не назван.", route: "/book", result: "Дар" };
    const m = nextMove(VILLAGE_PLACES, saveWith(["find-top-talent"]), call);
    expect(m).toMatchObject({
      place: { key: "quest-board" }, step: null, callId: call.id, title: call.title, to: call.route,
    });
  });

  it("keeps a guest moon call on the board even when its route is a Reception step", () => {
    const call = { id: "gift", title: "Discover your gift", route: "/zone-of-genius/entry", result: "Gift named" };
    const move = nextMove(VILLAGE_PLACES, saveWith([]), call)!;
    expect(nextMoveCopy(move)).toEqual({ place: "This moon's call", title: call.title, result: call.result });
    expect(move).toMatchObject({
      place: { key: "quest-board" }, callId: call.id, title: call.title, to: call.route,
    });
  });

  it("a guest is sent to Reception, with the result of the test and the real route", () => {
    const m = move([]);
    expect(m?.kind).toBe("step");
    expect(m?.place.key).toBe("reception");
    expect(m?.step).toBe("find-top-talent");
    expect(m?.to).toBe("/zone-of-genius/entry");
    expect(m?.result).toBeTruthy();
  });

  it("follows the Journey: Reception → Home (mission, QoL, assets) → Workshop", () => {
    expect(move(["find-top-talent"])?.place.key).toBe("house");
    expect(move(["find-top-talent"])?.step).toBe("discover-mission");
    expect(move(["find-top-talent", "discover-mission"])?.step).toBe("assess-qol");
    expect(move(["find-top-talent", "discover-mission", "assess-qol"])?.step).toBe("map-assets");
    const m = move(["find-top-talent", "discover-mission", "assess-qol", "map-assets"]);
    expect(m?.place.key).toBe("workshop");
    expect(m?.to).toBe("/ubb");
  });

  it("agrees with the place that glows: its state is next", () => {
    for (const done of [[], ["find-top-talent"], ["find-top-talent", "discover-mission"]] as JourneyItemId[][]) {
      const save = saveWith(done);
      const m = nextMove(VILLAGE_PLACES, save);
      expect(m && placeState(m.place, save)).toBe("next");
    }
  });

  it("marks the optional step as optional", () => {
    expect(move(["find-top-talent", "discover-mission"])?.optional).toBe(true);
    expect(move(["find-top-talent"])?.optional).toBe(false);
  });

  it("every Journey step names what it gives", () => {
    for (const item of JOURNEY_MAIN) expect(item.result, item.id).toBeTruthy();
  });

  it("with the Journey done, a place that is live comes first, else the Quest Board", () => {
    const all = JOURNEY_MAIN.map((i) => i.id);
    const during = move(all, { offerSaved: true, now: new Date("2026-12-08T10:00:00-06:00") });
    expect(during?.kind).toBe("live");
    expect(during?.place.key).toBe("fire-circle");
    const quiet = move(all, { offerSaved: true, now: TUESDAY });
    expect(quiet?.kind).toBe("quests");
    expect(quiet?.place.key).toBe("quest-board");
  });

  it("names the Quest Board once: the title is dropped when it repeats the place", () => {
    const quiet = move(JOURNEY_MAIN.map((i) => i.id), { offerSaved: true, now: TUESDAY });
    expect(quiet?.kind).toBe("quests");
    expect(quiet && moveTitle(quiet)).toBeNull();
    expect(moveTitle({ place: { name: "Quest Board" }, title: "QUEST BOARD" } as never)).toBeNull();
  });

  it("keeps the title when it adds something to the place name", () => {
    const m = move([]);
    expect(m && moveTitle(m)).toBe(m?.title);
  });

  it("a live window does not push aside the next Journey step", () => {
    const m = move(["find-top-talent"], { now: new Date("2026-12-08T10:00:00-06:00") });
    expect(m?.kind).toBe("step");
    expect(m?.step).toBe("discover-mission");
  });
});

describe("whatChanged: what is new since the last visit (§14.6)", () => {
  const seen = (...keys: VillagePlaceKey[]) => new Set<string>(keys);
  const guestOpen: VillagePlaceKey[] = ["reception", "academy", "fire-circle", "cafe", "oracle", "quest-board"];

  it("names nothing when nothing opened", () => {
    const r = whatChanged(VILLAGE_PLACES, seen(...guestOpen), saveWith([]));
    expect(r.fresh).toEqual([]);
    expect(r.line).toBeNull();
  });

  it("Top Talent saved: Home and Waterfall are new and Home is announced", () => {
    const r = whatChanged(VILLAGE_PLACES, seen(...guestOpen), saveWith(["find-top-talent"]));
    expect(r.fresh.map((p) => p.key)).toEqual(["house", "waterfall"]);
    expect(r.line).toBe("Home is open.");
  });

  it("Mission saved: the Workshop is new and speaks", () => {
    const before: VillagePlaceKey[] = [...guestOpen, "house", "waterfall", "quest-board", "oracle"];
    const r = whatChanged(VILLAGE_PLACES, seen(...before), saveWith(["find-top-talent", "discover-mission"]));
    expect(r.fresh.map((p) => p.key)).toEqual(["workshop"]);
    expect(r.line).toBe("The Collective is open.");
  });

  it("Assets saved: Co-working is new", () => {
    const done: JourneyItemId[] = ["find-top-talent", "discover-mission", "assess-qol", "map-assets"];
    const before: VillagePlaceKey[] = [...guestOpen, "house", "waterfall", "quest-board", "oracle", "workshop"];
    const r = whatChanged(VILLAGE_PLACES, seen(...before), saveWith(done));
    expect(r.fresh.map((p) => p.key)).toEqual(["coworking"]);
    expect(r.line).toBe("Co-working is open.");
  });

  it("Offer saved: the stall stands in the Market", () => {
    const done: JourneyItemId[] = ["find-top-talent", "discover-mission", "assess-qol", "map-assets"];
    const before: VillagePlaceKey[] = [...guestOpen, "house", "waterfall", "quest-board", "oracle", "workshop", "coworking"];
    const r = whatChanged(VILLAGE_PLACES, seen(...before), saveWith(done, { offerSaved: true }));
    expect(r.fresh.map((p) => p.key)).toEqual(["market"]);
    expect(r.line).toBe("Your stall stands in the Market.");
  });

  it("a place without its own line says «<Name> is open.»", () => {
    const r = whatChanged([place("cafe")], seen(), saveWith([]));
    expect(r.line).toBe("Café is open.");
  });

  it("a place the village has already seen open is not new again", () => {
    const save = saveWith(["find-top-talent"]);
    const open = openPlaceKeys(VILLAGE_PLACES, save);
    expect(whatChanged(VILLAGE_PLACES, new Set(open), save).line).toBeNull();
  });
});

describe("a guest with a finished test (WP-7b: result first, account only to save)", () => {
  const guest = (done: JourneyItemId[] = []) => saveWith(done, { events: { "guest-result": true } });

  it("the next move is «Keep your light lit», at Home, which stays closed", () => {
    const save = guest();
    const m = nextMove(VILLAGE_PLACES, save);
    expect(m?.kind).toBe("step");
    expect(m?.title).toBe("Keep your light lit");
    expect(JSON.stringify(m).toLowerCase()).not.toContain("window");
    expect(m?.place.key).toBe("house");
    expect(m?.to).toBe("/village/house");
    expect(m?.result).toBeTruthy();
    // The unlock order is untouched: the House opens when the top talent is saved to an account.
    expect(placeState(place("house"), save)).toBe("closed");
  });

  it("every place a guest sees closed waits on the top talent, so «Keep your light lit» is the step that opens it", () => {
    const save = guest();
    const closed = VILLAGE_PLACES.filter((p) => placeState(p, save) === "closed").map((p) => p.key);
    expect(closed.sort()).toEqual(["coworking", "house", "market", "town-hall", "waterfall", "workshop"]);
    expect(awaitingSave(save)).toBe(true);
    // Saving the talent is what the first of them (Home) waits on; the rest wait on later steps.
    expect(place("house").rule.opens).toBe("find-top-talent");
  });

  it("Reception is no longer the glowing next move, and nothing else claims it", () => {
    const s = statesOf(guest());
    // Issue #354: a revealed top talent finishes Reception (it was «open / Unfinished»).
    expect(s.reception).toBe("done");
    expect(Object.values(s)).not.toContain("next");
  });

  it("Reception is still unfinished with no result, and Home reads as gated on the save (issue #354)", () => {
    expect(placeState(place("reception"), saveWith([], { events: { "guest-result": false } }))).not.toBe("done");
    const save = guest();
    expect(gatedByUnsavedTalent(place("house"), save)).toBe(true);
    expect(gatedByUnsavedTalent(place("quest-board"), save)).toBe(false);
    // Places that wait on later steps are plainly «not open yet».
    expect(gatedByUnsavedTalent(place("workshop"), save)).toBe(false);
    // Without a result on the device, or once saved, nothing is gated on the save.
    expect(gatedByUnsavedTalent(place("house"), saveWith([]))).toBe(false);
    expect(gatedByUnsavedTalent(place("house"), guest(["find-top-talent"]))).toBe(false);
  });

  it("once saved, the next move is the mission at Home (J2)", () => {
    const save = guest(["find-top-talent"]);
    const m = nextMove(VILLAGE_PLACES, save);
    expect(m?.step).toBe("discover-mission");
    expect(m?.place.key).toBe("house");
    expect(m?.title).not.toBe("Keep your light lit");
    expect(placeState(place("house"), save)).toBe("next");
    expect(placeState(place("reception"), save)).toBe("done");
  });

  it("without a result on the device, a guest still starts at Reception", () => {
    const m = nextMove(VILLAGE_PLACES, saveWith([], { events: { "guest-result": false } }));
    expect(m?.place.key).toBe("reception");
    expect(m?.step).toBe("find-top-talent");
  });

  it("changes nothing for callers that do not pass the event", () => {
    expect(nextMove(VILLAGE_PLACES, saveWith([]))?.place.key).toBe("reception");
  });
});

describe("Waterfall", () => {
  const waterfall = place("waterfall");

  it("keeps the Water pin clear of the moon and neighbouring pins", () => {
    expect(waterfall).toMatchObject({ element: "water", x: 22, y: 30, to: "/village/waterfall" });
    for (const other of VILLAGE_PLACES) {
      if (other === waterfall) continue;
      expect(Math.hypot(other.x - waterfall.x, other.y - waterfall.y), other.key).toBeGreaterThanOrEqual(12);
    }
  });

  it("requires a saved talent, even after a guest sees their result", () => {
    expect(placeState(waterfall, saveWith([]))).toBe("closed");
    expect(placeState(waterfall, saveWith([], { events: { "guest-result": true } }))).toBe("closed");
    expect(placeState(waterfall, saveWith(["find-top-talent"]))).toBe("open");
  });
});
