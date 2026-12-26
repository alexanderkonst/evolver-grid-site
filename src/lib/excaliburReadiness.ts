/**
 * The readiness rite, data layer (roadmap Step 4, 4.1 «Я готов вытащить меч», items 1–5).
 *
 * One row per player per moon in `excalibur_readiness`
 * (supabase/migrations/20261222210000_excalibur_readiness.sql): five phrases, one per Business DNA
 * artifact (Уникальность · Миф · Племя · Сдвиг · Переход), the four signals as evidence (optional,
 * prefilled from `excalibur_signals`), and «Почему ты готов сейчас?» (optional). Pressing again in the
 * same moon edits the same row. Row-level rules: the player and Sasha (admin) read; only the player writes.
 *
 * Pure helpers (cleaning, prefill, the row) are separate from the database calls so they test without a
 * database. `types.ts` is generated and does not know the table until the migration is applied, hence the
 * one documented `any` cast (same move as src/lib/excaliburSignals.ts).
 */
import { supabase } from "@/integrations/supabase/client";
import { SIGNAL_ORDER, type SignalKey } from "@/data/excaliburSignalsCopy";
import { EVIDENCE_MAX, bySignal, type SignalRecord } from "@/lib/excaliburSignals";
import { artifactText } from "@/modules/familiar/buildFamiliarPrompt";
import { cycleStartMs } from "@/modules/equilibrium/phasePlan";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;
const TABLE = "excalibur_readiness";

/** The five artifacts the test asks for, in the order of the screens. Тень and Слоган follow from these. */
export const DNA_KEYS = ["uniqueness", "myth", "tribe", "shift", "crossing"] as const;
export type DnaKey = (typeof DNA_KEYS)[number];

/** One phrase, not a page. */
export const DNA_MAX = 500;
export const WHY_MAX = 2000;
export { EVIDENCE_MAX };

/** Where the canvas keeps each artifact (`user_business_artifacts.artifact_key`). «Переход» has no key there yet. */
const CANVAS_KEY: Partial<Record<DnaKey, string>> = {
  uniqueness: "uniqueness",
  myth: "myth",
  tribe: "tribe",
  shift: "promise",
};

export interface ReadinessDraft {
  dna: Record<DnaKey, string>;
  signals: Record<SignalKey, string>;
  why: string;
}

/** The row as the table returns it. */
export interface ReadinessRecord {
  cycle_start: string;
  uniqueness: string;
  myth: string;
  tribe: string;
  shift: string;
  crossing: string;
  signal_a: string;
  signal_b: string;
  signal_c: string;
  signal_d: string;
  why_now: string;
  /** 0 when sent, +1 for each later edit in the same moon. */
  edit_count: number;
  created_at: string;
  updated_at: string;
  /** Delivery and Sasha's verdict (migration 20261222230000). Written by the edge functions, never by the player. */
  notified_edit_count?: number | null;
  verdict?: Verdict | null;
  door?: import("@/data/businessDnaCopy").Door | null;
  verdict_line?: string;
  verdict_signal?: SignalKey | null;
  verdict_at?: string | null;
}

export type Verdict = "yes" | "not_yet";

export type ReadinessRow = Omit<
  ReadinessRecord,
  "edit_count" | "created_at" | "updated_at" | "notified_edit_count" | "verdict" | "verdict_line" | "verdict_signal" | "verdict_at"
> & { user_id: string };

const COLUMNS =
  "cycle_start, uniqueness, myth, tribe, shift, crossing, signal_a, signal_b, signal_c, signal_d, why_now, edit_count, created_at, updated_at, notified_edit_count, verdict, door, verdict_line, verdict_signal, verdict_at";

/** One phrase as it is saved: spaces folded, trimmed. Null when empty or longer than the limit (never cut short). */
export function cleanPhrase(raw: string): string | null {
  const text = raw.replace(/\s+/g, " ").trim();
  if (!text || text.length > DNA_MAX) return null;
  return text;
}

/** An optional answer: trimmed, line breaks kept, "" when empty. Null when over the limit. */
export function cleanOptional(raw: string, max: number): string | null {
  const text = raw.trim();
  return text.length > max ? null : text;
}

