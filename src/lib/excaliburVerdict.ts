/**
 * Sasha's side of the readiness rite (roadmap Step 4, 4.1 items 4 and 5b, issue #869): the list of
 * readiness he has received and his answer, «Да, готов» or «Пока нет» + one optional line.
 *
 * Reads go straight to `excalibur_readiness` (row-level rules: the admin role reads every row, nobody
 * else reads another player's). The answer goes through the edge function `send-excalibur-verdict`, which
 * checks the admin role on the server, writes the verdict on the player's row and emails the player.
 * The player's words are never edited here: there is no update policy for Sasha.
 */
import { supabase } from "@/integrations/supabase/client";
import type { SignalKey } from "@/data/excaliburSignalsCopy";
import type { Verdict } from "@/lib/excaliburReadiness";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

export const VERDICT_LINE_MAX = 1000;

export interface ReadinessListItem {
  id: string;
  user_id: string;
  business_dna_runs?: import("@/data/businessDnaCopy").DnaResult | null;
  player_name: string;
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
  edit_count: number;
  created_at: string;
  updated_at: string;
  verdict: Verdict | null;
  door?: import("@/data/businessDnaCopy").Door | null;
  verdict_line: string;
  verdict_signal: SignalKey | null;
  verdict_at: string | null;
  verdict_emailed_at: string | null;
}

const COLUMNS =
  "id, user_id, player_name, cycle_start, uniqueness, myth, tribe, shift, crossing, signal_a, signal_b, signal_c, signal_d, why_now, edit_count, created_at, updated_at, verdict, door, verdict_line, verdict_signal, verdict_at, verdict_emailed_at, business_dna_runs(status, artifacts, scores, linkedin, page, sources)";

/** Unanswered first (the newest edit on top), then the answered ones, newest first. */
export function sortReadiness(rows: readonly ReadinessListItem[]): ReadinessListItem[] {
  return [...rows].sort((a, b) => {
    const open = Number(!!a.verdict) - Number(!!b.verdict);
    return open !== 0 ? open : Date.parse(b.updated_at) - Date.parse(a.updated_at);
  });
}

export async function loadReadinessList(): Promise<ReadinessListItem[]> {
  // Unanswered first in the query itself, so the limit can never cut a pending submission off behind answered ones.
  const { data, error } = await db
    .from("excalibur_readiness")
    .select(COLUMNS)
    .order("verdict", { ascending: false, nullsFirst: true })
    .order("updated_at", { ascending: false })
    .limit(300);
  if (error) throw error;
  return sortReadiness((data ?? []) as ReadinessListItem[]);
}

export interface VerdictResult {
  verdict: Verdict;
  /** False when the verdict stands but the email did not go: Sasha can send it again. */
  emailed: boolean;
}

/** Sasha's answer. `line` is his one optional line; `signal` the signal he points to on «Пока нет». */
export async function sendVerdict(input: {
  id: string;
  verdict: Verdict;
  line: string;
  signal: SignalKey | null;
  door?: import("@/data/businessDnaCopy").Door;
  resend?: boolean;
}): Promise<VerdictResult> {
  const line = input.line.trim();
  if (line.length > VERDICT_LINE_MAX) throw new Error("the line is too long");
  const { data, error } = await db.functions.invoke("send-excalibur-verdict", {
    body: {
      ...(input.verdict === "not_yet" && input.door ? {door:input.door} : {}),
      readiness_id: input.id,
      verdict: input.verdict,
      line,
      signal: input.verdict === "not_yet" ? input.signal : null,
      resend: input.resend ?? false,
    },
  });
  if (error) throw error;
  return data as VerdictResult;
}
