import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { FONTS_HREF } from "@/lib/gameFonts";
import { getVillageSky, villageSkyMood, type VillageSky } from "@/lib/villageSky";
import { moonLevel, type LightOfDay } from "@/lib/villageLight";
import VillageMapArt, { useLightOfDay } from "@/components/game/VillageMapArt";
import {
  VILLAGE_MAP,
  VILLAGE_PLACES,
  getVillagePlace,
  sceneObjectPosition,
  type VillagePlace,
} from "@/data/villagePlaces";
import { doorPlaceLine, openDoorLine, openDoorOf, openDoorWord } from "@/lib/placeRooms";
import LeaveParticle from "@/components/game/LeaveParticle";
import PlaceParticles from "@/components/game/PlaceParticles";
import { hasParticleInvite, useVillageParticles } from "@/hooks/useVillageParticles";
import PresenceLights from "@/components/game/PresenceLights";
import {
  MAP_PLACE_KEY,
  firstNameOf,
  hueFromColor,
  useVillagePresence,
  useVillagePresencePrefs,
} from "@/hooks/useVillagePresence";
import { useSoulColors } from "@/hooks/useSoulColors";
import { useVillageMove } from "@/hooks/usePlaceStates";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { fetchTopTalentSnapshot } from "@/lib/topTalentSnapshot";
import { ZOG_ENTRY_PATH } from "@/lib/shellRoutes";
import {
  awaitingSave,
  gatedByUnsavedTalent,
  houseLit,
  nextMoveCopy,
  oneNextStates,
  placeLine,
  placeSaveFromSheet,
  placeState,
  whatChangedLine,
  type PlaceStateName,
} from "@/lib/placeState";
import { journeyOptionalWord } from "@/lib/journeyLabels";
import { placeAlt, placeName as villageName, placeTagline, tr } from "@/lib/villageCopy";
import { litQuarters } from "@/lib/quarters";
import ElementShortcut from "@/components/game/ElementShortcut";
import ElementCrystal from "@/components/game/ElementCrystal";
import { crystalOfQuarter, type CrystalElement } from "@/lib/elementCrystals";
import { displayName } from "@/lib/displayName";
import { hasGuestTopTalentResult, readGuestTalentName, readGuestTopTalentPayload } from "@/lib/firstVisit";
import SaveCharacterCta from "@/components/game/SaveCharacterCta";
import { useVillageChanges } from "@/hooks/useVillageChanges";
import { PlaceState, PlaceStateTag } from "@/components/game/PlaceState";
import { LunarPaths, LunarWorldSync } from "@/components/skin/LunarWorld";
import { prefersReducedMotion, unseenKeys, useLeave } from "@/lib/motion";
import { isLightSkin, useDocumentSkin, useSceneSrc } from "@/lib/sceneSrc";
import { placeObjects, placeSoul, watchedCourseObjects } from "@/lib/placeColor";
import IntroSequence from "@/components/game/IntroSequence";
import YourAiInstrument from "@/components/game/YourAiInstrument";
import { requestInstrumentOpen } from "@/lib/instrument/openRequest";
import { useAirNote } from "@/lib/instrument/useAirNote";
import { InstrumentRevealGate } from "@/lib/instrument/useInstrumentReveal";
import { instrumentGate, readAiOsVisited } from "@/lib/instrument/state";
import { HALL_SPOT } from "@/lib/excaliburHall";
import MoonDial from "@/components/game/MoonDial";
import MoonBeat from "@/components/game/MoonBeat";
import PlaceRoomsPane from "@/components/game/PlaceRoomsPane";
import { ChestDoorLink } from "@/components/game/ChestPath";
import { placeLight, placeSignalKey, type PlaceLight } from "@/lib/placeLight";
import { ExcaliburHallDoor, ExcaliburHallPin, ExcaliburHallRow } from "@/components/game/ExcaliburHall";
import { useExcaliburHall } from "@/hooks/useExcaliburHall";
import "./Village.css";

/**
 * Village — the Digital Village, the world players enter after the title screen.
 *
 * `/village` is the map, `/village/:place` a place scene; both live in one
 * component so the two layers can crossfade. Places and routes come from
 * src/data/villagePlaces.ts. Source of truth:
 * docs/02-strategy/game_of_being_you.md §13.1–§13.4 (no XP, no points, no levels).
 *
 * The map and every scene are public. Each place is in one of five states
 * (closed · open · next · done · live), read from the player's save by
 * `placeState` (src/lib/placeState.ts, §14.3 / §14.11) and drawn by `PlaceState`.
 * A closed place shows its faded scene and one line, «Opens when <real event>.
 * Inside: <result>.», with no ENTER. A guest sees Reception, Academy and Fire
 * Circle open and everything else closed; "I already live here" leads to /auth
 * (same `?redirect=` contract as RequireAuth). No barrier language. Anyone standing at a
 * closed place gets one enabled «Your next move: <the real next step>», the move the map glows
 * with (§25.4); with a finished test on this device it is «Keep your light lit» (WP-7b).
 *
 * The map is the game screen (WP-6, §14.6): one next-move card (place · step · what it
 * gives · ENTER, from `nextMove`), one «what changed» line and a one-time reveal on places
 * that opened since the last visit (`useVillageChanges`). One hint, never a list.
 *
 * Others who are here now appear as anonymous lights on a place's map marker and in its
 * scene (WP-21, src/hooks/useVillagePresence.ts). Never a count, never a link.
 *
 * Motion (WP-15, src/lib/motion.ts and the `--motion-*` tokens): map → place zooms toward the
 * place while the two layers cross-fade; ENTER pushes the scene in before the route changes;
 * a place that took its colour since the last visit has it fill in once (§14.11).
 */

type Direction = "left" | "right" | "up" | "down";

const TreasureChestMark = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" style={{ flex: "none", color: "#F3E6C4", filter: "drop-shadow(0 0 5px rgba(240,194,127,0.8))" }}>
    <path d="M5 13V10a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3H5Z" fill="#B8873F" stroke="currentColor" strokeWidth="1.5" />
    <path d="M5 13h18v10H5z" fill="#6B4720" stroke="currentColor" strokeWidth="1.5" />
    <path d="M9 6v17M19 6v17M5 16h18" stroke="currentColor" strokeWidth="1.2" />
    <rect x="12" y="12" width="4" height="6" rx="1" fill="#F3E6C4" />
  </svg>
);

/**
 * Row 33: the Collectives house pin, on the painted palapa (public/game/village/collective-house-layer/, gable centre at
 * x 98, y 300 of 1024; scripts/village/build_collective_house_layer.py prints the spot). It used to sit at 5%, 62%,
 * which is on a domed pavilion, not on the house.
 */
const COLLECTIVES_SPOT = { x: 9.6, y: 29.3 } as const;
const COLLECTIVES_ROOM = "/village/collectives";

const CollectivesMark = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" style={{ flex: "none", color: "#F3E6C4", filter: "drop-shadow(0 0 5px rgba(240,194,127,0.8))" }}>
    <path d="M14 3 25 23H3L14 3Z" fill="#B8873F" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M11 23v-6h6v6" fill="#6B4720" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const HOUSE_PLACE = "house";

const pinTo = (p: VillagePlace) => `/village/${p.key}`;
/** Row 32 slice 2: where the Town Hall pin sits on the map, % of the frame (the hill behind the main compound, R32 card). */
const TOWN_HALL_PIN = { x: 63, y: 20 } as const;
/**
 * On a phone the moon dial (`.vl-watch`, a 200 px watch in the map's top-right corner) sits exactly on x 63, y 20, so the pin
 * would be there and could not be tapped. It moves to the left of the same hill, clear of the dial and of the Waterfall marker.
 */
