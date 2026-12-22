import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { SignalRecord } from "@/lib/excaliburSignals";
import {
  cycleStartIso,
  draftFrom,
  emptyDraft,
  loadCanvasPhrases,
  loadReadiness,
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
}

export function useExcaliburReadiness({ signals, signalsReady }: Options) {
  const [status, setStatus] = useState<ReadinessStatus>("loading");
  const [saved, setSaved] = useState<ReadinessRecord | null>(null);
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
        setSaved(null);
        setStatus("ready");
        return;
      }
      const [row, phrases] = await Promise.all([loadReadiness(id, cycleStartIso(Date.now())), loadCanvasPhrases(id)]);
      setSaved(row);
      setCanvas(phrases);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  /** The screens start from what was sent this moon, else from the signals and the canvas. Never over the player's typing. */
  const begin = useCallback(() => {
    if (touched.current) return;
    setDraftState(draftFrom({ saved, signals, canvas }));
  }, [saved, signals, canvas]);

  const setDraft = useCallback((next: ReadinessDraft) => {
    touched.current = true;
    setDraftState(next);
  }, []);

  const send = useCallback(async (): Promise<ReadinessRecord> => {
    if (!userId) throw new Error("not signed in");
    const row = await saveReadiness(userId, cycleStartIso(Date.now()), draft);
    setSaved(row);
    touched.current = false;
    setDraftState(draftFrom({ saved: row, signals, canvas }));
    return row;
  }, [userId, draft, signals, canvas]);

  return { status, ready: status === "ready" && signalsReady && !!userId, saved, draft, setDraft, begin, send, reload: load };
}
