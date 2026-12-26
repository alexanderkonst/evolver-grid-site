import type { TFunction } from "i18next";
import { JOURNEY_MAIN, stepOpen, type JourneyItemId } from "@/data/journeySequence";
import type { LineShifts } from "@/lib/initiationRite";
import { journeyStepLabel } from "@/lib/journeyLabels";
import { placeName, placeTagline, tr } from "@/lib/villageCopy";

/**
 * placeState — one function that says what state a place (or a room inside one) is in.
 * Design: docs/02-strategy/game_of_being_you.md §14.3 (the lock rule + unlock order)
 * and §14.11 (the five states).
 *
 *   closed  its condition is not met: faded, no ENTER, one line says what opens it
 *   open    condition met, module not done
 *   next    open, and the single next move on the Journey
 *   done    its module reached the Outro / its result is saved
 *   live    something is happening there now (FMF)
 *
 * The state is read from real events in the save file, never from points or XP.
 * Journey order and requirements come from `JOURNEY_MAIN` (src/data/journeySequence.ts);
 * nothing here restates them. Pure and synchronous: callers load the save
 * (`useCharacterSheet`) and pass it in through `placeSaveFromSheet`.
 */

export type PlaceStateName = "closed" | "open" | "next" | "done" | "live";

/**
 * Real events that are not Journey steps. Some have no record in the save yet
 * (`productize-session`, `founder-academy`, `spectrum-reading`); until a module writes
 * one, the event stays unmet and whatever waits on it stays closed.
 *
 * The five real-world victories (WP-11: `webinar` J8, `mastermind` J9, `mastery-practice` J10,
 * `first-price` J11, `first-sale` J12) are read from `journey_victories` through the sheet's `victories`.
 */
export type PlaceEvent =
  | "offer-saved"
  | "webinar"
  | "mastermind"
  | "mastery-practice"
  | "first-price"
  | "first-sale"
  | "productize-session"
  | "founder-academy"
  | "deeper-access"
  | "spectrum-reading"
  /**
   * The matching triad is saved: top talent, mission and assets (T-M-A, §14.13). Derived in
   * `placeSaveFromSheet` from the three Journey steps; QoL is optional and not part of it.
   */
  | "triad"
  /** The player walked the myth rite (4.2): its return sentence is saved. It opens «Discover your mission» (R4g). */
  | "myth-rite"
  /**
   * A signed-out visitor holds a finished Top Talent result on this device (local guest save).
   * Not a Journey step and not an unlock: Home stays closed until the result is saved to
   * an account (§14.3). It only decides the next move («Save your character», WP-7b).
   */
  | "guest-result";

/** What a place can wait on: a Journey step being done, or a real event. */
export type PlaceRequirement = JourneyItemId | PlaceEvent;

/** «Opens when <event>. Inside: <result>.» — written as data, rendered by `closedLine`. */
export type PlaceClosedLine = {
  /** A clause that completes «Opens when …», e.g. "your mission is saved". */
  event: string;
  /** The transformational result, completing «Inside: …», e.g. "your offer, built from your top talent". */
  inside: string;
  /** i18n key of the whole line («Opens when …. Inside: ….»). Absent = English only. */
  key?: string;
  /**
   * A one-clause form for the rail's lock tooltip, where the long line is too much
   * («Opens with your first sale.»). Absent = the rail shows the whole line.
   */
  short?: string;
  /** i18n key of `short`. Absent = English only. */
  shortKey?: string;
};

/** A window in which something happens at the place. ISO timestamps with offset. */
export type PlaceLive = {
  from: string;
  until: string;
  /** «Live now: FMF, Monday to Wednesday.» */
  line: string;
  /** i18n key of `line`. Absent = English only. */
  key?: string;
  /** More windows with the same line (a recurring event, e.g. FMF once per lunar cycle). */
  also?: { from: string; until: string }[];
};