const TOWN_HALL_PIN_PHONE = { x: 20, y: 16 } as const;
/** The slice 1 route (HALL_OF_FAME_PATH in src/pages/TownHall.tsx); a literal, so the lazy page stays out of the Village bundle. */
const TOWN_HALL_PIN_TO = "/village/town-hall/hall-of-fame";
/** A closed place with a door anyone may walk through (the Market's Shop, roadmap row 8) stays enterable on the map. */
const hasOpenDoor = (p: VillagePlace) => openDoorOf(p) !== undefined;
const canVisitClosed = (p: VillagePlace) => hasOpenDoor(p);
/**
 * Where a tap on a place leads. A closed place with an open door (the Market's Shop) leads straight through the door:
 * one tap from the map to the Shop's hall, not a second one through the Market's hall (roadmap row 8).
 */
const pinHref = (p: VillagePlace, state: PlaceStateName) => (state === "closed" ? openDoorOf(p)?.to : undefined) ?? pinTo(p);
const RECEPTION_INDEX =VILLAGE_PLACES.findIndex((p) => p.key === "reception");
const ASPECT = VILLAGE_MAP.width / VILLAGE_MAP.height;

/** Map stage geometry for the CSS: image ratio and focal point (see .vl-cover). */
export const MAP_STAGE = {
  "--vl-ar": `${VILLAGE_MAP.width} / ${VILLAGE_MAP.height}`,
  "--vl-ratio": ASPECT,
  "--vl-fx": `${VILLAGE_MAP.focus.x}%`,
  "--vl-fy": `${VILLAGE_MAP.focus.y}%`,
} as CSSProperties;

/** Nearest place in a direction on the map; stays put when nothing lies that way. */
const neighbour = (from: number, dir: Direction): number => {
  const spots = [...VILLAGE_PLACES, HALL_SPOT];
  const a = spots[from];
  let best = from;
  let bestScore = Infinity;
  spots.forEach((p, i) => {
    if (i === from) return;
    const dx = (p.x - a.x) * ASPECT;
    const dy = p.y - a.y;
    const along = dir === "right" ? dx : dir === "left" ? -dx : dir === "down" ? dy : -dy;
    const across = dir === "left" || dir === "right" ? dy : dx;
    if (along < 1) return;
    const score = along + 2 * Math.abs(across);
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return best;
};

const useIsMobile = () => {
  const query = "(max-width: 767px)";
  const [mobile, setMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return mobile;
};

/** How long the active pin's crystal takes to fade out; it keeps turning until it is gone. */
const CRYSTAL_FADE_MS = 300;
/** Its size on the map (CSS px). */
const CRYSTAL_PX = 40;

/**
 * The one crystal over the active building (desktop map). `target` is the crystal for the active, lit pin
 * (or null); the returned value keeps the last crystal mounted for `CRYSTAL_FADE_MS` after the target goes,
 * so it can fade out instead of vanishing. One element, never one per pin: at most one loop on the screen.
 */
type PinCrystal = { key: string; element: CrystalElement; x: number; y: number };
const useLingeringCrystal = (target: PinCrystal | null) => {
  const [held, setHeld] = useState<PinCrystal | null>(target);
  useEffect(() => {
    if (target) {
      setHeld(target);
      return;
    }
    const id = window.setTimeout(() => setHeld(null), CRYSTAL_FADE_MS);
    return () => window.clearTimeout(id);
  }, [target]);
  return held;
};

/** null while the session is still being read. */
const useSignedIn = () => {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    supabase.auth
      .getSession()
      .then(({ data }) => live && setSignedIn(!!data.session))
      .catch(() => live && setSignedIn(false));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (live) setSignedIn(!!session);
    });
    return () => {
      live = false;
      sub.subscription.unsubscribe();
    };
  }, []);
  return signedIn;
};

/**
 * True while this browser holds a finished Top Talent reading that is not saved to an account.
 * Read from the device (localStorage), so it re-reads when the tab regains focus or another tab
 * writes it; a visitor who comes back from the test sees the village already knowing.
 */
const useGuestResult = (): boolean => {
  const [has, setHas] = useState(hasGuestTopTalentResult);
  useEffect(() => {
    const read = () => setHas(hasGuestTopTalentResult());
    window.addEventListener("focus", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("focus", read);
      window.removeEventListener("storage", read);
    };
  }, []);
  return has;
};

/**
 * A closed place's one enabled action (GoBY §25.4: the scene and the pane give one signal).
 * It is the same next move the map's card glows with: «Your next move: <the real next step>»,
 * leading where that card's ENTER leads. A guest holding a finished test on this device gets
 * «Keep your light lit» (the save, WP-7b: result first, account to save) instead, which is
 * that card's own move. A signed-out visitor also keeps «I already live here → sign in», quiet.
 */
const ClosedNextMove = ({
  hasResult,
  label,
  gives,
  to,
  onGo,
  signInTo,
}: {
  hasResult: boolean;
  /** «Your next move: <title>» for the move the map's card shows. */
  label: string;
  /** What the move gives: the result line of its quest row (§25.6). Empty when the card shows none. */
  gives: string;
  to: string;
  /** Leave for `to` with the village's own exit motion. */
  onGo: (e: MouseEvent<HTMLElement>) => void;
  /** Where a returning resident signs in; null for someone already signed in. */
  signInTo: string | null;
}) => {
  const { t } = useTranslation();
  const givesId = useId();
  return (
    <div className="vl-newcomer-path">
      {hasResult && readGuestTopTalentPayload() ? (
        <SaveCharacterCta buttonClassName="vl-enter vl-newcomer" formClassName="vl-save" />
      ) : (
        <Link className="vl-enter vl-newcomer" to={to} onClick={onGo} aria-describedby={gives ? givesId : undefined}>
          {label}
        </Link>
      )}
      {gives ? <p id={givesId} className="vl-newcomer__gives">{gives}</p> : null}
      {signInTo ? (
        <Link className="vl-mono vl-signin" to={signInTo}>
          {tr(t, "village.signIn", "I already live here → sign in")}
        </Link>
      ) : null}
    </div>
  );
};

/** The real moon tonight. Re-read every ten minutes so a tab left open follows the sky. */
const useVillageSky = (): VillageSky => {
  const [sky, setSky] = useState(() => getVillageSky());
  useEffect(() => {
    const id = window.setInterval(() => setSky(getVillageSky()), 10 * 60 * 1000);
    return () => window.clearInterval(id);
  }, []);
  return sky;
};

/**
 * Sky custom properties, set once on .vl-root. The moon is the shared layer (same for
 * every resident tonight); the Journey's dawn at the horizon (§14.11 step 6) is the
 * player's own and will be a separate layer with its own variables. Keep them apart.
 * Decorative values only: none of these is ever rendered as text.
 */
export const skyVars = (sky: VillageSky): CSSProperties =>
  ({
    "--sky-moon-illumination": sky.illumination.toFixed(3),
    "--sky-moon-phase": sky.cycle.toFixed(3),
    // Width of the terminator ellipse relative to the disc: 1 at new/full, 0 at the quarters.
    "--sky-moon-squeeze": Math.abs(Math.cos(sky.cycle * 2 * Math.PI)).toFixed(3),
    // The night sky in 8 levels of the real moon (new = darkest … full = brightest), for the veil over the night render.
    "--sky-veil-illumination": (moonLevel(sky.illumination) / 7).toFixed(3),
  }) as CSSProperties;

