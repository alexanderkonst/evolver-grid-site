import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { SignalRecord } from "@/lib/excaliburSignals";
import {
  cycleStartIso,
  draftFrom,
  emptyDraft,
  loadAllReadiness,
  loadCanvasPhrases,
  needsNotice,
  notifyReadiness,
  readinessView,
  saveReadiness,
  type DnaKey,
  type ReadinessDraft,
  type ReadinessRecord,
} from "@/lib/excaliburReadiness";

/**
 * The player's readiness for this moon (roadmap 4.1, the rite). Reads this moon's row, the canvas phrases
 * and holds the draft the rite writes into, so «Не сейчас» does not lose what was typed. Sending is one
 * upsert on player and moon: the second press in the same moon edits the same row.
 *
 * Status "error" means this moon's row could not be read (offline, or the migration is not applied yet):
 * the stone says so in plain words and offers a retry, and the button stays shut, so a failed read can
 * never be followed by a send that overwrites answers the player cannot see.
 */
export type ReadinessStatus = "loading" | "ready" | "error";

interface Options {
  /** The player's four signals (4.1), from the stone's own read. */
  signals: readonly SignalRecord[];
  /** False until the stone's read has finished: the rite must not open before the signals are known. */
  signalsReady: boolean;
  /** The player's language, passed to the notice so Sasha's answer can come back in it. */
  lang?: string;
}

export function useExcaliburReadiness({ signals, signalsReady, lang = "ru" }: Options) {
  const [status, setStatus] = useState<ReadinessStatus>("loading");
  const [rows, setRows] = useState<ReadinessRecord[]>([]);
  // Moons whose notice was already tried this session (a notice is retried once per moon, not in a loop).
  const noticed = useRef<Set<number>>(new Set());
  const [userId, setUserId] = useState<string | null>(null);
  const [canvas, setCanvas] = useState<Partial<Record<DnaKey, string>>>({});
  const [draft, setDraftState] = useState<ReadinessDraft>(emptyDraft);
  const touched = useRef(false);

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const { data } = await supabase.auth.getUser();
      const id = data.user?.id ?? null;
      setUserId(id);
      if (!id) {
        setRows([]);
        setStatus("ready");
        return;
      }
      const [all, phrases] = await Promise.all([loadAllReadiness(id), loadCanvasPhrases(id)]);
      setRows(all);
      setCanvas(phrases);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const cycle = cycleStartIso(Date.now());
  const view = useMemo(() => readinessView(rows, cycle), [rows, cycle]);
  const saved = view.current;
  // The draft starts from this moon's answers; after a «Пока нет» in an earlier moon, from the answers Sasha read.
  const basis = saved ?? view.verdict;

  // A notice that did not go out (offline when the player pressed «Отправить») goes out on the next open, once
  // per moon. Every loaded row is checked, not only this moon's: answers sent in an earlier moon still reach Sasha.
  useEffect(() => {
    if (status !== "ready") return;
    for (const row of rows) {
      const moon = Date.parse(row.cycle_start);
      if (noticed.current.has(moon) || !needsNotice(row)) continue;
      noticed.current.add(moon);
      void notifyReadiness(row.cycle_start, lang);
    }
  }, [status, rows, lang]);

  /** The screens start from what was sent this moon, else from the signals and the canvas. Never over the player's typing. */
  const begin = useCallback(() => {
    if (touched.current) return;
    setDraftState(draftFrom({ saved: basis, signals, canvas }));
  }, [basis, signals, canvas]);

  const setDraft = useCallback((next: ReadinessDraft) => {
    touched.current = true;
    setDraftState(next);
  }, []);

  const send = useCallback(async (): Promise<ReadinessRecord> => {
    if (!userId) throw new Error("not signed in");
    const moon = cycleStartIso(Date.now());
    const row = await saveReadiness(userId, moon, draft);
    setRows((prev) => [...prev.filter((r) => Date.parse(r.cycle_start) !== Date.parse(row.cycle_start)), row]);
    touched.current = false;
    setDraftState(draftFrom({ saved: row, signals, canvas }));
    // Sasha's email: best effort, the answers are saved either way.
    noticed.current.add(Date.parse(row.cycle_start));
    void notifyReadiness(moon, lang);
    return row;
  }, [userId, draft, signals, canvas, lang]);

  return {
    status,
    ready: status === "ready" && signalsReady && !!userId,
    saved,
    view,
    draft,
    setDraft,
    begin,
    send,
    reload: load,
  };
}