export type PlaceRule = {
  /** What opens the place. Absent = always open. */
  opens?: PlaceRequirement;
  /** The line shown while closed. Required for anything that can be closed. */
  closed?: PlaceClosedLine;
  /**
   * What finishing here means. Done once every entry is met. Journey step ids in
   * this list also make the place `next` while that step is the single next move.
   */
  steps?: PlaceRequirement[];
  live?: PlaceLive;
};

/** Anything with a rule: a village place, an Academy room, the Oracle Reading. */
export type PlaceInput = {
  /** The place's key (`village.place.<key>.line`); absent = the line is not translated. */
  key?: string;
  line: string;
  /** The line for someone who already has a session; absent = `line` for everyone. */
  lineReturning?: string;
  /** `lineReturning` with the player's name (`{{name}}`); used only when a name is given. */
  lineReturningNamed?: string;
  rule: PlaceRule;
};

export type PlaceSave = {
  /** Which requirements are met by real events in the save. Absent = not met. */
  met: Partial<Record<PlaceRequirement, boolean>>;
  now: Date;
};

/** A save with nothing in it: a guest, or a state read before the save has loaded. */
export const emptyPlaceSave = (now: Date = new Date()): PlaceSave => ({ met: {}, now });

/** The real-world victories (J8–J12, §14.2) a player records themselves, in Journey order. */
export const REAL_WORLD_VICTORIES = ["webinar", "mastermind", "mastery-practice", "first-price", "first-sale"] as const;
export type RealWorldVictory = (typeof REAL_WORLD_VICTORIES)[number];

/** The part of `useCharacterSheet` this module reads. */
export type PlaceSaveSource = {
  chain: { id: JourneyItemId; done: boolean }[];
  /** An offer / tagline artifact exists in the UBB. */
  offerSaved?: boolean;
  /** `journey_victories.step_id` of every victory the player has recorded. */
  victories?: readonly string[];
  /** The return sentences of the rites (4.2); the myth one opens «Discover your mission». */
  riteShifts?: LineShifts;
};

/** The Journey steps that make a person matchable: talent, mission, assets (§14.13). */
export const TRIAD_STEPS: JourneyItemId[] = ["find-top-talent", "discover-mission", "map-assets"];

/**
 * Turn the character sheet into a PlaceSave. Journey steps come straight from the
 * sheet's chain (zog_snapshots, mission, qol_snapshots, user_assets); the offer
 * event comes from the UBB artifacts. The real-world events (`first-sale` among them) are
 * met by the player's own recorded victories (WP-11); with none, they are never met.
 */
export const placeSaveFromSheet = (
  sheet: PlaceSaveSource,
  now: Date = new Date(),
  extra: Partial<Record<PlaceEvent, boolean>> = {},
): PlaceSave => {
  const met: PlaceSave["met"] = { ...extra };
  for (const step of sheet.chain) met[step.id] = step.done;
  if (TRIAD_STEPS.every((id) => met[id] === true)) met.triad = true;
  if (sheet.riteShifts?.myth) met["myth-rite"] = true;
  if (sheet.offerSaved) {
    met["offer-saved"] = true;
    // Journey step 5 («Build a business») has no completion predicate of its own;
    // a saved offer / tagline is the artifact that finishes it (§14.2 J7).
    met["build-business"] = true;
  }
  for (const id of REAL_WORLD_VICTORIES) {
    if (sheet.victories?.includes(id)) met[id] = true;
  }
  return { met, now };
};

/**
 * A guest has seen their result but not saved it: the Journey's first step is still undone
 * (it needs the account), yet taking the test is no longer the next move.
 */
export const awaitingSave = (save: PlaceSave): boolean =>
  save.met["guest-result"] === true && save.met["find-top-talent"] !== true;

/**
 * True once the first sale is recorded: Town Hall opens (its rule waits on `first-sale`) and
 * the player's house is the one to light on the map (§14.2 J12, §14.12). The map reads this
 * beside `placeState`; the house's own state is not changed by it.
 */
export const houseLit = (save: PlaceSave): boolean => save.met["first-sale"] === true;

