/**
 * Excalibur readiness, data layer (roadmap Step 4, 4.1 steps 2–3: the rite «Я готов вытащить меч»).
 *
 * One row per player per moon in `excalibur_readiness`
 * (supabase/migrations/20261222210000_excalibur_readiness.sql): five Business DNA phrases (Уникальность,
 * Миф, Племя, Сдвиг, Переход), the four signals as sent, and «Почему ты готов сейчас?». Pressing again in
 * the same moon edits the same row. The moon is the Equilibrium cycle (`cycleStartMs`, Intending to Intending).
 * Row-level rules: the player and Sasha (admin) read; only the player writes. Delivery to Sasha is a later issue.
 *
 * Pure helpers are separate from the database calls so they test without a database. `types.ts` is
 * generated and does not know the table until the migration is applied, hence the one documented `any`
 * cast (same move as src/lib/excaliburSignals.ts).
 */
import { supabase } from "@/integrations/supabase/client";
import { SIGNAL_ORDER, type SignalKey } from "@/data/excaliburSignalsCopy";
import { riteStepId } from "@/data/initiationRites";
import { cycleStartMs } from "@/modules/equilibrium/phasePlan";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;
const TABLE = "excalibur_readiness";
const COLUMNS = "cycle_start, uniqueness, myth, tribe, shift, crossing, signals, why_now, sent_at, updated_at, revision";

export const PHRASE_MAX = 2000;
export const WHY_MAX = 4000;
export const SIGNAL_MAX = 4000;

/** The five Business DNA artifacts the rite asks for, in the order of the screens. Shadow and tagline follow from them. */
export const DNA_ORDER = ["uniqueness", "myth", "tribe", "shift", "crossing"] as const;
export type DnaKey = (typeof DNA_ORDER)[number];

export type DnaPhrases = Record<DnaKey, string>;
export type SignalTexts = Record<SignalKey, string>;

/** What the player holds on the screens: five phrases, four signal lines, the reason. */
export interface ReadinessDraft {
  dna: DnaPhrases;
  signals: SignalTexts;
  whyNow: string;
}

export interface ReadinessRecord {
  cycle_start: string;
  uniqueness: string;
  myth: string;
  tribe: string;
  shift: string;
  crossing: string;
  signals: Partial<Record<SignalKey, string>>;
  why_now: string | null;
  sent_at: string;
  updated_at: string;
  revision: number;
}

export const emptyDna = (): DnaPhrases => ({ uniqueness: "", myth: "", tribe: "", shift: "", crossing: "" });
export const emptySignals = (): SignalTexts => ({ A: "", B: "", C: "", D: "" });

export const isDnaKey = (v: unknown): v is DnaKey => typeof v === "string" && (DNA_ORDER as readonly string[]).includes(v);

/** Trim; refuse empty or over-long. Returns the text to keep, or null. */
export function cleanPhrase(raw: string): string | null {
  const t = raw.trim();
  return t.length === 0 || t.length > PHRASE_MAX ? null : t;
}

/** Optional text: trimmed, empty allowed (returns ""), over-long is cut to the limit rather than lost. */
export function cleanOptional(raw: string, max: number): string {
  return raw.trim().slice(0, max);
}

/** The five phrases are all required: the readiness is a coherent five. */
export const dnaComplete = (dna: DnaPhrases): boolean => DNA_ORDER.every((k) => cleanPhrase(dna[k]) !== null);

/** The start of the moon `nowMs` falls in, as an ISO string (the key of «one readiness per moon»). */
export const moonKey = (nowMs: number): string => new Date(cycleStartMs(nowMs)).toISOString();

/** True when the record was sent in the moon that `moon` names. Compared as instants, not strings. */
export const sameMoon = (record: Pick<ReadinessRecord, "cycle_start"> | null, moon: string): boolean =>
  !!record && Date.parse(record.cycle_start) === Date.parse(moon);

