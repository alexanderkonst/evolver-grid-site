/**
 * Mission Discovery — the in-progress draft (issue #639, item 5).
 *
 * A reload used to throw away what the player had pasted or typed, and a reload after
 * «Yes, start fresh» dropped back to the saved «My Mission» screen, because the mount check
 * only knew the saved row. The draft is the missing memory: where the player is (`prompt` or
 * `confirm`), what they pasted, and the sentence they are editing. It is kept per signed-in
 * player in localStorage, restored on mount (it wins over the saved row, which stays on the
 * profile until a new mission is saved), and cleared when a save succeeds.
 *
 * Storage can be missing or full (private mode, quota): every call fails quietly.
 */

export type MissionDraftState = "prompt" | "confirm";

export type MissionDraft = {
  state: MissionDraftState;
  aiResponse: string;
  sentence: string;
};

const KEY_PREFIX = "mission-discovery-draft:";

const keyFor = (userId: string) => `${KEY_PREFIX}${userId}`;

const storage = (): Storage | null => {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
};

/** What counts as a draft: a state we can restore, and strings. Anything else is dropped. */
export const parseMissionDraft = (raw: string | null): MissionDraft | null => {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object") return null;
    const { state, aiResponse, sentence } = value as Record<string, unknown>;
    if (state !== "prompt" && state !== "confirm") return null;
    return {
      state,
      aiResponse: typeof aiResponse === "string" ? aiResponse : "",
      sentence: typeof sentence === "string" ? sentence : "",
    };
  } catch {
    return null;
  }
};

export const readMissionDraft = (userId: string): MissionDraft | null => {
  try {
    return parseMissionDraft(storage()?.getItem(keyFor(userId)) ?? null);
  } catch {
    return null;
  }
};

export const writeMissionDraft = (userId: string, draft: MissionDraft): void => {
  try {
    storage()?.setItem(keyFor(userId), JSON.stringify(draft));
  } catch {
    // quota or private mode: the draft is a convenience, never a blocker
  }
};

export const clearMissionDraft = (userId: string): void => {
  try {
    storage()?.removeItem(keyFor(userId));
  } catch {
    // nothing to clear
  }
};
