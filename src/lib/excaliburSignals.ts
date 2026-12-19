/**
 * Excalibur signals, data layer (roadmap Step 4, 4.1 step 1).
 *
 * One row per player per signal in `excalibur_signals`
 * (supabase/migrations/20261219210000_excalibur_signals.sql): A Моё, B Узнали, C Нужно, D Обмен,
 * each with the evidence in the player's own words and the date it was marked. Row-level rules:
 * the player and Sasha (admin) read; only the player writes.
 *
 * Pure helpers (stone state, evidence check) are separate from the database calls so they test
 * without a database. `types.ts` is generated and does not know the table until the migration is
 * applied, hence the one documented `any` cast (same move as src/lib/circlesApi.ts).
 */
import { supabase } from "@/integrations/supabase/client";
import { SIGNAL_ORDER, type SignalKey } from "@/data/excaliburSignalsCopy";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;
const TABLE = "excalibur_signals";

export const EVIDENCE_MAX = 4000;

export interface SignalRecord {
  signal: SignalKey;
  evidence: string;
  logged_at: string;
  updated_at: string;
}

export type StoneState = "whole" | "cracked" | "open";

export interface StoneView {
  state: StoneState;
  /** Cracks opened by signals A, B, C: 0..3. D is not a crack, it is the opening. */
  cracks: number;
  /** Signals logged, 0..4. */
  logged: number;
  /** Which of the four marks are open. */
  open: Record<SignalKey, boolean>;
}

export function isSignalKey(value: unknown): value is SignalKey {
  return typeof value === "string" && (SIGNAL_ORDER as readonly string[]).includes(value);
}

/** Trim, and refuse empty or over-long evidence. Returns the text to store, or null. */
export function cleanEvidence(raw: string): string | null {
  const text = raw.trim();
  if (text.length === 0 || text.length > EVIDENCE_MAX) return null;
  return text;
}

/**
 * The stone from the player's rows. Each logged signal opens its own mark. A, B, C are cracks;
 * with D too the stone is open. The sword stays in the stone: it comes out in the rite (later issue),
 * on Sasha's «Да, готов», not on D alone.
 */
export function stoneView(rows: readonly Pick<SignalRecord, "signal">[]): StoneView {
  const open: Record<SignalKey, boolean> = { A: false, B: false, C: false, D: false };
  for (const row of rows) if (isSignalKey(row.signal)) open[row.signal] = true;
  const cracks = (open.A ? 1 : 0) + (open.B ? 1 : 0) + (open.C ? 1 : 0);
  const logged = cracks + (open.D ? 1 : 0);
  const state: StoneState = open.D ? "open" : cracks > 0 ? "cracked" : "whole";
  return { state, cracks, logged, open };
}

/** Rows keyed by signal, in A B C D order, for the screen. */
export function bySignal(rows: readonly SignalRecord[]): Record<SignalKey, SignalRecord | null> {
  const out: Record<SignalKey, SignalRecord | null> = { A: null, B: null, C: null, D: null };
  for (const row of rows) if (isSignalKey(row.signal)) out[row.signal] = row;
  return out;
}

export async function loadMySignals(userId: string): Promise<SignalRecord[]> {
  const { data, error } = await db
    .from(TABLE)
    .select("signal, evidence, logged_at, updated_at")
    .eq("user_id", userId);
  if (error) throw error;
  return ((data ?? []) as SignalRecord[]).filter((r) => isSignalKey(r.signal));
}

/** Log or edit one signal. `logged_at` is set once by the database; an edit only changes the evidence. */
export async function saveSignal(userId: string, signal: SignalKey, evidence: string): Promise<SignalRecord> {
  const text = cleanEvidence(evidence);
  if (!text) throw new Error("evidence must be 1 to 4000 characters");
  const { data, error } = await db
    .from(TABLE)
    .upsert({ user_id: userId, signal, evidence: text }, { onConflict: "user_id,signal" })
    .select("signal, evidence, logged_at, updated_at")
    .single();
  if (error) throw error;
  return data as SignalRecord;
}

export async function removeSignal(userId: string, signal: SignalKey): Promise<void> {
  const { error } = await db.from(TABLE).delete().eq("user_id", userId).eq("signal", signal);
  if (error) throw error;
}
