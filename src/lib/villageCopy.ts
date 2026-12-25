import type { TFunction } from "i18next";
import type { PlaceStateName } from "@/lib/placeState";

/**
 * Village copy through i18n (issue #203).
 *
 * The English of the village lives in its data files (`VILLAGE_PLACES`, `JOURNEY_MODULES`,
 * `JOURNEY_SEQUENCE`, `VILLAGE_SKY_MOODS`): they stay the source and the tests read them.
 * Each string is translated at render under a stable key in `src/locales/<lng>/common.json`
 * (`village.*`), with the English as the `defaultValue`. Pass no `t` and you get the English
 * source, the same shape as `journeyStepLabel(item, t?)` in `journeyLabels.ts`.
 *
 * With the English as `defaultValue`, a surface also renders correctly where i18n is not
 * initialised (server-rendered tests) and a key missing from ru / es falls back to English.
 */

/** `key` translated, else the English. A missing `key` or `t` is the English too. */
export const tr = (t: TFunction | undefined, key: string | undefined, english: string): string =>
  t && key ? String(t(key, { defaultValue: english })) : english;

/** English source of the state words; `village.state.<state>` translates them. `open` has none. */
const STATE_WORD: Record<PlaceStateName, string | null> = {
  closed: "Not open yet",
  open: null,
  next: "Next",
  done: "Done",
  live: "Live",
};

/** The state as a word in the reader's language, or null for `open`. */
export const stateWordText = (state: PlaceStateName, t?: TFunction): string | null => {
  const english = STATE_WORD[state];
  return english ? tr(t, `village.state.${state}`, english) : null;
};

/** The name of a village place: «Reception», «Home» … */
export const placeName = (p: { key: string; name: string }, t?: TFunction): string =>
  tr(t, p.key === "quest-board" ? "moonCall.eyebrow" : `village.place.${p.key}.name`, p.name);

/**
 * The place's own line: «You're welcome here. Discover your uniqueness.» A place with a
 * `lineReturning` says that one once a session exists: «Welcome back. …»
 */
export const placeTagline = (
  p: { key?: string; line: string; lineReturning?: string; lineReturningNamed?: string },
  t?: TFunction,
  signedIn = false,
  /** The one `displayName()`; null or absent for a guest and for a player with no name. */
  name: string | null = null,
): string => {
  if (p.key === "quest-board") return tr(t, "village.place.quest-board.name", p.line);
  if (signedIn && name && p.lineReturningNamed) {
    const key = p.key ? `village.place.${p.key}.lineReturningNamed` : undefined;
    return t && key
      ? String(t(key, { defaultValue: p.lineReturningNamed, name }))
      : p.lineReturningNamed.replace("{{name}}", name);
  }
  return signedIn && p.lineReturning
    ? tr(t, p.key ? `village.place.${p.key}.lineReturning` : undefined, p.lineReturning)
    : tr(t, p.key ? `village.place.${p.key}.line` : undefined, p.line);
};

/** The scene description for screen readers. */
export const placeAlt = (p: { key: string; alt: string }, t?: TFunction): string =>
  tr(t, `village.place.${p.key}.alt`, p.alt);
