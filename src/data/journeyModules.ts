/**
 * Journey modules in the module form (WP-5): the words on each module's Intro and Outro.
 * Design: docs/02-strategy/game_of_being_you.md §14.4 (Intro → one button → result → Outro),
 * §14.12 (the result is the badge).
 *
 * One entry per Journey step that is built today (J1, J2, J4, J5, and the two Workshop slices
 * J6, J7 of WP-9) and the five real-world quests of the Quest Board (J8–J12, WP-11).
 * Order, requirements and the closed line come from `JOURNEY_MAIN` (src/data/journeySequence.ts);
 * nothing here restates them. The place a module lives in comes from VILLAGE_PLACES
 * (src/data/villagePlaces.ts).
 *
 * J6 and J7 are two slices of the one `build-business` item (§14.2: «Journey steps 6 and 7
 * live inside this item»). They have no row in `JOURNEY_MAIN`; they borrow its requirements
 * and closed line through `SLICE_PARENT`, and their ids are the step ids of their victory and
 * their real choice (src/data/journeyChoices.ts).
 *
 * Copy rules (§14.1, §14.3): the headline IS the module's Master Result; the button is the
 * result as a verb, never «Continue»; no barrier words (lock, gate, unlock, coming soon).
 */

import type { TFunction } from "i18next";
import { JOURNEY_MAIN, stepOpen, type JourneyItemId } from "@/data/journeySequence";
import { tr } from "@/lib/villageCopy";
import {
  closedLine,
  placeState,
  type PlaceClosedLine,
  type PlaceRequirement,
  type PlaceSave,
  type PlaceStateName,
  type RealWorldVictory,
} from "@/lib/placeState";
import type { VillagePlaceKey } from "@/data/villagePlaces";

/** A Journey step that is not a `JOURNEY_MAIN` row of its own: a slice of `build-business`. */
export type SliceStepId = "uniqueness-phrase" | "tagline";

/** A module in the form that is not a Journey step: an Academy lesson a guest can play (src/data/academyModule.ts). */
export type ExtraStepId = "academy-welcome";

/**
 * A real-world quest on the Quest Board (WP-11, §14.2 J10–J12): the player does something
 * outside the game and says «I did it». None is a `JOURNEY_MAIN` row; the victory row they
 * write is their only record, and `placeState` reads it as the event of the same name.
 */
export type QuestStepId = RealWorldVictory;

/** The real-world quests, in Journey order: J8, J9, J10, J11, J12. */
export const QUEST_STEP_IDS: readonly QuestStepId[] = ["webinar", "mastermind", "mastery-practice", "first-price", "first-sale"];

/** Everything that has a module form: a Journey step, a slice of one, a real-world quest, or an Academy lesson. */
export type ModuleStepId = JourneyItemId | SliceStepId | QuestStepId | ExtraStepId;

/** The Journey item whose requirements and closed line a slice borrows. */
export const SLICE_PARENT: Record<SliceStepId, JourneyItemId> = {
  "uniqueness-phrase": "build-business",
  tagline: "build-business",
};

export const isSliceStep = (id: ModuleStepId): id is SliceStepId => id in SLICE_PARENT;

/** An Academy lesson: it has the module form but no row in `JOURNEY_MAIN`, so nothing waits on it. */
export const isExtraStep = (id: ModuleStepId): id is ExtraStepId => id === "academy-welcome";

export const isQuestStep = (id: string | null | undefined): id is QuestStepId =>
  !!id && (QUEST_STEP_IDS as readonly string[]).includes(id);

/** The `JOURNEY_MAIN` item a module id is read from: itself, or the parent of a slice. Undefined for a quest or an Academy lesson. */
export const journeyStepOf = (id: ModuleStepId): JourneyItemId | undefined =>
  isExtraStep(id) || isQuestStep(id) ? undefined : isSliceStep(id) ? SLICE_PARENT[id] : id;

