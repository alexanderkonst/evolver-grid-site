/**
 * My AI return loop v0: the «Return» step of the Console (docs/specs/my-ai/your-ai-architecture.md §10;
 * theory home: docs/holomaps/ai_self_improvement_holomap.md).
 *
 * After a result, My AI checks it against its etalon (AI OS plus the owner's kept lessons), names ONE
 * mismatch, gives the fixed version and proposes ONE lesson. The owner taps Keep or Drop. Only Keep
 * writes: a kept lesson is stored for this owner in this browser and rides in the context of the next
 * Console runs. Same model path as the five buttons (the `your-ai-console` function, button 6); no new
 * table, function or service. Known limit, like the chain's: lessons do not follow the owner to another
 * device; a server table is a later step with its own yes.
 */
import { ConsoleError } from "./consoleClient";
import {
  RETURN_BUTTON,
  lessonsBlock,
  splitJson,
  type ButtonId,
  type CardRecord,
  type ConsoleLocale,
  type ConsoleRequest,
} from "./phoenixChain";
import type { Problem } from "./runStep";

export type ReturnCard = { mismatch: string; fix: string; lesson: string };

export type ReturnParsed = { ok: true; kind: "card"; card: ReturnCard } | { ok: true; kind: "aligned" } | { ok: false };

export const MAX_LESSONS = 12;
export const MAX_LESSON_CHARS = 200;

const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);

/** Model output to the Return card. Anything malformed is `{ ok: false }`; the UI never shows raw JSON. */
export const parseReturnOutput = (text: string): ReturnParsed => {
  const parts = splitJson(text ?? "");
  if (!parts) return { ok: false };
  let obj: unknown;
  try {
    obj = JSON.parse(parts.json);
  } catch {
    return { ok: false };
  }
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return { ok: false };
  const o = obj as Record<string, unknown>;
  const mismatch = str(o.mismatch), fix = str(o.fix), lesson = str(o.lesson);
  if (mismatch && fix && lesson) return { ok: true, kind: "card", card: { mismatch, fix, lesson: clipLesson(lesson) } };
  if (o.aligned === true) return { ok: true, kind: "aligned" };
  return { ok: false };
};

const clipLesson = (s: string): string => {
  const one = s.replace(/\s+/g, " ").trim();
  return one.length > MAX_LESSON_CHARS ? `${one.slice(0, MAX_LESSON_CHARS - 1).trimEnd()}…` : one;
};

// ---------------------------------------------------------------- request

/** The Return call for one finished card: the card rides as the previous card, the lessons as the etalon's second half. */
export const returnRequest = (id: ButtonId, record: CardRecord, lap: number, lessons: readonly string[], locale: ConsoleLocale): ConsoleRequest => ({
  button: RETURN_BUTTON,
  context: lessonsBlock(lessons) || "(none yet)",
  previousCards: [{ button: id, lap, card: record.data }],
  locale,
});

export type ReturnOutcome =
  | { kind: "signin" }
  | { kind: "card"; card: ReturnCard }
  | { kind: "aligned" }
  | { kind: "problem"; problem: Exclude<Problem, "signin"> };

export type ReturnInput = {
  ownerId: string | null;
  id: ButtonId;
  record: CardRecord;
  lap: number;
  lessons: readonly string[];
  locale: ConsoleLocale;
  call: (request: ConsoleRequest) => Promise<string>;
};

/** One Return press, as a pure decision. Signed out: no model call. Nothing is written here. */
export const runReturn = async ({ ownerId, id, record, lap, lessons, locale, call }: ReturnInput): Promise<ReturnOutcome> => {
  if (!ownerId) return { kind: "signin" };
  let text: string;
  try {
    text = await call(returnRequest(id, record, lap, lessons, locale));
  } catch (err) {
    const code = err instanceof ConsoleError ? err.code : "failed";
    if (code === "sign_in_required") return { kind: "signin" };
    return { kind: "problem", problem: code === "daily_cap_reached" ? "cap" : "failed" };
  }
  const parsed = parseReturnOutput(text);
  if (!parsed.ok) return { kind: "problem", problem: "malformed" };
  return parsed.kind === "aligned" ? { kind: "aligned" } : { kind: "card", card: parsed.card };
};

// ---------------------------------------------------------------- kept lessons

const LESSONS_KEY = "fytt:console-lessons:v1";
type StorageLike = Pick<Storage, "getItem" | "setItem">;

const defaultStorage = (): StorageLike | null => {
  try {
    return typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    return null;
  }
};

/** Per owner in this browser, so a shared browser never mixes two owners. A guest keeps nothing. */
const keyFor = (owner: string) => `${LESSONS_KEY}:${owner}`;

export const readLessons = (owner: string | null | undefined, storage: StorageLike | null = defaultStorage()): string[] => {
  if (!owner || !storage) return [];
  try {
    const p = JSON.parse(storage.getItem(keyFor(owner)) ?? "[]") as unknown;
    if (!Array.isArray(p)) return [];
    return p.filter((x): x is string => typeof x === "string" && !!x.trim()).map(clipLesson).slice(-MAX_LESSONS);
  } catch {
    return [];
  }
};

const writeLessons = (owner: string, lessons: string[], storage: StorageLike | null): void => {
  if (!storage) return;
  try {
    storage.setItem(keyFor(owner), JSON.stringify(lessons));
  } catch {
    /* storage full or blocked: the lesson still serves this page */
  }
};

/** Keep: the only write. Returns the new list (the same lesson is not stored twice; the oldest drops past the cap). */
export const keepLesson = (owner: string | null | undefined, lesson: string, storage: StorageLike | null = defaultStorage()): string[] => {
  if (!owner) return [];
  const clean = clipLesson(lesson);
  const current = readLessons(owner, storage);
  if (!clean || current.some((l) => l.toLowerCase() === clean.toLowerCase())) return current;
  const next = [...current, clean].slice(-MAX_LESSONS);
  writeLessons(owner, next, storage);
  return next;
};

/** The owner removes a kept lesson: their etalon stays theirs. */
export const removeLesson = (owner: string | null | undefined, lesson: string, storage: StorageLike | null = defaultStorage()): string[] => {
  if (!owner) return [];
  const next = readLessons(owner, storage).filter((l) => l !== lesson);
  writeLessons(owner, next, storage);
  return next;
};