/**
 * The first draft the player sees. A readiness already sent (this moon: the same answers to edit; an earlier
 * moon: where they stood) wins; otherwise the 4.2 rite answers that say the same thing (myth ← «во что ты веришь
 * вразрез», tribe ← «кому твой дар нужнее всего»); otherwise empty. Signals come from the 4.1 record, which is
 * the live one: an edit made on the stone since the last send is what the player sees.
 */
export function buildDraft(input: {
  latest: ReadinessRecord | null;
  riteAnswers: Partial<Record<"myth" | "tribe", string>>;
  signals: readonly { signal: SignalKey; evidence: string }[];
}): ReadinessDraft {
  const { latest, riteAnswers, signals } = input;
  const dna = emptyDna();
  for (const k of DNA_ORDER) dna[k] = latest?.[k] ?? (k === "myth" || k === "tribe" ? riteAnswers[k] : undefined) ?? "";
  const sig = emptySignals();
  for (const row of signals) if (SIGNAL_ORDER.includes(row.signal)) sig[row.signal] = row.evidence;
  return { dna, signals: sig, whyNow: latest?.why_now ?? "" };
}

/** The write: five phrases (required), signals that have words, the reason. Null while any phrase is missing. */
export function buildSubmission(draft: ReadinessDraft) {
  if (!dnaComplete(draft.dna)) return null;
  const signals: Partial<Record<SignalKey, string>> = {};
  for (const k of SIGNAL_ORDER) {
    const t = cleanOptional(draft.signals[k], SIGNAL_MAX);
    if (t) signals[k] = t;
  }
  const why = cleanOptional(draft.whyNow, WHY_MAX);
  return {
    uniqueness: cleanPhrase(draft.dna.uniqueness)!,
    myth: cleanPhrase(draft.dna.myth)!,
    tribe: cleanPhrase(draft.dna.tribe)!,
    shift: cleanPhrase(draft.dna.shift)!,
    crossing: cleanPhrase(draft.dna.crossing)!,
    signals,
    why_now: why || null,
  };
}

/** The player's latest readiness (any moon), or null. */
export async function loadLatestReadiness(userId: string): Promise<ReadinessRecord | null> {
  const { data, error } = await db
    .from(TABLE)
    .select(COLUMNS)
    .eq("user_id", userId)
    .order("cycle_start", { ascending: false })
    .limit(1);
  if (error) throw error;
  const row = (data ?? [])[0] as ReadinessRecord | undefined;
  return row ?? null;
}

/**
 * The player's own 4.2 rite answers for myth and mission (`module_choices`, own rows only), used as a
 * first draft for «Миф» and «Племя». Missing rows are fine: those fields start empty.
 */
export async function loadRiteAnswers(userId: string): Promise<Partial<Record<"myth" | "tribe", string>>> {
  const { data, error } = await db
    .from("module_choices")
    .select("step_id, choice_text")
    .eq("user_id", userId)
    .in("step_id", [riteStepId("myth", "door"), riteStepId("mission", "door")]);
  if (error) throw error;
  const rows = (data ?? []) as { step_id: string; choice_text: string }[];
  const out: Partial<Record<"myth" | "tribe", string>> = {};
  const myth = rows.find((r) => r.step_id === riteStepId("myth", "door"));
  const tribe = rows.find((r) => r.step_id === riteStepId("mission", "door"));
  if (myth) out.myth = myth.choice_text;
  if (tribe) out.tribe = tribe.choice_text;
  return out;
}

/** Send, or edit this moon's answers. One row per (player, moon): the conflict key makes the second press an edit. */
export async function sendReadiness(userId: string, moon: string, draft: ReadinessDraft): Promise<ReadinessRecord> {
  const body = buildSubmission(draft);
  if (!body) throw new Error("all five phrases are required");
  const { data, error } = await db
    .from(TABLE)
    .upsert({ user_id: userId, cycle_start: moon, ...body }, { onConflict: "user_id,cycle_start" })
    .select(COLUMNS)
    .single();
  if (error) throw error;
  return data as ReadinessRecord;
}