/** Night veil over the night render: darkest at new moon, gone at full moon, in 8 levels. By day it fades out (CSS, `data-light`). */
export const SkyVeil = ({ light }: { light: LightOfDay }) => <div className="vl-sky-veil" data-light={light} aria-hidden="true" />;

/** The moon disc with its real phase shape; lit on the right while waxing, the left while waning. */
export const SkyMoon = ({ sky }: { sky: VillageSky }) => (
  <div
    className="vl-moon"
    data-phase={sky.phase}
    data-waxing={sky.cycle < 0.5}
    data-gibbous={Math.cos(sky.cycle * 2 * Math.PI) < 0}
    aria-hidden="true"
  >
    <div className="vl-moon__glow" />
    <div className="vl-moon__disc">
      <div className="vl-moon__lit" />
      <div className="vl-moon__term" />
    </div>
  </div>
);

/** «New» beside a place that opened since the last visit: a word, so the reveal is never colour-only. */
const NewTag = () => {
  const { t } = useTranslation();
  return <span className="ps-tag ps-tag--next vl-new">{tr(t, "village.new", "New")}</span>;
};

const COLOR_KEY = (userId: string) => `village:seen-color-v1:${userId}`;

/**
 * Places that took their colour (done, or live) since this player last stood in the village,
 * for the one-time fill-in (§14.11, WP-15). Same shape as `useVillageChanges`: the village
 * remembers, per player and browser, which places it has already shown in colour; the set only
 * grows and is written at once, so a reload never replays it. With no memory (a new browser)
 * every coloured place counts as new, once. A guest, or storage that fails, gets no reveal.
 */
const useColorReveal = (userId: string | null, ready: boolean, coloredKeys: readonly string[]): string[] => {
  const [fresh, setFresh] = useState<string[]>([]);
  const coloredNow = coloredKeys.join("|");
  useEffect(() => {
    if (!ready || !userId) return;
    const now = coloredNow ? coloredNow.split("|") : [];
    let seen: string[] | null = null;
    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(COLOR_KEY(userId)) ?? "null");
      seen = Array.isArray(parsed) ? parsed.filter((k): k is string => typeof k === "string") : null;
    } catch {
      seen = null;
    }
    const added = unseenKeys(seen, now);
    // Keep what was already announced this visit (a re-run must not clear it).
    if (added.length > 0) setFresh((prev) => [...new Set([...prev, ...added])]);
    try {
      window.localStorage.setItem(COLOR_KEY(userId), JSON.stringify([...new Set([...(seen ?? []), ...now])]));
    } catch {
      // Private mode / quota: the reveal is cosmetic, ignore.
    }
  }, [userId, ready, coloredNow]);
  return fresh;
};

/** The current time, refreshed so a live window opens and closes while the page is up. */
const useNow = (everyMs: number) => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), everyMs);
    return () => window.clearInterval(id);
  }, [everyMs]);
  return now;
};

