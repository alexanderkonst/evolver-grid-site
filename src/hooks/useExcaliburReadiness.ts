import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { SIGNAL_ORDER, type SignalKey } from "@/data/excaliburSignalsCopy";
import {
  buildDraft,
  loadLatestReadiness,
  loadRiteAnswers,
  moonKey,
  SIGNAL_MAX,
  sameMoon,
  sendReadiness,
  type ReadinessDraft,
  type ReadinessRecord,
} from "@/lib/excaliburReadiness";

/**
 * The player's readiness for this moon (roadmap 4.1 steps 2–3). One row per player per moon: the first press
 * sends, the next press in the same moon edits the same answers. Own rows only (row-level rules).
 *
 * `signals` are the 4.1 record the stone already holds; the rite prefills from them. On send, a signal the
 * player wrote or changed in the rite is saved to `excalibur_signals` through `saveSignal`, so the stone and
 * the rite never say two different things. A signal left empty in the rite is not taken back from the stone.
 */
export type ReadinessStatus = "loading" | "ready" | "error";

interface Options {
  signals: readonly { signal: SignalKey; evidence: string }[];
  /** False until the stone's own read has finished: the draft must not be built from half a record. */
  signalsReady: boolean;
  saveSignal: (signal: SignalKey, evidence: string) => Promise<void>;
}

export function useExcaliburReadiness({ signals, signalsReady, saveSignal }: Options) {
  const [status, setStatus] = useState<ReadinessStatus>("loading");
  const [userId, setUserId] = useState<string | null>(null);
  const [latest, setLatest] = useState<ReadinessRecord | null>(null);
  const [riteAnswers, setRiteAnswers] = useState<Awaited<ReturnType<typeof loadRiteAnswers>>>({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    setStatus("loading");
    (async () => {
      const { data } = await supabase.auth.getUser();
      const id = data.user?.id ?? null;
      if (!live) return;
      setUserId(id);
      if (!id) {
        setLatest(null);
        setStatus("ready");
        return;
      }
      const [last, answers] = await Promise.all([
        loadLatestReadiness(id),
        // The 4.2 rite answers are only a first draft: if they cannot be read, the fields start empty.
        loadRiteAnswers(id).catch(() => ({})),
      ]);
      if (!live) return;
      setLatest(last);
      setRiteAnswers(answers);
      setStatus("ready");
    })().catch(() => {
      if (live) setStatus("error");
    });
    return () => {
      live = false;
    };
  }, [attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  /** Sent in the moon that is on the sky now? */
  const sentThisMoon = sameMoon(latest, moonKey(Date.now()));

  const initialDraft = useCallback((): ReadinessDraft => buildDraft({ latest, riteAnswers, signals }), [latest, riteAnswers, signals]);

  const send = useCallback(
    async (draft: ReadinessDraft) => {
      if (!userId) throw new Error("not signed in");
      // The moon is read at the press: a rite left open across a new moon is a new readiness.
      const moon = moonKey(Date.now());
      const known = new Map(signals.map((s) => [s.signal, s.evidence]));
      for (const key of SIGNAL_ORDER) {
        const text = draft.signals[key].trim().slice(0, SIGNAL_MAX);
        if (text && text !== (known.get(key) ?? "").trim()) await saveSignal(key, text);
      }
      setLatest(await sendReadiness(userId, moon, draft));
    },
    [userId, signals, saveSignal],
  );

  return { status: status === "ready" && !signalsReady ? ("loading" as const) : status, latest, sentThisMoon, initialDraft, send, reload };
}