export type JourneyModuleDef = {
  /** The Journey step this module completes; the key of its victory row. */
  id: ModuleStepId;
  /** Where it lives in the village (scene image, particle place). */
  place: VillagePlaceKey;
  /** Intro eyebrow: where you are. */
  eyebrow: string;
  /** Intro headline: the module's Master Result (workflow §1.1). */
  headline: string;
  /**
   * «What you get»: one line, the module's result (GoBY §25.6). The Intro's second line,
   * «what it opens», is read from the registry (src/data/moduleOpens.ts), not written here.
   */
  silhouette: string;
  /**
   * Only a module that is not on the path (an Academy lesson): the step it leads to, since
   * there is no next module to read. `label` is shown as is.
   */
  opensNext?: { place: VillagePlaceKey; label: string };
  /** The one button: the result as a verb. */
  verb: string;
  /** Where the module itself starts. */
  startPath: string;
  /** Only a real-world quest (J10–J12): the task, and what must be true before it is offered. */
  quest?: {
    /** «J10» … «J12», for the reader of the Quest Board. */
    journey: string;
    /** The task in the world, in the player's second person, one or two sentences. */
    task: string;
    /** The checkable completion criterion, the clause after «Done when» on the Quest Board. */
    doneWhen?: string;
    /** The label of the button that says it is done. */
    didIt: string;
    /** Only J8: the task is the readiness rite (talk, questions to My AI, «ready?»), not one «I did it» button. */
    readiness?: boolean;
    /** Where the task happens, when it has an address: an external page (https) or a route of the site. */
    link?: { to: string; label: string };
    /** What the quest waits on. Absent = always open. */
    opens?: PlaceRequirement;
    /** The «Opens when … Inside: …» line while it waits. Required with `opens`. */
    closed?: PlaceClosedLine;
  };
  outro: {
    /** «Done · …» eyebrow. */
    done: string;
    /** Names the badge. The result itself is the badge's body (§14.12). */
    badge: string;
    /** Where the result lives, as a sentence, and the route behind it. */
    livesIn: { text: string; to: string };
    /** What opened or brightened in the village (no barrier words). */
    opened: string;
    /** Shown when the result cannot be read from the save yet. */
    fallbackResult: string;
  };
};

