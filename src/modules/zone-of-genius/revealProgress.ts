/**
 * #631 fix 12: where the player is in the reveal, so a reload mid-reveal resumes the sequence
 * (the sentence, the landing, the outro) and never falls into the old result screen with the
 * second 1–10 and the offers.
 *
 * Tab-scoped (sessionStorage): a reload keeps it, a new visit starts clean. It is cleared when the
 * player leaves the page by the app's own links, on a retake, and after six hours.
 */

export type BodyPlace = "chest" | "belly" | "throat" | "nowhere";
export type RevealStage = "sentence" | "landed" | "outro";

export type RevealProgress = {
  stage: RevealStage;
  /** The one 1–10, once given. */
  rating: number | null;
  body: BodyPlace | null;
  /** A guest who has passed the email gate. */
  unlocked: boolean;
  /** When this was written (ms). */
  at: number;
};

export const REVEAL_PROGRESS_KEY = "ttt_reveal_progress_v1";
export const REVEAL_PROGRESS_TTL_MS = 6 * 60 * 60 * 1000;

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const STAGES: RevealStage[] = ["sentence", "landed", "outro"];
const PLACES: BodyPlace[] = ["chest", "belly", "throat", "nowhere"];

export const writeRevealProgress = (store: Store, p: Omit<RevealProgress, "at">, now: number = Date.now()): void => {
  try {
    store.setItem(REVEAL_PROGRESS_KEY, JSON.stringify({ ...p, at: now }));
  } catch {
    /* storage full or blocked: the reveal still works, a reload just starts over */
  }
};

export const readRevealProgress = (store: Store, now: number = Date.now()): RevealProgress | null => {
  try {
    const raw = store.getItem(REVEAL_PROGRESS_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<RevealProgress> | null;
    if (!v || !STAGES.includes(v.stage as RevealStage) || typeof v.at !== "number") return null;
    if (now - v.at > REVEAL_PROGRESS_TTL_MS) return null;
    const rating = typeof v.rating === "number" && v.rating >= 1 && v.rating <= 10 ? v.rating : null;
    // The landing and the outro are after the rating; without one there is nothing to resume to.
    if (v.stage !== "sentence" && rating === null) return null;
    return {
      stage: v.stage as RevealStage,
      rating,
      body: PLACES.includes(v.body as BodyPlace) ? (v.body as BodyPlace) : null,
      unlocked: v.unlocked === true,
      at: v.at,
    };
  } catch {
    return null;
  }
};

export const clearRevealProgress = (store: Store): void => {
  try {
    store.removeItem(REVEAL_PROGRESS_KEY);
  } catch {
    /* nothing to clear */
  }
};

/** The tab's own storage, or null where there is none (server render, blocked storage). */
export const tabStore = (): Store | null => {
  try {
    return typeof window !== "undefined" ? window.sessionStorage : null;
  } catch {
    return null;
  }
};