/** The single next move on the Journey: first main step not done whose requirements are done. */
export const nextJourneyStep = (save: PlaceSave): JourneyItemId | null => {
  const step = JOURNEY_MAIN.find(
    (item) => !save.met[item.id] && stepOpen(item, (id) => save.met[id as PlaceRequirement] === true),
  );
  return step ? step.id : null;
};

/** What a place needs to be offered as the next move or named in «what changed». */
export type MovePlace = PlaceInput & {
  key: string;
  name: string;
  /** Module route behind ENTER. */
  to: string;
  /** The line when it has just opened: «Home is open.» */
  opened?: string;
};

/**
 * The one next move (§14.6): where to go, what it is, what it gives, and where ENTER leads.
 *   step    the next Journey step, at the place that holds it
 *   live    the Journey is done (or nothing is left in it) and something is live now
 *   quests  nothing else is pending: the Quest Board holds the next quest
 */
export type NextMove<P extends MovePlace = MovePlace> = {
  kind: "step" | "live" | "quests";
  callId?: string;
  place: P;
  /** The Journey step when `kind` is `step`. */
  step: JourneyItemId | null;
  title: string;
  /** What it gives, completing «… — <result>». */
  result: string;
  to: string;
  /** The step is one the Journey works without. */
  optional: boolean;
};

const QUEST_BOARD = "quest-board";
/** The place that holds the save file; «Save your character» is done at its door (§14.3, WP-7b). */
const SAVE_PLACE = "house";

/** The next move for a guest who has a result and no account. */
// W5 (iconic spec §6): «Keep your light lit», same save flow, new words. No window wording.
export const SAVE_CHARACTER_TITLE = "Keep your light lit";
const SAVE_CHARACTER_RESULT = "your light stays lit wherever you play, and Home opens.";

/** The title shown after the place name on the next-move card; null when it only repeats the name. */
export const moveTitle = (move: Pick<NextMove, "title" | "place">): string | null =>
  move.title.toLowerCase() === move.place.name.toLowerCase() ? null : move.title;

/**
 * The words of a next move in the reader's language: the place's name, the title, and what it
 * gives. `nextMove` builds the English; this reads the same sources through the catalog
 * (`village.*`, `journeySteps.*`). Pass no `t` and you get the English back.
 */
export const nextMoveCopy = (
  move: NextMove,
  t?: TFunction,
): { place: string; title: string; result: string } => {
  const place = placeName(move.place, t);
  if (move.callId) return { place, title: move.title, result: move.result };
  if (move.title === SAVE_CHARACTER_TITLE) {
    return {
      place,
      title: tr(t, "village.saveCharacter", move.title),
      result: tr(t, "village.saveResult", move.result),
    };
  }
  if (move.kind === "step") {
    const item = JOURNEY_MAIN.find((i) => i.id === move.step);
    if (item) {
      return {
        place,
        title: journeyStepLabel(item, t),
        result: item.result ? tr(t, `village.result.${item.id}`, item.result) : placeTagline(move.place, t),
      };
    }
  }
  if (move.kind === "live") {
    const live = move.place.rule.live;
    return {
      place,
      title: live ? tr(t, live.key, live.line) : place,
      result: placeTagline(move.place, t),
    };
  }
  return { place, title: move.kind === "quests" ? place : move.title, result: placeTagline(move.place, t) };
};

/**
 * The single next move for this save. The Journey's next step comes first, at the place
 * whose `steps` hold it; with no step left, a place that is live now; else the Quest Board.
 * A place that is closed is never offered. Null only when nothing is open to offer.
 */