export const JOURNEY_MODULES: JourneyModuleDef[] = [
  {
    id: "find-top-talent",
    place: "reception",
    eyebrow: "Entry Portal · Step 1",
    headline: "Discover your top talent",
    silhouette: "You get your top talent, in your own colors, saved to your character.",
    verb: "Find my top talent",
    startPath: "/zone-of-genius/entry",
    outro: {
      done: "Done · Your top talent is saved",
      badge: "Top Talent",
      livesIn: { text: "It lives at Home, on the shelf of your victories.", to: "/game/me/overview" },
      opened: "Home, the Quest Board and My AI are open.",
      fallbackResult: "Your top talent",
    },
  },
  {
    id: "discover-mission",
    place: "house",
    eyebrow: "Home · Step 2",
    headline: "Discover your mission",
    silhouette: "You get one sentence about what is yours to do in the world.",
    verb: "Find my mission",
    startPath: "/mission-discovery",
    outro: {
      done: "Done · Your mission is saved",
      badge: "Mission",
      livesIn: { text: "It lives at Home, and it is the banner over your stall.", to: "/game/me/mission" },
      opened: "The Café, the Collective, the quality-of-life map and your assets are open.",
      fallbackResult: "Your mission",
    },
  },
  {
    id: "assess-qol",
    place: "house",
    eyebrow: "Home · Step 3",
    headline: "Know your real level",
    silhouette: "You get your real level across eight areas of life, private to you.",
    verb: "Show my level",
    startPath: "/quality-of-life-map/assessment",
    outro: {
      done: "Done · Your level is saved",
      badge: "Real Level",
      livesIn: { text: "It lives at Home. It is private to you.", to: "/game/me/quality-of-life" },
      opened: "Home now shows your level, privately, and where to grow next.",
      fallbackResult: "Your level",
    },
  },
  {
    id: "map-assets",
    place: "house",
    eyebrow: "Home · Step 4",
    headline: "Map everything you can build with",
    silhouette: "You get one inventory of your skills, experience and network.",
    verb: "Map my assets",
    startPath: "/asset-mapping",
    outro: {
      done: "Done · Your assets are saved",
      badge: "Inventory",
      livesIn: { text: "They live at Home, and they are the shelves of your stall.", to: "/game/me/assets" },
      opened: "The Collective is open: your offer, built from these.",
      fallbackResult: "Your assets",
    },
  },
  {
    id: "uniqueness-phrase",
    place: "workshop",
    eyebrow: "Collective · Step 6",
    headline: "Your uniqueness in one phrase",
    silhouette: "You get one phrase that only you could say, built from your top talent.",
    verb: "Name my uniqueness",
    startPath: "/ubb/uniqueness",
    outro: {
      done: "Done · Your uniqueness is saved",
      badge: "Uniqueness",
      livesIn: { text: "It lives in your Collective, and every part of your business is built from it.", to: "/ubb" },
      opened: "The Collective holds the next piece: the tagline of your business.",
      fallbackResult: "Your uniqueness",
    },
  },
  {
    id: "tagline",
    place: "workshop",
    eyebrow: "Collective · Step 7",
    headline: "The tagline of your unique business",
    silhouette: "You get one sentence for the people you serve: where they are, and where you take them.",
    verb: "Write my tagline",
    startPath: "/ubb/promise",
    outro: {
      done: "Done · Your tagline is saved",
      badge: "Tagline",
      livesIn: { text: "It lives in your Collective, and it is the sign over your stall.", to: "/ubb" },
      opened: "Your stall stands in the Market.",
      fallbackResult: "Your tagline",
    },
  },

  // Real-world quests (WP-11, §14.2 J8–J12; J8 is «Before FMF: video, questions, ready?», no Sasha in the loop
  // (docs/02-strategy/j8-open-fire-architecture-2026-12.md), J9 is FMF, formerly the Mastermind).
  // The task happens outside the game; «I did it» is the player's own word, recorded as a
  // victory with its 1–10 (src/components/game/QuestModule.tsx). J8's «I did it» is the answer
  // «Yes» to «Am I ready to commit to FMF?» (src/components/game/ReadyForFmf.tsx).
  {
    id: "webinar",
    place: "academy",
    eyebrow: "Academy · Step 8",
    headline: "Know if you are ready for FMF",
    silhouette: "You get a short talk and your own answer: ready for FMF, or not yet.",
    verb: "Check I'm ready for FMF",
    startPath: "/game/journey/quest/webinar",
    quest: {
      journey: "J8",
      doneWhen: "you watched the talk and said yes to FMF.",
      task: "Watch the short talk. Ask My AI what you want to know about FMF. Then answer: are you ready to commit to FMF?",
      didIt: "Yes, I am ready for FMF",
      readiness: true,
    },
    outro: {
      done: "Done · You are ready for FMF",
      badge: "Ready for FMF",
      livesIn: { text: "It lives at Home, on the shelf of your victories.", to: "/game/me/overview" },
      opened: "You said yes. FMF is the next quest.",
      fallbackResult: "Ready for FMF",
    },
  },
  {
    id: "mastermind",
    place: "fire-circle",
    eyebrow: "FMF · Step 9",
    headline: "FMF: Discover Founder-Market Fit in Three Days",
    silhouette: "You get three days in a circle with others who build, and one real step for this week.",
    verb: "Join FMF",
    startPath: "/game/journey/quest/mastermind",
    quest: {
      journey: "J9",
      doneWhen: "you took part in FMF, Monday and Wednesday.",
      task: "Join FMF on its next dates (Monday and Wednesday, at the start of a moon cycle). When both sessions are over, come back and say you were there.",
      didIt: "I joined FMF",
      link: { to: "/build/fmf", label: "Open the Live Room" },
    },
    outro: {
      done: "Done · You joined FMF",
      badge: "FMF",
      livesIn: { text: "It lives at Home, on the shelf of your victories.", to: "/game/me/overview" },
      opened: "You were in the circle. The Quest Board holds the next quest.",
      fallbackResult: "FMF",
    },
  },
  {
    id: "mastery-practice",
    place: "academy",
    eyebrow: "Academy · Step 10",
    headline: "Twenty-one days of practice, done",
    silhouette: "You get 21 days of practice with others on the same path.",
    verb: "Practise my 21 days",
    startPath: "/game/journey/quest/mastery-practice",
    quest: {
      journey: "J10",
      doneWhen: "your twenty-first day of practice is behind you.",
      task: "Practise every day for 21 days, alongside others walking the same path. Come back when you have done all 21.",
      didIt: "I did my 21 days",
    },
    outro: {
      done: "Done · Your 21 days are complete",
      badge: "21 Days",
      livesIn: { text: "It lives at Home, on the shelf of your victories.", to: "/game/me/overview" },
      opened: "Twenty-one days of practice are behind you. The Quest Board holds the next quest.",
      fallbackResult: "Twenty-one days of practice",
    },
  },
  {
    id: "first-price",
    place: "market",
    eyebrow: "Market · Step 11",
    headline: "Name your price to a real client",
    silhouette: "You get your price, said out loud to one real person who could buy.",
    verb: "Name my price",
    startPath: "/game/journey/quest/first-price",
    quest: {
      journey: "J11",
      doneWhen: "one real client has heard your price.",
      task: "Tell one real client the price of your offer, out loud or in writing. Then come back and say you did.",
      didIt: "I named my price",
      opens: "offer-saved",
      closed: {
        event: "your offer is saved",
        inside: "your first price, said to a real client",
        key: "village.closed.first-price",
      },
    },
    outro: {
      done: "Done · Your first price is named",
      badge: "First Price",
      livesIn: { text: "It lives in your Market stall: the price is what lets the work land.", to: "/game/marketplace" },
      opened: "Your stall carries a price. Your first sale is the next quest.",
      fallbackResult: "Your first price",
    },
  },
  {
    id: "first-sale",
    place: "market",
    eyebrow: "Market · Step 12",
    headline: "Receive your first payment for being you",
    silhouette: "You get proof that someone pays you for being you.",
    verb: "Make my first sale",
    startPath: "/game/journey/quest/first-sale",
    quest: {
      journey: "J12",
      doneWhen: "a real person has paid you for your offer.",
      task: "Sell your offer to one real person and receive the payment. Come back and say you did: no money moves here, and we take your word.",
      didIt: "I made my first sale",
      opens: "offer-saved",
      closed: {
        event: "your offer is saved",
        inside: "proof in the world that someone pays you for being you",
        key: "village.closed.first-sale",
      },
    },
    outro: {
      done: "Done · Your first sale is recorded",
      badge: "First Sale",
      livesIn: { text: "It lives in the Town Hall, where your voice now counts.", to: "/village/town-hall" },
      opened: "The Town Hall is open, and your house is lit on the map.",
      fallbackResult: "Your first sale",
    },
  },
];