const Village = () => {
  const { t } = useTranslation();
  const { place: placeKey } = useParams<{ place?: string }>();
  const sky = useVillageSky();
  const place = getVillagePlace(placeKey);
  const navigate = useNavigate();
  const location = useLocation();
  // Intro v2: NEW GAME arrives here with `state.intro`; the cinematic plays over the Entry
  // Portal and ends on it, START GAME already in place (src/components/game/IntroSequence.tsx).
  const introState = (location.state ?? null) as { intro?: boolean; startGame?: boolean } | null;
  const [introOn, setIntroOn] = useState(() => placeKey === "reception" && !!introState?.intro);
  const startGame = placeKey === "reception" && !!(introState?.intro || introState?.startGame);
  const endIntro = useCallback(() => {
    setIntroOn(false);
    // Back/refresh must not replay it; the button keeps its START GAME. The history entry is
    // rewritten in place: a router navigate here would be a new location, and the app-wide
    // PageTransition would fade the Entry Portal out and in again right after the dissolve.
    try {
      const prev = (window.history.state ?? {}) as Record<string, unknown>;
      window.history.replaceState({ ...prev, usr: { startGame: true } }, "");
    } catch {
      /* history unavailable: a refresh may replay the intro, nothing breaks */
    }
  }, []);
  const mobile = useIsMobile();
  // px the open clock card runs past the map on a phone; the frame leaves this much room so the card pushes «Your next move» down
  const [clockPush, setClockPush] = useState(0);
  const signedIn = useSignedIn();
  const sheet = useCharacterSheet();
  // Read the same current saved reveal as Home, only when the waterfall needs a fallback.
  const treasureReveal = useQuery({
    queryKey: ["waterfall-uniqueness", sheet.userId, sheet.profileId],
    enabled: place?.key === "waterfall" && !sheet.isLoading && signedIn === true && !!sheet.profileId && !sheet.uniquenessPhrase?.trim(),
    queryFn: () => fetchTopTalentSnapshot<{ id: string; core_pattern: string | null; appleseed_data: { bullseyeSentence?: string } | null }>(sheet.profileId!, "id, core_pattern, appleseed_data"),
  });
  const guestReveal = signedIn === false ? readGuestTopTalentPayload() : null;
  const guestSentence = typeof guestReveal?.bullseyeSentence === "string" ? guestReveal.bullseyeSentence.trim() : null;
  const treasureSentence = sheet.uniquenessPhrase?.trim() || treasureReveal.data?.appleseed_data?.bullseyeSentence?.trim() || treasureReveal.data?.core_pattern?.trim() || guestSentence || null;
  const treasureLoading = sheet.isLoading || signedIn === null || treasureReveal.isFetching;
  // W2: the one player name (Reception's «Welcome back, <name>»); null for a guest.
  const playerName = displayName({ signedIn: signedIn === true, firstName: sheet.firstName });
  const now = useNow(60_000);
  // The state of every place, read from the save. Until the save has loaded, a place that
  // will turn out closed is drawn open and its ENTER is hidden, so a returning player
  // never sees the village fade and brighten again.
  const ready = !sheet.isLoading;
  // A finished test on this device counts for a visitor with no account (WP-7b): the next
  // move becomes «Save your character». Once saved, the sheet's chain takes over.
  const guestResult = useGuestResult();
  const save = placeSaveFromSheet(sheet, now, { "guest-result": signedIn === false && guestResult });
  // The talent they saw, read from the same local result (nothing is sent anywhere).
  const guestTalent = signedIn === false && guestResult ? readGuestTalentName() : null;
  // One next move and what changed since the last visit (WP-6, §14.6). Both wait for the save;
  // the move also waits for the session, so a guest never sees Reception flash before Save.
  const move = useVillageMove(sheet, save, ready && signedIn !== null) ?? null;
  const moveCopy = move ? nextMoveCopy(move, t) : null;
  const call = move?.callId ? moveCopy : null;
  // One move, one name: the call's own while the call is the move.
  const moveName = move?.callId ? tr(t, "moonCall.eyebrow", "This moon's call") : tr(t, "village.nextMove", "Your next move");
  const placeName = (p: VillagePlace) => p.key === "quest-board" && call ? call.place : villageName(p, t);
  const stationLine = (p: VillagePlace, state: PlaceStateName) =>
    p.key === "quest-board" && call ? call.title : doorPlaceLine(p, state, t, signedIn === true, playerName);
  // §25.4 step 1: one glow. Only the move's place reads `next`, the same as the rail and the pane row.
  const states: PlaceStateName[] = oneNextStates(VILLAGE_PLACES, VILLAGE_PLACES.map((p) => placeState(p, save)), move)
    .map((state, i) => VILLAGE_PLACES[i].key === "waterfall" ? "open" : state);
  // WP8 polish: until the save has loaded, no place says anything about progress. Every place draws open and
  // neutral and no state word shows (the empty save would otherwise print «Next» on the Entry Portal and «Open»
  // on Market and Town Hall for a frame, then correct itself). `ready` gates every state word below.
  const shown: PlaceStateName[] = states.map((s) => (!ready ? "open" : s));
  // §25.14 earned light: a quarter's solid is lit once its first place is open. Nothing is lit until the save loads.
  const quarterLit = litQuarters(VILLAGE_PLACES, ready ? shown : []);
  // Same gate as the shell (#458): the glyph is carried only after the intro and once the player has the instrument.
  const instrumentCarried =
    !introOn &&
    instrumentGate({ ever: readAiOsVisited(), topTalent: !!sheet.topTalent, mission: !!sheet.missionTitle, assets: sheet.assets.count > 0 });
  const changes = useVillageChanges(sheet.userId, VILLAGE_PLACES, save, ready);
  const changesLine = whatChangedLine(changes.fresh, t);
  const isNew = (p: VillagePlace) => changes.fresh.includes(p);
  // Issue #354: Home waits on the SAVE, not on the reveal. For a guest who has revealed, its tag
  // says so, in step with the next-move card, instead of «Not open yet».
  const gatedText = (p: VillagePlace, i?: number) =>
    ready && i !== undefined && shown[i] === "closed" && hasOpenDoor(p)
      ? openDoorWord(p, t)
      : ready && gatedByUnsavedTalent(p, save)
      ? tr(t, "village.state.gated", "Opens when your top talent is saved to your account")
      : undefined;
  // The first sale (J12, WP-11) lights the player's house on the map; its own state is unchanged.
  const isLit = (p: VillagePlace) => p.key === HOUSE_PLACE && ready && houseLit(save);
  // Places that took their colour since the last visit: the colour fills into them once (WP-15).
  const colorFresh = useColorReveal(
    sheet.userId,
    ready,
    VILLAGE_PLACES.filter((_, i) => states[i] === "done" || states[i] === "live").map((p) => p.key),
  );
  const isRevealed = (p: VillagePlace) => colorFresh.includes(p.key);
  // Window light = place state (village-as-dashboard step 3): brighter where the place holds
  // something for the player now, dark where it is locked. Until the save loads, every place
  // waits at «quiet» so nothing flashes.
  const lights: PlaceLight[] = VILLAGE_PLACES.map((p, i) =>
    ready ? placeLight(p, states[i], save, { isNew: isNew(p), houseLit: isLit(p) }) : "quiet",
  );
  const signal = (i: number) =>
    placeSignalKey(lights[i], shown[i]) === "unfinished" ? (
      <span className="ps-tag vl-signal">{tr(t, "village.signal.unfinished", "Unfinished")}</span>
    ) : null;
  // ENTER: the scene pushes in and the screen fades, then the route changes.
  const { leaving, leave } = useLeave("base");
  const [active, setActive] = useState<number | null>(null);
  const [moonSelected, setMoonSelected] = useState(false);
  // Keep the last scene mounted after leaving it, so map ← place can crossfade too.
  const [lastPlace, setLastPlace] = useState<VillagePlace | undefined>(place);
  if (place && place !== lastPlace) setLastPlace(place);
  const mapSrc = useSceneSrc(VILLAGE_MAP.image);
  // Light of the day (§14.11a): the render for the player's local time. Light skins keep their own day render of the village.
  const skinName = useDocumentSkin();
  const light = useLightOfDay(!isLightSkin(skinName));
  const placeSrc = useSceneSrc(lastPlace?.image ?? "");
  const pinRefs = useRef<(HTMLElement | null)[]>([]);
  const enterRef = useRef<HTMLAnchorElement>(null);
  // Row 8d/29: the Waterfall's one action opens the chest in place and shows the player's Uniqueness sentence.
  const [chestOpen, setChestOpen] = useState(false);
  useEffect(() => { if (!place) setChestOpen(false); }, [place]);
  // Particles left here by earlier players (WP-17). Follows the last scene so they fade with it.
  const particles = useVillageParticles(lastPlace?.key ?? null);
  // The others here now, as anonymous lights (WP-21). This tab appears with its soul /
  // top-talent hue, and with a first name only if the player opted in; nothing else leaves.
  const presencePrefs = useVillagePresencePrefs();
  const soul = useSoulColors(sheet.soulColors, sheet.topTalent);
  const presenceReady = presencePrefs.ready && ready;
  const presence = useVillagePresence({
    placeKey: place?.key ?? MAP_PLACE_KEY,
    listen: presencePrefs.ready,
    appear: presenceReady && presencePrefs.presenceOn,
    hue: hueFromColor(soul.colors?.[0]),
    firstName: presencePrefs.showName ? firstNameOf(sheet.firstName) : null,
  });

  // A crystal floats over the active building when its quarter is lit: desktop map only, one at a time.
  const activePlace = active !== null ? VILLAGE_PLACES[active] : null;
  const activeCrystal = activePlace && !mobile && !place && ready ? crystalOfQuarter(activePlace.element) : null;
  const crystalTarget = useMemo<PinCrystal | null>(
    () =>
      activePlace && activeCrystal && quarterLit[activePlace.element]
        ? { key: activePlace.key, element: activeCrystal, x: activePlace.x, y: activePlace.y }
        : null,
    // quarterLit is a fresh object each render; its one relevant bit is read here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activePlace, activeCrystal, activePlace ? quarterLit[activePlace.element] : false],
  );
  const pinCrystal = useLingeringCrystal(crystalTarget);
  // Roadmap 4.5: the one closed hall (the Excalibur circle with Sasha). Not a village place: its door reads the
  // player's four signals (4.1) and opens with D. No other place's state depends on it.
  const hall = useExcaliburHall(signedIn);
  const [hallOpen, setHallOpen] = useState(false);
  const hallOpener = useRef<HTMLElement | null>(null);
  // Until the village has read the save, the hall says nothing about its state either (WP8-5).
  const hallShown = useMemo(() => (ready ? hall : { ...hall, status: "loading" as const }), [ready, hall]);
  const openHall = useCallback((opener: HTMLElement) => {
    hallOpener.current = opener;
    setHallOpen(true);
  }, []);

  // Fonts, scoped to this page.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_HREF;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  // Tab title, scoped to this page; follows the language switcher.
  useEffect(() => {
    const prevTitle = document.title;
    const ownTitle = tr(t, "village.tabTitle", "The Digital Village · FindYourTopTalent");
    document.title = ownTitle;
    return () => {
      // The scene leaves after its fade, when the next page (the Shop, say) has already named its tab:
      // give the old title back only if the tab still wears the village's own.
      if (document.title === ownTitle) document.title = prevTitle;
    };
  }, [t]);

  // Coming back from a place, the map remembers where you were.
  useEffect(() => {
    if (!place) return;
    setActive(VILLAGE_PLACES.findIndex((p) => p.key === place.key));
  }, [place]);

  // The My AI pin opens the carried instrument; if it is not carried for this player yet, say so on the tap.
  // The line closes on a second tap, on Escape and when the player moves to another place (row 9, judge 2026-12-25).
  const { note: airNote, toggle: toggleAirNote, clear: clearAirNote } = useAirNote();
  const openAirInstrument = useCallback(() => {
    if (requestInstrumentOpen()) {
      clearAirNote();
      return;
    }
    toggleAirNote(
      t("instrument.notYet", {
        defaultValue: "Your instrument is carried once your top talent, mission and assets are saved. Until then, your next move is below.",
      }),
    );
  }, [t, toggleAirNote, clearAirNote]);

  const select = useCallback((i: number, focus = false) => {
    if (VILLAGE_PLACES[i]?.key !== "oracle") clearAirNote();
    setMoonSelected(false);
    setActive(i);
    if (focus) pinRefs.current[i]?.focus({ preventScroll: true });
  }, [clearAirNote]);

  // Keyboard. Map: arrows move between places, Enter opens (like the title menu).
  // Place: Enter goes in, Escape returns to the map.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (hallOpen && !place) return; // the hall's door is open over the map: its dialog owns the keys
      if (place) {
        if (e.key === "Escape") {
          const el = document.activeElement;
          if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) return; // typing a particle
          e.preventDefault();
          navigate("/village");
        } else if (e.key === "Enter") {
          const el = document.activeElement;
          if (el && el !== document.body) return; // a focused link activates natively
          e.preventDefault();
          enterRef.current?.click();
        }
        return;
      }
      if (mobile) return;
      const dir: Direction | null =
        e.key === "ArrowRight" ? "right" : e.key === "ArrowLeft" ? "left"
        : e.key === "ArrowDown" ? "down" : e.key === "ArrowUp" ? "up" : null;
      if (dir) {
        e.preventDefault();
        select(active === null ? RECEPTION_INDEX : neighbour(active, dir), true);
      } else if (e.key === "Enter" && active !== null) {
        const el = document.activeElement;
        if (el && el !== document.body) return; // a focused link activates natively
        e.preventDefault();
        pinRefs.current[active]?.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [place, mobile, active, select, navigate, hallOpen]);

  if (placeKey && (!place || place.key === "oracle")) return <Navigate to="/village" replace />;

  const current = active !== null ? VILLAGE_PLACES[active] : null;
  const lastIndex = lastPlace ? VILLAGE_PLACES.indexOf(lastPlace) : -1;
  const lastState = lastIndex >= 0 ? shown[lastIndex] : "open";
  // Closed and live say their own line; every other state keeps the place's line.
  const lastDoor = lastPlace && lastState === "closed" ? openDoorOf(lastPlace) : undefined;
  // A closed place whose door stands open does not say «Not open yet» over that door: it says what is open and
  // what waits, and its one action leads through the door (the Market: the Shop is open, the rest waits).
  const lastLine = lastPlace && lastDoor
    ? openDoorLine(lastPlace, t)
    : lastPlace && (lastState === "closed" || lastState === "live")
    ? placeLine(lastPlace, lastState, t, signedIn === true, playerName)
    : undefined;
  const sceneState: PlaceStateName = lastDoor ? "open" : lastState;
  const enterTo = lastDoor?.to ?? lastPlace?.to ?? "";
  const lastPending = lastIndex >= 0 && !ready && states[lastIndex] === "closed";
  // The colour the player has brought back to this place (placeColor): each earned object
  // shines and gives the scene a little more colour. Until the save loads, the scene stays grey.
  const lastObjects = lastPlace && ready
    ? placeObjects(lastPlace.key, {
        ...save.met,
        ...Object.fromEntries((sheet.victories ?? []).map((id) => [id, true])),
        ...(lastPlace.key === "academy" ? watchedCourseObjects() : {}),
      })
    : [];
  const lastSoul = placeSoul(lastObjects);

  return (
    <div className={`vl-root${leaving ? " is-leaving" : ""}`} data-view={place ? "place" : "map"} data-progress={ready ? "ready" : "loading"} data-instrument={instrumentCarried ? "on" : "off"} style={skyVars(sky)}>
      {/* #562 item 8: on a phone the top controls are fixed over a scrolling page; this solid band sits
          under them (and over the text) so nothing slides beneath the header. Hidden from 768px. */}
      <div className="vl-topband" aria-hidden="true" data-testid="village-topband" />
      <div className="vl-grain" aria-hidden="true" />
      {/* Lunar only: the player's soul colors and the sky, from the same save as placeState (§14.11). */}
      <LunarWorldSync sheet={sheet} save={save} />

      <main>
        <section className={`vl-layer vl-map${place ? "" : " is-on"}`} aria-label={tr(t, "village.mapAria", "Digital Village map")}>
          <header className="vl-head vl-intro">
            <p className="vl-mono">{tr(t, "village.eyebrow", "The Game of Being Me")}</p>
            <h1>{tr(t, "village.title", "The Digital Village")}</h1>
            <p className="vl-mono vl-moonline">{villageSkyMood(sky.phase, t)}</p>
          </header>

          {/* --vl-zx/--vl-zy: the place the map zooms toward when it fades out (WP-15). */}
          <div
            className="vl-frame"
            style={{
              ...MAP_STAGE,
              "--vl-zx": `${lastPlace?.x ?? 50}%`,
              "--vl-zy": `${lastPlace?.y ?? 50}%`,
              // phone: the open clock card runs below the map; this space makes it push «Your next move» down, never cover it
              ...(clockPush > 0 ? { marginBottom: clockPush } : null),
            } as CSSProperties}
          >
            <div className="vl-cover">
             <div className="vl-zoom">
              <div className="vl-drift">
                <VillageMapArt
                  light={light}
                  nightSrc={mapSrc}
                  alt={tr(t, "village.map.alt", VILLAGE_MAP.alt)}
                  width={VILLAGE_MAP.width}
                  height={VILLAGE_MAP.height}
                />
                <SkyVeil light={light} />
                <LunarPaths states={shown} />
                <ul className="vl-pins">
                  {VILLAGE_PLACES.map((p, i) => {
                    const style = {
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      "--vl-d": `${-i * 0.55}s`,
                      "--vl-ly": `${p.labelDy ?? 0}px`,
                    } as CSSProperties;
                    const cls = `vl-pin${p.key === "town-hall" ? " vl-pin--town-hall" : ""}${p.side === "left" ? " vl-pin--left" : ""}${i === active ? " is-active" : ""}${isNew(p) ? " is-new" : ""}${isRevealed(p) ? " is-reveal" : ""}${isLit(p) ? " is-lit" : ""} vl-light--${lights[i]}`;
                    return (
                      // Issue #270: a closed pin is aria-disabled (PlaceState's default) and goes nowhere:
                      // no dead arch. It still takes hover and focus, so its «Opens when…» line shows below.
                      <PlaceState key={p.key} as="li" state={shown[i]} className={cls} style={style} tag={false} disabled={shown[i] === "closed" && canVisitClosed(p) ? false : undefined}>
                        {/* The building's windows: how much light this place has for the player now. */}
                        <span className="vl-window" aria-hidden="true" />
                        {p.key === "waterfall" ? (
                          <Link
                            ref={(el) => { pinRefs.current[i] = el; }}
                            className="vl-pin__link"
                            data-testid="waterfall-treasure-marker"
                            aria-label={placeName(p)}
                            to={pinTo(p)}
                            style={{ pointerEvents: "auto", minWidth: 44 }}
                            onMouseEnter={() => select(i)}
                            onFocus={() => select(i)}
                          >
                            <TreasureChestMark />
                            <span className="vl-pin__name" style={{ color: "#F3E6C4", background: "rgba(4,26,47,0.88)", ...(mobile ? { position: "absolute", left: -55, top: 36, width: 145, boxSizing: "border-box", whiteSpace: "normal", fontSize: 10, letterSpacing: "0.08em", lineHeight: 1.5 } : {}) }}>{placeName(p)}</span>
                          </Link>
                        ) : mobile ? (
                          // Mobile: the list below is the menu; dots only mark the buildings.
                          <span className="vl-pin__link" aria-hidden="true">
                            <span className="vl-dot ps-fade" />
                          </span>
                        ) : p.key === "oracle" ? (
                          // Issue #562 item 6: the air quarter's pin is the instrument's door. A tap opens it; where
                          // it is not carried yet, the hint line below says why (never a dead container).
                          <button
                            type="button"
                            ref={(el) => {
                              pinRefs.current[i] = el;
                            }}
                            className="vl-pin__link vl-pin__link--instrument"
                            data-testid="pin-instrument"
                            aria-haspopup="dialog"
                            aria-label={placeName(p)}
                            onClick={openAirInstrument}
                            onMouseEnter={() => select(i)}
                            onFocus={() => select(i)}
                          >
                            <span className="vl-dot ps-fade" aria-hidden="true" />
                            <span className="vl-pin__name">{placeName(p)}</span>
                          </button>
                        ) : shown[i] === "closed" && !canVisitClosed(p) ? (
                          <a
                            ref={(el) => {
                              pinRefs.current[i] = el;
                            }}
                            className="vl-pin__link is-locked"
                            role="link"
                            aria-disabled="true"
                            tabIndex={0}
                            onMouseEnter={() => select(i)}
                            onFocus={() => select(i)}
                          >
                            <span className="vl-dot ps-fade" aria-hidden="true" />
                            <span className="vl-pin__name">{placeName(p)}</span>
                            {ready ? <PlaceStateTag state={shown[i]} text={gatedText(p)} /> : null}
                          </a>
                        ) : (
                          <Link
                            ref={(el) => {
                              pinRefs.current[i] = el;
                            }}
                            className={`vl-pin__link${p.key === "town-hall" ? " vl-pin__link--town-hall" : ""}`}
                            data-testid={p.key === "town-hall" ? "town-hall-building-link" : undefined}
                            aria-label={p.key === "town-hall" ? t("townHall.pin") : undefined}
                            to={pinHref(p, shown[i])}
                            onMouseEnter={() => select(i)}
                            onFocus={() => select(i)}
                          >
                            <span className="vl-dot ps-fade" aria-hidden="true" />
                            <span className="vl-pin__name">{placeName(p)}</span>
                            {ready ? <PlaceStateTag state={shown[i]} text={gatedText(p, i)} /> : null}
                            {signal(i)}
                            {isNew(p) ? <NewTag /> : null}
                            {isLit(p) ? <span className="vl-lit-word">{tr(t, "village.lit", "Lit")}</span> : null}
                          </Link>
                        )}
                        {/* Row 8c: the element sign is a one-tap link to its short address (/fire …), beside the place link, never in it. */}
                        {!mobile ? (
                          <ElementShortcut element={p.element} lit={quarterLit[p.element]} size={16} className="vl-pin__element" signClassName="vl-sign" />
                        ) : null}
                        {/* Beside the link, not in it: a light leads nowhere. */}
                        <PresenceLights lights={presence[p.key]} variant="pin" />
                      </PlaceState>
                    );
                  })}
                  <ExcaliburHallPin hall={hallShown} mobile={mobile} onOpen={openHall} active={active === VILLAGE_PLACES.length} onSelect={() => select(VILLAGE_PLACES.length)} buttonRef={(el) => { pinRefs.current[VILLAGE_PLACES.length] = el; }} />
                  <li className="vl-pin vl-collectives-pin" data-testid="collectives-pin" style={{ left: `${COLLECTIVES_SPOT.x}%`, top: `${COLLECTIVES_SPOT.y}%` }}>
                    {/* A real link on the phone too (the other pins are dots there): the list below has no row for this room. */}
                    <Link
                      className="vl-pin__link"
                      to={COLLECTIVES_ROOM}
                      data-testid="collectives-pin-link"
                      style={{ pointerEvents: "auto", minWidth: 44, zIndex: 2 }}
                    >
                      <CollectivesMark />
                      <span className="vl-pin__name" style={{ color: "#F3E6C4", background: "rgba(4,26,47,0.88)", ...(mobile ? { position: "absolute", left: -4, top: 36, width: 110, boxSizing: "border-box", whiteSpace: "normal", fontSize: 10, letterSpacing: "0.08em", lineHeight: 1.5 } : {}) }}>{t("collectiveRoom.pin")}</span>
                    </Link>
                  </li>
                  {/* Row 32 slice 2: the Town Hall pin on the hill behind the main compound (docs/tasks/R32.md, pin ≈ x 63, y 20).
                      It opens the Hall of Fame page (phone: another spot, see TOWN_HALL_PIN_PHONE). It is not a place (no state, no lock, no keyboard-arrow slot): one link,
                      44 px tall and wide, tappable on the phone too (the dots there are not, so pointer-events is set here; z-index 1 is what
                      `[data-place-state] .vl-pin__link` gives a place in the Lunar skin, where .vl-pins has no stacking context of its own). */}
                  <li className="vl-pin vl-townhall-pin" data-testid="town-hall-pin" style={{ left: `${(mobile ? TOWN_HALL_PIN_PHONE : TOWN_HALL_PIN).x}%`, top: `${(mobile ? TOWN_HALL_PIN_PHONE : TOWN_HALL_PIN).y}%` }}>
                    <Link
                      className="vl-pin__link"
                      data-testid="town-hall-pin-link"
                      to={TOWN_HALL_PIN_TO}
                      aria-label={t("townHall.pin")}
                      style={{ pointerEvents: "auto", minWidth: 44, minHeight: 44, zIndex: 1 }}
                    >
                      <span className="vl-dot ps-fade" aria-hidden="true" />
                      <span
                        className="vl-pin__name"
                        style={mobile ? { position: "absolute", left: 9, top: -26, transform: "translateX(-50%)", width: "max-content", fontSize: 10, letterSpacing: "0.08em", lineHeight: 1.5, color: "#F3E6C4", background: "rgba(4,26,47,0.88)" } : undefined}
                      >
                        {t("townHall.pin")}
                      </span>
                    </Link>
                  </li>
                </ul>
                {pinCrystal ? (
                  // One crystal, above the active building. It fades in on mount and out when the pin is no longer active.
                  <span
                    key={pinCrystal.key}
                    className="vl-crystal"
                    aria-hidden="true"
                    data-testid="village-crystal"
                    data-element={pinCrystal.element}
                    style={{ left: `${pinCrystal.x}%`, top: `${pinCrystal.y}%`, opacity: crystalTarget ? 1 : 0 }}
                  >
                    <ElementCrystal element={pinCrystal.element} size={CRYSTAL_PX} spin reduced={prefersReducedMotion()} />
                  </span>
                ) : null}
              </div>
             </div>
            </div>
            <div className="vl-vignette" aria-hidden="true" />
            <SkyMoon sky={sky} />
            {/* The biological clock (#385): a compact watch in the map's top-right corner; its card
                (views 2–3, with the player's Moon Focus) drops down over the map. */}
            <MoonDial className="vl-watch" onPush={setClockPush} onTap={() => { setActive(null); clearAirNote(); setMoonSelected(true); }} />
            {/* On a phone the painted hall sits beneath the dial. This transparent, 44px-minimum door
                stays above that dial and uses the same localized name and destination as the registry pin. */}
            {mobile ? (
              <Link
                className="vl-town-hall-building-phone"
                data-testid="town-hall-building-link"
                to="/village/town-hall"
                aria-label={t("townHall.pin")}
              />
            ) : null}
          </div>

          <div className={`vl-foot vl-intro${moonSelected ? " is-moon" : ""}`}>
            <p
              key={moonSelected ? "moon" : current?.key ?? "idle"}
              className={`vl-hint${current || moonSelected ? "" : " is-idle"}`}
              data-testid="village-hint"
              aria-live="polite"
            >
              {moonSelected ? <MoonBeat /> : active === VILLAGE_PLACES.length ? tr(t, "village.hall.inside", "Your session with Sasha, group or one to one.") : airNote && current?.key === "oracle"
                ? airNote
                : current && active !== null
                  ? stationLine(current, shown[active])
                  : tr(t, "village.choosePlace", "Choose a place")}
            </p>
          </div>
          {/* Home on every width (GoBY §25.12): «← Title» in the corner from 768px; on a phone the same link
              is a compact «←» button in the top bar, left of the moon medallion. The name is the aria-label. */}
          <Link className="vl-mono vl-corner" to="/" aria-label={tr(t, "village.backTitleAria", "Back to title")}>
            <span className="vl-corner__full">{tr(t, "village.backTitle", "← Title")}</span>
            <span className="vl-corner__icon" aria-hidden="true">←</span>
          </Link>

          {/* WP-6 (§14.6): what changed since the last visit, and the one next move. One hint, never a list. */}
          {changesLine || move ? (
            <div className="vl-move">
              {changesLine ? (
                <p className="vl-mono vl-move__changed" role="status">{changesLine}</p>
              ) : null}
              {move && moveCopy ? (
                <aside className="vl-move__card" aria-label={moveName} data-kind={move.kind}>
                  {/* The call's name is the place line below; one name, not an eyebrow and a place. */}
                  {move.callId ? null : <p className="vl-mono vl-move__eyebrow">{moveName}</p>}
                  <p className="vl-move__where">
                    <span className="vl-move__place">{moveCopy.place}</span>
                    {/* The place is named once: skip the title when it only repeats the place (see moveTitle). */}
                    {moveCopy.title.toLowerCase() !== moveCopy.place.toLowerCase() ? ` · ${moveCopy.title}` : null}
                    {move.optional ? <span className="vl-move__optional"> ({journeyOptionalWord(t)})</span> : null}
                  </p>
                  {guestTalent && awaitingSave(save) ? (
                    <p className="vl-move__result">
                      {String(t("village.yourTalent", { name: guestTalent, defaultValue: "Your top talent: {{name}}" }))}
                    </p>
                  ) : null}
                  {move.kind === "step" ? <p className="vl-move__result">{moveCopy.result}</p> : null}
                  <Link
                    className="vl-enter vl-move__enter"
                    to={move.to}
                    aria-label={t("village.enterPlace", { place: moveCopy.place, defaultValue: "Enter {{place}}" })}
                    onClick={(e) => leave(() => navigate(move.to), e)}
                  >
                    {tr(t, "village.enter", "ENTER")}
                  </Link>
                </aside>
              ) : null}
            </div>
          ) : null}

          <Link className="vl-mono vl-signin vl-forum vl-forum--create" to="/village/of" data-testid="village-create-link">
            {tr(t, "village.of.enter", "Create a village")}
          </Link>
          <Link className="vl-mono vl-signin vl-forum" to="/forum">
            {t("etalonPage.forum.title")}
          </Link>
          <nav className="vl-list" aria-label={tr(t, "village.placesNav", "Places")}>
            <ul>
              {VILLAGE_PLACES.map((p, i) => p.key !== "oracle" && (
                <PlaceState key={p.key} as="li" state={shown[i]} className={`vl-light--${lights[i]} ${isNew(p) ? "is-new" : ""} ${isRevealed(p) ? "is-reveal" : ""} ${isLit(p) ? "is-lit" : ""} ${mobile ? "has-element" : ""}`.trim().replace(/\s+/g, " ") || undefined} tag={false} disabled={shown[i] === "closed" && canVisitClosed(p) ? false : undefined}>
                  {shown[i] === "closed" && !canVisitClosed(p) ? (
                    // Issue #270: closed means aria-disabled and no navigation; the line says what opens it.
                    <a role="link" aria-disabled="true" tabIndex={0} className="is-locked">
                      <span className="vl-list__name">{placeName(p)}</span>
                      {ready ? <PlaceStateTag state={shown[i]} text={gatedText(p)} /> : null}
                      <span className="vl-list__line">{stationLine(p, shown[i])}</span>
                    </a>
                  ) : (
                    <Link to={pinHref(p, shown[i])}>
                      <span className="vl-list__name">{placeName(p)}</span>
                      {ready ? <PlaceStateTag state={shown[i]} text={gatedText(p, i)} /> : null}
                      {signal(i)}
                      {isNew(p) ? <NewTag /> : null}
                      {isLit(p) ? <span className="vl-lit-word">{tr(t, "village.lit", "Lit")}</span> : null}
                      <span className="vl-list__line">{stationLine(p, shown[i])}</span>
                    </Link>
                  )}
                  {/* Row 8c: the element sign is a one-tap link to its short address, beside the row's link, never in it. */}
                  {mobile ? (
                    <ElementShortcut element={p.element} lit={quarterLit[p.element]} size={16} className="vl-list__element" />
                  ) : null}
                </PlaceState>
              ))}
              <ExcaliburHallRow hall={hallShown} onOpen={openHall} />
              {/* Row 32 slice 1: a text link to the Hall of Fame; the map pin comes in slice 2. */}
              <li>
                <Link to="/village/town-hall/hall-of-fame" data-testid="village-hall-of-fame-link">
                  <span className="vl-list__name">{t("townHall.link")}</span>
                </Link>
              </li>
            </ul>
          </nav>
        </section>

        {lastPlace && (
          <section
            className={`vl-layer vl-place${place ? " is-on" : ""}${lastPlace.key === "waterfall" ? " vl-place--chest" : ""}`}
            aria-label={placeName(lastPlace)}
          >
            <Link className="vl-mono vl-back" to="/village">{tr(t, "village.backVillage", "← Village")}</Link>
            {/* §25.3: the scene and the second pane stand together; keyed by place, so every entry opens it afresh. */}
            <PlaceRoomsPane key={lastPlace.key} place={lastPlace} save={save} signedIn={signedIn === true} mobile={mobile} move={move} ready={ready} />
            <PlaceState
              state={sceneState}
              className="vl-place__state"
              style={{ "--vl-soul": lastSoul.toFixed(3) } as CSSProperties}
              bodyClassName="vl-place__copy"
              scene={
                <>
                {lastPlace.key === "waterfall" ? (
                  // Row 8d: the chest sits in a square frame sized to cover the screen, so the glow and the shade
                  // (percentages of the frame) stay on the chest at any screen shape. The title and the line sit above it.
                  <div className="vl-chest-frame" data-chest-open={chestOpen}>
                    <img
                      className="vl-place__img"
                      data-intro-anchor="scene"
                      src={placeSrc}
                      alt={placeAlt(lastPlace, t)}
                      decoding="async"
                    />
                    <span className="vl-chest-shade" aria-hidden="true" />
                    <span className="vl-chest-glow" aria-hidden="true" style={chestOpen ? { filter: "brightness(1.3)" } : undefined} />
                    <button
                      type="button"
                      data-testid="waterfall-chest-target"
                      aria-label={tr(t, "village.place.waterfall.open", "Open the chest")}
                      aria-expanded={chestOpen}
                      onClick={() => setChestOpen(true)}
                      style={{ position: "absolute", left: "36%", top: "56%", width: "30%", height: "26%", minWidth: 44, minHeight: 44, zIndex: 1, cursor: "pointer", background: "transparent", border: 0, borderRadius: 12 }}
                    />
                  </div>
                ) : (
                <img
                  className="vl-place__img"
                  data-intro-anchor="scene"
                  src={placeSrc}
                  alt={placeAlt(lastPlace, t)}
                  decoding="async"
                  style={{
                    objectPosition: sceneObjectPosition(lastPlace),
                    transformOrigin: sceneObjectPosition(lastPlace),
                  }}
                />
                )}
                {/* The objects of this place: earned ones in iridescent hues, the rest a faint trace. */}
                {lastObjects.length > 0 ? (
                  <ul className="vl-objects" aria-hidden="true">
                    {lastObjects.map((o, i) => (
                      <li
                        key={o.id}
                        className={`vl-object${o.earned ? " is-earned" : ""}`}
                        style={{ "--vl-i": i, "--vl-y": `${Math.abs(i - (lastObjects.length - 1) / 2) * 3}px` } as CSSProperties}
                      />
                    ))}
                  </ul>
                ) : null}
                </>
              }
              line={lastLine}
              action={
                lastPlace.key === "waterfall" ? (
                  chestOpen ? null : (
                    <button type="button" className="vl-enter" onClick={() => setChestOpen(true)}>
                      {tr(t, "village.place.waterfall.open", "Open the chest")}
                    </button>
                  )
                ) : (
                <Link
                  ref={enterRef}
                  className={`vl-enter${lastPending ? " is-pending" : ""}`}
                  to={enterTo}
                  aria-label={
                    lastDoor
                      ? tr(t, `village.enterDoor.${lastPlace.key}`, "Enter the Shop")
                      : startGame && lastPlace.key === "reception"
                      ? tr(t, "intro.startGame", "START GAME")
                      : t("village.enterPlace", { place: placeName(lastPlace), defaultValue: "Enter {{place}}" })
                  }
                  data-intro-anchor={lastPlace.key === "reception" ? "start" : undefined}
                  onClick={(e) => leave(() => navigate(enterTo), e)}
                >
                  {startGame && lastPlace.key === "reception" ? tr(t, "intro.startGame", "START GAME") : tr(t, "village.enter", "ENTER")}
                </Link>
                )
              }
              after={
                <>
                  {/* Leaving a particle (WP-17) is for someone standing inside, so a closed place offers none. */}
                  {lastState !== "closed" && !lastPending && (
                    <LeaveParticle
                      key={lastPlace.key}
                      placeKey={lastPlace.key}
                      api={particles}
                      startOpen={hasParticleInvite(lastPlace.key)}
                    />
                  )}
                </>
              }
              afterEnabled={
                // A closed place has no ENTER, so it gives one enabled move instead (§25.4): the
                // same next move the map glows with. It sits outside the closed (aria-disabled)
                // group, so it reads enabled; and it says what it gives (§25.6), as its quest row does.
                // With a result on this device it is «Keep your light lit»; a returning resident can
                // still sign in and come back.
                lastState === "closed" && !lastDoor && !lastPending && move && moveCopy && signedIn !== null ? (
                  <>
                  <ClosedNextMove
                    key={guestResult ? "save" : "move"}
                    hasResult={signedIn === false && guestResult}
                    label={`${moveName}: ${moveCopy.title}`}
                    gives={moveCopy.result}
                    to={move.to}
                    onGo={(e) => leave(() => navigate(move.to), e)}
                    signInTo={signedIn === false ? `/auth?redirect=${encodeURIComponent(lastPlace.to)}` : null}
                  />
                  {lastPlace.key === "waterfall" ? <ChestDoorLink withLine={false} /> : null}
                  </>
                ) : undefined
              }
            >
              <h2>{placeName(lastPlace)}</h2>
              {lastPlace.key === "waterfall" && chestOpen ? (
                <div role="status" aria-busy={treasureLoading}>
                  {treasureLoading ? (
                    <p className="vl-place__line">{tr(t, "village.place.waterfall.loading", "Finding your saved Uniqueness…")}</p>
                  ) : treasureSentence ? (
                    <div data-testid="waterfall-uniqueness-crystal" style={{ maxWidth: 600, margin: "18px auto 0", padding: "18px 20px", border: "1px solid rgba(240,194,127,0.5)", borderRadius: "20px 6px", background: "linear-gradient(135deg, rgba(66,47,92,0.85), rgba(4,26,47,0.92))", boxShadow: "0 0 28px rgba(240,194,127,0.2)", color: "#F3E6C4" }}>
                      <svg width="40" height="48" viewBox="0 0 40 48" fill="none" aria-hidden="true" style={{ filter: "drop-shadow(0 0 8px rgba(240,194,127,0.7))" }}>
                        <path d="M20 2 36 16 32 35 20 46 8 35 4 16Z" fill="#84769D" stroke="#F3E6C4" />
                        <path d="m20 2 8 14-8 30-8-30Zm-16 14h32M8 35l12-5 12 5" stroke="#F3E6C4" />
                      </svg>
                      <p className="vl-place__line vl-place__sentence" style={{ color: "#F3E6C4", marginTop: 10 }}>{treasureSentence}</p>
                    </div>
                  ) : (
                    <>
                      <p className="vl-place__line">{tr(t, "village.place.waterfall.empty", "Find your Uniqueness first")}</p>
                      <Link className="vl-enter" to={ZOG_ENTRY_PATH}>{tr(t, "village.place.waterfall.reveal", "Reveal your Top Talent")}</Link>
                    </>
                  )}
                </div>
              ) : lastLine ? null : <p className="vl-place__line">{lastPlace.key === "quest-board" && call ? call.title : placeTagline(lastPlace, t, signedIn === true, playerName)}</p>}
              {lastPlace.key === "reception" ? <ChestDoorLink /> : null}
            </PlaceState>
            {/* Sky and particles belong to the village, not the building: they do not fade when it is closed. */}
            <SkyVeil light="night" />
            <SkyMoon sky={sky} />
            <PlaceParticles particles={particles.particles} />
            <PresenceLights lights={presence[lastPlace.key]} variant="scene" />
          </section>
        )}
      </main>
      {/* The hall's door (4.5): a dialog over the map, opened from its pin or its row. */}
      {!place ? <ExcaliburHallDoor hall={hall} open={hallOpen} onOpenChange={setHallOpen} returnFocusTo={hallOpener} /> : null}
      {introOn ? <IntroSequence anchorSelector='[data-intro-anchor="start"]' onDone={endIntro} /> : null}
      {/* The navigation instrument, carried onto the map (the map has no shell). Same gate as in the shell. */}
      <YourAiInstrument
        enabled={instrumentCarried}
        ownerId={sheet.userId}
        lit={quarterLit}
        avoid=".vl-move__card"
      />
      {/* The first reveal of the instrument (architecture §5.3): once, after the profile exists and never
          before the top talent result. Not tied to the glyph's gate;
          only the game intro keeps it waiting. */}
      <InstrumentRevealGate
        enabled={!introOn}
        ownerId={sheet.userId}
        profileCreated={!!sheet.userId}
        topTalentDone={!!sheet.topTalent}
      />
    </div>
  );
};

export default Village;
