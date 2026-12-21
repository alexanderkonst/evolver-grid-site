/**
 * J8 «Before FMF: video, questions, ready?» (roadmap row 27).
 * Architecture: docs/02-strategy/j8-open-fire-architecture-2026-12.md §5.
 *
 * Step 8 has no Sasha in the loop. Layers:
 *   A. one short recorded talk (this file names it),
 *   B. questions to My AI (always open, `/game/your-ai`),
 *   C. an optional group call, only if a host other than Sasha exists (`J8_GROUP_CALL`, off while null),
 *   D. the readiness rite: «Am I ready to commit to FMF?» Yes opens J9, Not yet keeps the door
 *      and the player tries again after the next Planning day (the start of the next moon cycle).
 * Done when A is watched and D is answered Yes. B and C are open and never required.
 */

import { FMF_DATES } from "@/data/fmfSession";

/**
 * Layer A: the recorded talk. *(guess)* A stand-in: the 6-minute methodology overview already on
 * the Private FMF Session page (src/pages/IgniteSession.tsx). Sasha picks the real talk from the
 * ten trainings (autopilot-pile.md); swapping it touches this constant only.
 */
export const J8_TALK = { youtubeId: "afWWcXUqnLI", length: "5:50" } as const;

/** Layer B: where the player asks anything about the method, FMF, price, fit. */
export const J8_ASK_PATH = "/game/your-ai";

/** Layer C: a free group call on the FMF Planning day. Off until a host other than Sasha exists. */
export type J8GroupCall = { host: string; minutes: number; joinUrl: string };
export const J8_GROUP_CALL: J8GroupCall | null = null;

/** The player's «not yet»: the time before which the question stays closed (this device). */
export const J8_NOT_YET_KEY = "j8.readiness.notYetUntil";
/** The player pressed «I watched it» (this device). */
export const J8_WATCHED_KEY = "j8.readiness.watched";

/** Days to the next moon when the FMF list has run out (one synodic month, rounded up). */
const MOON_DAYS = 30;

/**
 * The next moon: the first Last Quarter (Planning, the start of a new cycle) after `now`,
 * read from the FMF dates, one source. After the list: 30 days on.
 */
export const nextMoonStart = (now: Date = new Date()): Date => {
  const next = FMF_DATES.map((d) => new Date(d.lastQuarter)).find((d) => d.getTime() > now.getTime());
  return next ?? new Date(now.getTime() + MOON_DAYS * 24 * 60 * 60 * 1000);
};

/** True while a saved «not yet» still holds: the question reopens at `until`. */
export const notYetHolds = (until: string | null, now: Date = new Date()): boolean => {
  if (!until) return false;
  const t = Date.parse(until);
  return Number.isFinite(t) && t > now.getTime();
};

/** The day of a moment in Mexico City (the game's clock), in the reader's language: «January 29». */
export const retryDay = (until: string, locale = "en"): string =>
  new Intl.DateTimeFormat(locale, { timeZone: "America/Mexico_City", day: "numeric", month: "long" }).format(new Date(Date.parse(until)));

const read = (key: string): string | null => {
  try {
    return typeof window === "undefined" ? null : window.localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string | null): void => {
  try {
    if (typeof window === "undefined") return;
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    /* a blocked store only means the choice is not remembered on this device */
  }
};

export const readNotYetUntil = (): string | null => read(J8_NOT_YET_KEY);
export const saveNotYet = (now: Date = new Date()): string => {
  const until = nextMoonStart(now).toISOString();
  write(J8_NOT_YET_KEY, until);
  return until;
};
export const clearNotYet = (): void => write(J8_NOT_YET_KEY, null);
export const readWatched = (): boolean => read(J8_WATCHED_KEY) === "1";
export const saveWatched = (): void => write(J8_WATCHED_KEY, "1");
