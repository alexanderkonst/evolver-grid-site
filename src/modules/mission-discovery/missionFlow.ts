/**
 * Mission Discovery as an initiation (#640, concept v0): the pure parts of the flow.
 *
 * What lives here, so it can be tested without rendering the page:
 *   - the stages of the rite and which of them keep the shell in focus mode (MD4);
 *   - the player's three answers and the pasted AI answer, kept in the browser so a reload in
 *     the middle loses nothing (MD5; Build DoD item 2). Nothing is sent anywhere;
 *   - reading the saved top talent + shadow (step 1) out of a saved reveal (MD6);
 *   - the rating rule (MD11/MD12): 1–5 is the miss path, 6–10 offers the AI's words.
 *
 * No paid AI is called by any of it.
 */

import { MISS_MAX } from "@/modules/zone-of-genius/revealTiming";
import { flipToFirstPersonReflexive } from "@/lib/zogProfileVoice";

/** The rite, in order. `prepare`/`sentence`/`words` are the reveal (MD9–MD13). */
export type MissionStage =
  | "intro"
  | "q1"
  | "q2"
  | "q3"
  | "prompt"
  | "prepare"
  | "sentence"
  | "words"
  | "saved";

export const QUESTION_STAGES = ["q1", "q2", "q3"] as const;

/** Longest single answer the field takes. */
export const ANSWER_FIELD_MAX = 600;

export type MissionDraft = {
  /** The three answers; "" = not answered (never pre-filled). */
  answers: [string, string, string];
  /** The text pasted back from the player's AI. */
  pasted: string;
  /** Where the player was. A reload inside the reveal resumes at `prompt` with the paste kept. */
  stage: "intro" | "q1" | "q2" | "q3" | "prompt";
};

export const EMPTY_DRAFT: MissionDraft = { answers: ["", "", ""], pasted: "", stage: "intro" };

export const draftKey = (userId: string): string => `fytt:mission-flow:v1:${userId}`;

const RESUMABLE: ReadonlySet<string> = new Set(["intro", "q1", "q2", "q3", "prompt"]);

/** Parses a stored draft; anything unreadable is the empty draft. Never throws. */
export const parseDraft = (raw: string | null): MissionDraft => {
  if (!raw) return EMPTY_DRAFT;
  try {
    const v = JSON.parse(raw);
    const a = Array.isArray(v?.answers) ? v.answers : [];
    const str = (x: unknown) => (typeof x === "string" ? x.slice(0, ANSWER_FIELD_MAX) : "");
    return {
      answers: [str(a[0]), str(a[1]), str(a[2])],
      pasted: typeof v?.pasted === "string" ? v.pasted.slice(0, 60_000) : "",
      stage: RESUMABLE.has(v?.stage) ? v.stage : "intro",
    };
  } catch {
    return EMPTY_DRAFT;
  }
};

/** A draft with nothing in it is not worth keeping. */
export const isEmptyDraft = (d: MissionDraft): boolean =>
  d.answers.every((x) => !x.trim()) && !d.pasted.trim();

export const loadDraft = (userId: string): MissionDraft => {
  try {
    return parseDraft(window.localStorage.getItem(draftKey(userId)));
  } catch {
    return EMPTY_DRAFT;
  }
};

export const saveDraft = (userId: string, d: MissionDraft): void => {
  try {
    if (isEmptyDraft(d)) window.localStorage.removeItem(draftKey(userId));
    else window.localStorage.setItem(draftKey(userId), JSON.stringify(d));
  } catch {
    // Private mode or a full disk: the flow still works, it just cannot survive a reload.
  }
};

export const clearDraft = (userId: string): void => {
  try {
    window.localStorage.removeItem(draftKey(userId));
  } catch {
    // nothing to clear
  }
};

/** The stage a reload resumes at. The reveal is never resumed mid-way: the paste is kept instead. */
export const resumeStage = (d: MissionDraft): MissionStage => d.stage;

/** True for the stages where the shell steps aside (MD4): from the Intro to the Outro. */
export const isFocusStage = (stage: MissionStage, justSaved: boolean): boolean =>
  stage !== "saved" || justSaved;

/** MD11/MD12: a rating of 1–5 opens the miss path; 6–10 offers the AI's words. */
export const isMiss = (rating: number): boolean => rating <= MISS_MAX;

/** Step 1 of the game, as the prompt needs it. Both are optional. */
export type StepOne = { topTalent: string | null; shadow: string | null };

type SavedReveal = {
  bullseyeSentence?: unknown;
  vibrationalKey?: { name?: unknown } | null;
  topTalentProfile?: { top_shadow_one_sentence?: unknown } | null;
} | null | undefined;

const text = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

/**
 * The player's saved top talent sentence and shadow from `zog_snapshots.appleseed_data`.
 * The talent is the one-sentence line the reveal showed (the name when a legacy reveal has no
 * sentence); the shadow is flipped to first person, because the prompt speaks as the player.
 */
export const stepOneFromReveal = (reveal: SavedReveal): StepOne => {
  if (!reveal || typeof reveal !== "object") return { topTalent: null, shadow: null };
  const sentence = text(reveal.bullseyeSentence);
  const name = text(reveal.vibrationalKey?.name).replace(/[✦✧◆◇❖✱★☆]/g, "").trim();
  const shadowRaw = text(reveal.topTalentProfile?.top_shadow_one_sentence);
  return {
    topTalent: sentence || name || null,
    shadow: shadowRaw ? flipToFirstPersonReflexive(shadowRaw) : null,
  };
};

/** Which answers were skipped, by number (1–3): what a later signal would report. */
export const skippedAnswers = (answers: readonly string[]): number[] =>
  answers.flatMap((a, i) => (a.trim() ? [] : [i + 1]));