export const nextMove = <P extends MovePlace>(
  places: readonly P[],
  save: PlaceSave,
  call?: { id: string; route: string; title: string; result: string },
): NextMove<P> | null => {
  const states = new Map(places.map((p) => [p.key, placeState(p, save)] as const));
  const offered = (p: P | undefined): p is P => !!p && states.get(p.key) !== "closed";

  // A guest who finished the test: the next move is to save it. Home is still closed
  // (the unlock order is untouched); its door is where the save happens.
  if (awaitingSave(save)) {
    const house = places.find((p) => p.key === SAVE_PLACE);
    if (house) {
      return {
        kind: "step",
        place: house,
        step: "find-top-talent",
        title: SAVE_CHARACTER_TITLE,
        result: SAVE_CHARACTER_RESULT,
        to: `/village/${house.key}`,
        optional: false,
      };
    }
  }

  if (call) {
    // A catalog door without an available Journey room belongs on the board itself.
    const step = JOURNEY_MAIN.find(i => i.enter === call.route || i.path === call.route);
    const room = step && places.find(p => p.rule.steps?.includes(step.id)
      && (states.get(p.key) === "open" || states.get(p.key) === "next"));
    const place = room ?? places.find(p => p.key === QUEST_BOARD);
    if (offered(place)) {
      return {
        kind: "step", place, step: room && step ? step.id : null, callId: call.id,
        title: call.title, result: call.result, to: call.route, optional: false,
      };
    }
  }

  const stepId = nextJourneyStep(save);
  if (stepId) {
    const item = JOURNEY_MAIN.find((i) => i.id === stepId);
    const place = places.find((p) => p.rule.steps?.includes(stepId));
    if (item && offered(place)) {
      return {
        kind: "step",
        place,
        step: stepId,
        title: item.label,
        result: item.result ?? place.line,
        to: item.enter ?? item.path,
        optional: !!item.optional,
      };
    }
  }

  const live = places.find((p) => states.get(p.key) === "live");
  if (live) {
    return {
      kind: "live",
      place: live,
      step: null,
      title: live.rule.live?.line ?? live.name,
      result: live.line,
      to: live.to,
      optional: false,
    };
  }

  const board = places.find((p) => p.key === QUEST_BOARD);
  if (offered(board)) {
    return { kind: "quests", place: board, step: null, title: board.name, result: board.line, to: board.to, optional: false };
  }
  return null;
};

/**
 * One glow (§25.4 step 1): only the place `nextMove` offers carries `next`, wherever it is drawn
 * (village map, rail, top bar). A place whose own rule says `next` but which is not that move's
 * place (a guest who must save first, a place that shares the step) reads `open`; the move's
 * place reads `next` when it is open, and keeps `live` or `done` when it already is one.
 * With no move (the save has not loaded) the states pass through untouched. Never opens a closed place.
 */
export const oneNextStates = (
  places: readonly MovePlace[],
  states: readonly PlaceStateName[],
  move: Pick<NextMove, "place"> | null,
): PlaceStateName[] =>
  states.map((s, i) => {
    if (!move) return s;
    const isMove = places[i]?.key === move.place.key;
    if (isMove) return s === "open" ? "next" : s;
    return s === "next" ? "open" : s;
  });

/** Keys of the places that are not closed: the set the village remembers having seen open. */
export const openPlaceKeys = (places: readonly MovePlace[], save: PlaceSave): string[] =>
  places.filter((p) => placeState(p, save) !== "closed").map((p) => p.key);

/**
 * «What changed» (§14.6): the places open now that were not open at the last visit, and the
 * one line that names it. A place with its own `opened` line speaks first (a Workshop and a
 * Café open together on the mission; the Workshop is the Journey's place), else the first
 * new place in map order says «<Name> is open.» Null line when nothing is new.
 */
export const whatChanged = <P extends MovePlace>(
  places: readonly P[],
  seenOpen: ReadonlySet<string>,
  save: PlaceSave,
): { fresh: P[]; line: string | null } => {
  const fresh = places.filter((p) => placeState(p, save) !== "closed" && !seenOpen.has(p.key));
  return { fresh, line: whatChangedLine(fresh) };
};

/**
 * The one «what changed» line for the places that just opened (see `whatChanged`), in the
 * reader's language when a `t` is passed. Null when nothing is new.
 */
export const whatChangedLine = <P extends MovePlace>(fresh: readonly P[], t?: TFunction): string | null => {
  const spoken = fresh.find((p) => p.opened) ?? fresh[0];
  if (!spoken) return null;
  if (spoken.opened) return tr(t, `village.place.${spoken.key}.opened`, spoken.opened);
  return t
    ? String(t("village.opened.default", { name: placeName(spoken, t), defaultValue: "{{name}} is open." }))
    : `${spoken.name} is open.`;
};