export function emptyDraft(): ReadinessDraft {
  return {
    dna: { uniqueness: "", myth: "", tribe: "", shift: "", crossing: "" },
    signals: { A: "", B: "", C: "", D: "" },
    why: "",
  };
}

interface DraftInput {
  /** This moon's row, when the player already sent. */
  saved: ReadinessRecord | null;
  /** The player's four signals (4.1). */
  signals: readonly SignalRecord[];
  /** Phrases from the player's canvas, where it has them. */
  canvas: Partial<Record<DnaKey, string>>;
}

/**
 * What the screens start with. What was sent this moon wins whole (a second press edits the same
 * answers, and a signal the player emptied stays empty). Otherwise the signals come from the 4.1
 * record and the phrases from the canvas, all editable.
 */
export function draftFrom({ saved, signals, canvas }: DraftInput): ReadinessDraft {
  if (saved) {
    return {
      dna: {
        uniqueness: saved.uniqueness,
        myth: saved.myth,
        tribe: saved.tribe,
        shift: saved.shift,
        crossing: saved.crossing,
      },
      signals: { A: saved.signal_a, B: saved.signal_b, C: saved.signal_c, D: saved.signal_d },
      why: saved.why_now,
    };
  }
  const draft = emptyDraft();
  for (const key of DNA_KEYS) draft.dna[key] = canvas[key] ?? "";
  const logged = bySignal(signals);
  for (const key of SIGNAL_ORDER) draft.signals[key] = logged[key]?.evidence ?? "";
  return draft;
}

/** Whether all five phrases are written. */
export function dnaComplete(draft: ReadinessDraft): boolean {
  return DNA_KEYS.every((k) => cleanPhrase(draft.dna[k]) !== null);
}

/** The row to store, or null while any of the five phrases is missing or any answer is over its limit. */
export function rowFrom(userId: string, cycleStart: string, draft: ReadinessDraft): ReadinessRow | null {
  const dna = {} as Record<DnaKey, string>;
  for (const key of DNA_KEYS) {
    const text = cleanPhrase(draft.dna[key]);
    if (text === null) return null;
    dna[key] = text;
  }
  const signals = {} as Record<SignalKey, string>;
  for (const key of SIGNAL_ORDER) {
    const text = cleanOptional(draft.signals[key], EVIDENCE_MAX);
    if (text === null) return null;
    signals[key] = text;
  }
  const why = cleanOptional(draft.why, WHY_MAX);
  if (why === null) return null;
  return {
    user_id: userId,
    cycle_start: cycleStart,
    ...dna,
    signal_a: signals.A,
    signal_b: signals.B,
    signal_c: signals.C,
    signal_d: signals.D,
    why_now: why,
  };
}

interface CanvasRow {
  artifact_key: string;
  content?: string | null;
  content_json?: unknown;
  created_at: string;
}

/**
 * The player's canvas as phrases: the newest version of each artifact, when it is short enough to be
 * one phrase. A long page is left out rather than cut: the player writes their own line.
 */
export function canvasPhrases(rows: readonly CanvasRow[]): Partial<Record<DnaKey, string>> {
  const out: Partial<Record<DnaKey, string>> = {};
  for (const key of DNA_KEYS) {
    const artifact = CANVAS_KEY[key];
    if (!artifact) continue;
    const newest = rows
      .filter((r) => r.artifact_key === artifact)
      .sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
    if (!newest) continue;
    const phrase = cleanPhrase(artifactText(newest));
    if (phrase) out[key] = phrase;
  }
  return out;
}

/** The moon the player is in: the start of the Equilibrium cycle (the same lunar math as the moon call). */
export function cycleStartIso(now: number): string {
  return new Date(cycleStartMs(now)).toISOString();
}

export async function loadReadiness(userId: string, cycleStart: string): Promise<ReadinessRecord | null> {
  const { data, error } = await db
    .from(TABLE)
    .select(COLUMNS)
    .eq("user_id", userId)
    .eq("cycle_start", cycleStart)
    .maybeSingle();
  if (error) throw error;
  return (data as ReadinessRecord | null) ?? null;
}

