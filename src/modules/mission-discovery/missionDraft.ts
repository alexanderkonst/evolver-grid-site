/**
 * Mission Discovery — the in-progress discovery, kept across a reload (#639 item 5).
 *
 * Before: the paste, the sentence and the screen lived only in React state. A reload after
 * «Yes, start fresh» (or mid-paste) dropped the player back to the saved «My Mission» card, or
 * to the Intro, and the pasted text was gone.
 *
 * The draft is per player (keyed by user id), lives in localStorage, and is cleared on a save.
 * Only the two working screens are kept: the paste screen and the confirm screen. A storage
 * that is missing or full is not an error: the flow simply works as it did before.
 */

export type MissionDraftState = "prompt" | "confirm";

export type MissionDraft = {
  state: MissionDraftState;
  aiResponse: string;
  sentence: string;
};

const PREFIX = "fytt:mission-draft:";

/** A paste is a few thousand characters; this only keeps a runaway value out of storage. */
const MAX_FIELD = 60_000;

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const defaultStorage = (): StorageLike | null => {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
};

const keyFor = (userId: string) => `${PREFIX}${userId}`;

/** True for a draft that holds something worth coming back to. */
export const isMeaningfulDraft = (d: MissionDraft): boolean =>
  d.state === "confirm" || d.aiResponse.trim().length > 0 || d.sentence.trim().length > 0;

export const readMissionDraft = (userId: string, storage: StorageLike | null = defaultStorage()): MissionDraft | null => {
  if (!storage || !userId) return null;
  try {
    const raw = storage.getItem(keyFor(userId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<MissionDraft> | null;
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.state !== "prompt" && parsed.state !== "confirm") return null;
    return {
      state: parsed.state,
      aiResponse: typeof parsed.aiResponse === "string" ? parsed.aiResponse : "",
      sentence: typeof parsed.sentence === "string" ? parsed.sentence : "",
    };
  } catch {
    return null;
  }
};

export const writeMissionDraft = (userId: string, draft: MissionDraft, storage: StorageLike | null = defaultStorage()): void => {
  if (!storage || !userId) return;
  try {
    storage.setItem(
      keyFor(userId),
      JSON.stringify({
        state: draft.state,
        aiResponse: draft.aiResponse.slice(0, MAX_FIELD),
        sentence: draft.sentence.slice(0, MAX_FIELD),
      }),
    );
  } catch {
    // Storage full or blocked: the draft is a convenience, never a requirement.
  }
};

export const clearMissionDraft = (userId: string, storage: StorageLike | null = defaultStorage()): void => {
  if (!storage || !userId) return;
  try {
    storage.removeItem(keyFor(userId));
  } catch {
    // Same as above.
  }
};