/** True while `now` falls inside the place's live window. */
export const isLiveNow = (live: PlaceLive | undefined, now: Date): boolean => {
  if (!live) return false;
  const t = now.getTime();
  return [live, ...(live.also ?? [])].some((w) => t >= Date.parse(w.from) && t < Date.parse(w.until));
};

const isMet = (save: PlaceSave, req: PlaceRequirement) => save.met[req] === true;

export const placeState = (place: PlaceInput, save: PlaceSave): PlaceStateName => {
  const { opens, steps, live } = place.rule;
  // Issue #414: a place whose steps are all met is done, even when what opens it is not met
  // (QoL is optional and can be finished while the mission is not saved: its Level room and
  // badge must show done, not «first victory is one quest away»). Done is checked before closed.
  const finished = !!steps && steps.length > 0 && steps.every((req) => isMet(save, req));
  if (opens && !isMet(save, opens) && !finished) return "closed";
  if (isLiveNow(live, save.now)) return "live";
  // Issue #354: a revealed top talent finishes Reception even before it is saved to an account
  // (the Journey step itself still waits on the account, so Home and the rest stay closed).
  const reached = (req: PlaceRequirement) =>
    isMet(save, req) || (req === "find-top-talent" && awaitingSave(save));
  if (steps && steps.length > 0 && steps.every(reached)) return "done";
  const next = nextJourneyStep(save);
  // Awaiting the save, the test is behind the guest: Reception is no longer the next move.
  if (next && steps?.includes(next) && !awaitingSave(save)) return "next";
  return "open";
};

/**
 * A closed place that waits only on the top talent being SAVED, for a guest who has already
 * revealed it. The map says what opens it («Opens when your top talent is saved», the same
 * promise as the next-move card) instead of the flat «Not open yet» (issue #354).
 */
export const gatedByUnsavedTalent = (place: PlaceInput, save: PlaceSave): boolean =>
  awaitingSave(save) && place.rule.opens === "find-top-talent" && placeState(place, save) === "closed";

const trimDot = (s: string) => s.trim().replace(/\.+$/, "");

/** «Opens when <real event>. Inside: <result>.» Empty when the place has no closed line. */
export const closedLine = (place: PlaceInput, t?: TFunction): string => {
  const c = place.rule.closed;
  if (!c) return "";
  return tr(t, c.key, `Opens when ${trimDot(c.event)}. Inside: ${trimDot(c.inside)}.`);
};

/**
 * A room's own closed line (§25.5): the place's «Opens when <event>» with the room's own result,
 * «Opens when <event>. Inside: <that room's result>.». Empty when the place has no closed line.
 * `key` is the room's own i18n key for the whole line; absent or untranslated = English.
 */
export const closedRoomLine = (place: PlaceInput, inside: string, t?: TFunction, key?: string): string => {
  const c = place.rule.closed;
  if (!c) return "";
  return tr(t, key, `Opens when ${trimDot(c.event)}. Inside: ${trimDot(inside)}.`);
};

/** The line for the rail's lock tooltip: the closed line's short form when it has one, else the whole line. */
export const closedShortLine = (place: PlaceInput, t?: TFunction): string => {
  const c = place.rule.closed;
  if (!c?.short) return closedLine(place, t);
  return tr(t, c.shortKey, c.short);
};

/** The one line to show for a place in a given state. */
export const placeLine = (
  place: PlaceInput,
  state: PlaceStateName,
  t?: TFunction,
  signedIn = false,
  /** The one `displayName()` (src/lib/displayName.ts); null for a guest. */
  name: string | null = null,
): string => {
  if (state === "closed") return closedLine(place, t);
  const live = place.rule.live;
  if (state === "live" && live) return tr(t, live.key, live.line);
  return placeTagline(place, t, signedIn, name);
};