export const getJourneyModule = (id: string | undefined): JourneyModuleDef | undefined =>
  JOURNEY_MODULES.find((m) => m.id === id);

/**
 * The Intro's place state: `closed` while a required earlier step is not done (with the
 * «Opens when… Inside:…» line from `lockedHint`), `done` once the step is, `next` when it is
 * the single next move, otherwise `open`. Pure; the caller passes the save
 * (`placeSaveFromSheet`).
 */
export const moduleIntroState = (id: ModuleStepId, save: PlaceSave): PlaceStateName => {
  if (isQuestStep(id)) {
    // A real-world quest is done once its victory is recorded; it waits on its own event.
    return placeState({ line: "", rule: { opens: questDef(id)?.opens, steps: [id] } }, save);
  }
  const item = JOURNEY_MAIN.find((i) => i.id === journeyStepOf(id));
  const requires = item?.requires ?? [];
  const closedFirst = item && stepOpen(item, (rid) => (save.met as Record<string, boolean | undefined>)[rid] === true)
    ? undefined
    : requires.find((req) => save.met[req] !== true);
  return placeState(
    {
      line: "",
      rule: {
        opens: closedFirst,
        // A slice is not a Journey row, so it is never «next» or «done» on its own:
        // closed while its parent waits, otherwise open.
        steps: isSliceStep(id) || isExtraStep(id) ? [] : [id],
      },
    },
    save,
  );
};

const questDef = (id: QuestStepId) => getJourneyModule(id)?.quest;

/**
 * The state an Intro shows when it reads the save. Only a loaded read can say «closed»:
 * while the sheet is still loading (including after the Intro stopped waiting for it) or
 * when its read failed, every chain step reads as undone, which would show a done step as
 * closed. In those cases the step reads «open» and the button stays enabled.
 */
export const moduleIntroRead = (
  id: ModuleStepId,
  sheet: { isLoading: boolean; loadFailed?: boolean },
  save: PlaceSave,
): PlaceStateName => (sheet.isLoading || sheet.loadFailed ? "open" : moduleIntroState(id, save));