/** Send or edit this moon's readiness. One row per player per moon: the second press updates the first. */
export async function saveReadiness(userId: string, cycleStart: string, draft: ReadinessDraft): Promise<ReadinessRecord> {
  const row = rowFrom(userId, cycleStart, draft);
  if (!row) throw new Error("five phrases are needed, each within its limit");
  const { data, error } = await db
    .from(TABLE)
    .upsert(row, { onConflict: "user_id,cycle_start" })
    .select(COLUMNS)
    .single();
  if (error) throw error;
  return data as ReadinessRecord;
}

/** Every readiness the player has sent, in any moon (own rows only): the stone reads the verdict from them. */
export async function loadAllReadiness(userId: string): Promise<ReadinessRecord[]> {
  const { data, error } = await db.from(TABLE).select(COLUMNS).eq("user_id", userId);
  if (error) throw error;
  return (data ?? []) as ReadinessRecord[];
}

/** What the player's rows say about the stone: this moon's row, the open door, and the last word of Sasha's. */
export interface ReadinessView {
  /** This moon's row, when the player already sent. */
  current: ReadinessRecord | null;
  /** True once Sasha answered «Да, готов» on any row: the sword is out and the Built | PMF container is open. */
  passed: boolean;
  /** The newest answered row: «Да» wins; otherwise the newest «Пока нет». */
  verdict: ReadinessRecord | null;
  /** «Пока нет» holds the stone for this moon only: the next moon the player may try once more. */
  waitsForMoon: boolean;
}

/**
 * The sword is out: Sasha answered «Да, готов» on any of the player's readiness rows. The one rule the stone
 * (`readinessView().passed`) and the Uniqueness line on /path (`LineKnown.swordDrawn`) both read (judge FAIL #4).
 */
export function swordDrawn(rows: readonly Pick<ReadinessRecord, "verdict">[]): boolean {
  return rows.some((r) => r.verdict === "yes");
}

export function readinessView(rows: readonly ReadinessRecord[], cycleStart: string): ReadinessView {
  const moon = Date.parse(cycleStart);
  const current = rows.find((r) => Date.parse(r.cycle_start) === moon) ?? null;
  const answered = rows
    .filter((r) => r.verdict)
    .sort((a, b) => Date.parse(b.cycle_start) - Date.parse(a.cycle_start));
  const yes = answered.find((r) => r.verdict === "yes") ?? null;
  return {
    current,
    passed: swordDrawn(rows),
    verdict: yes ?? answered[0] ?? null,
    waitsForMoon: !yes && current?.verdict === "not_yet",
  };
}

/** True when Sasha has not yet been told about this row's latest answers (the first send, or an edit since). */
export function needsNotice(row: Pick<ReadinessRecord, "edit_count" | "notified_edit_count">): boolean {
  return row.notified_edit_count == null || row.edit_count > row.notified_edit_count;
}

/**
 * Tell Sasha (edge function send-excalibur-readiness: one email, word for word; a second press in the
 * same moon is «обновил ответы» only). Best effort: the answers are already saved, and the stone asks
 * again on its next open if the notice did not go. Never throws.
 */
export async function notifyReadiness(cycleStart: string, lang: string): Promise<boolean> {
  try {
    const { error } = await db.functions.invoke("send-excalibur-readiness", { body: { cycle_start: cycleStart, lang } });
    return !error;
  } catch {
    return false;
  }
}

/** The player's canvas phrases, from their locked artifacts (own rows only). A failed read gives none. */
export async function loadCanvasPhrases(userId: string): Promise<Partial<Record<DnaKey, string>>> {
  const keys = Object.values(CANVAS_KEY) as string[];
  const { data, error } = await db
    .from("user_business_artifacts")
    .select("artifact_key, content, content_json, created_at")
    .eq("user_id", userId)
    .eq("is_locked", true)
    .order("created_at", { ascending: false });
  if (error || !data) return {};
  return canvasPhrases((data as CanvasRow[]).filter((r) => keys.includes(r.artifact_key)));
}