/** True when the step waits on an earlier one, so its state depends on the save. */
export const moduleHasRequirements = (id: ModuleStepId): boolean =>
  isQuestStep(id)
    ? !!questDef(id)?.opens
    : (JOURNEY_MAIN.find((i) => i.id === journeyStepOf(id))?.requires ?? []).length > 0;

/**
 * The closed line of a Journey step: «Opens when … Inside: ….» Empty when it has none.
 * With a `t` it reads the catalog: `journeySteps.locked.<id>` for a step (the same lines the
 * rail and Home use), `village.closed.<id>` for a quest.
 */
export const moduleClosedLine = (id: ModuleStepId, t?: TFunction): string => {
  if (isQuestStep(id)) {
    const closed = questDef(id)?.closed;
    return closed ? closedLine({ line: "", rule: { closed } }, t) : "";
  }
  const item = JOURNEY_MAIN.find((i) => i.id === journeyStepOf(id));
  return item?.lockedHint ? tr(t, `journeySteps.locked.${item.id}`, item.lockedHint) : "";
};

/** The Intro's words (and a quest's task) in the reader's language: `village.module.<id>.<field>`. */
export const moduleText = (
  module: JourneyModuleDef,
  field: "eyebrow" | "headline" | "silhouette" | "verb",
  t?: TFunction,
): string => tr(t, `village.module.${module.id}.${field}`, module[field]);

/**
 * A line of a module's Outro in the reader's language: `village.module.<id>.outro.<field>`.
 * `livesIn` is the sentence only; its route stays in `outro.livesIn.to`.
 */
export const outroText = (
  module: JourneyModuleDef,
  field: "done" | "badge" | "livesIn" | "opened" | "fallbackResult",
  t?: TFunction,
): string => {
  const english = field === "livesIn" ? module.outro.livesIn.text : module.outro[field];
  return tr(t, `village.module.${module.id}.outro.${field}`, english);
};

/** The task of a real-world quest, in the reader's language. Empty for a module that is not a quest. */
export const questTaskText = (module: JourneyModuleDef | undefined, t?: TFunction): string =>
  module?.quest ? tr(t, `village.module.${module.id}.task`, module.quest.task) : "";

/** The «I did it» button of a real-world quest, in the reader's language. Empty for a module that is not a quest. */
export const questDidItText = (module: JourneyModuleDef | undefined, t?: TFunction): string =>
  module?.quest ? tr(t, `village.module.${module.id}.didIt`, module.quest.didIt) : "";

/** The label of a quest's link to where it happens, in the reader's language. Empty when it has none. */
export const questLinkText = (module: JourneyModuleDef | undefined, t?: TFunction): string =>
  module?.quest?.link ? tr(t, `village.module.${module.id}.link`, module.quest.link.label) : "";

/** The part of the character sheet the Outro reads its result from. */
export type ModuleResultSource = {
  topTalent: string | null;
  missionTitle: string | null;
  qol: { level: number } | null;
  assets: { count: number; top: { title: string }[] };
};

/** «12 assets mapped». */
export const assetsResultText = (count: number): string | null =>
  count > 0 ? `${count} ${count === 1 ? "asset" : "assets"} mapped` : null;

/** «Level 4 of 10»: the weakest of the eight QoL domains, as Home shows it. */
export const qolResultText = (level: number): string => `Level ${level} of 10`;

/**
 * The step's result in the player's own words, read from the save (the same data Home
 * shows). Null until the step has one; the Outro then falls back to `outro.fallbackResult`.
 * A module that holds the fresh result in hand (a just-typed mission) passes it to the
 * Outro directly, which wins over this. The slices J6, J7 always do: the sheet does not
 * carry their phrases.
 */
export const moduleResultText = (id: ModuleStepId, sheet: ModuleResultSource): string | null => {
  switch (id) {
    case "find-top-talent":
      return sheet.topTalent?.trim() || null;
    case "discover-mission":
      return sheet.missionTitle?.trim() || null;
    case "assess-qol":
      return sheet.qol ? qolResultText(sheet.qol.level) : null;
    case "map-assets":
      return assetsResultText(sheet.assets.count);
    default:
      return null;
  }
};

export const RATING_MIN = 1;
export const RATING_MAX = 10;

/** True for a whole number from 1 to 10: the only ratings the database accepts. */
export const isValidRating = (n: unknown): n is number =>
  typeof n === "number" && Number.isInteger(n) && n >= RATING_MIN && n <= RATING_MAX;
