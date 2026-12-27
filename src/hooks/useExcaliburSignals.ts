import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { SignalKey } from "@/data/excaliburSignalsCopy";
import {
  loadMySignals,
  removeSignal,
  saveSignal,
  type SignalRecord,
} from "@/lib/excaliburSignals";

/**
 * The player's own four signals. Read and write go through row-level rules, so a player only ever
 * sees their own rows here. Status "error" means the table could not be read (offline, or the
 * migration is not applied yet): the screen says so in plain words and offers a retry.
 */
export type SignalsStatus = "loading" | "ready" | "error";

export function useExcaliburSignals() {
  const [rows, setRows] = useState<SignalRecord[]>([]);
  const [status, setStatus] = useState<SignalsStatus>("loading");
  const [userId, setUserId] = useState<string | null>(null);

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
      setRows(await loadMySignals(id));
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const save = useCallback(
    async (signal: SignalKey, evidence: string) => {
      if (!userId) throw new Error("not signed in");
      const saved = await saveSignal(userId, signal, evidence);
      setRows((prev) => [...prev.filter((r) => r.signal !== signal), saved]);
    },
    [userId],
  );

  const remove = useCallback(
    async (signal: SignalKey) => {
      if (!userId) throw new Error("not signed in");
      await removeSignal(userId, signal);
      setRows((prev) => prev.filter((r) => r.signal !== signal));
    },
    [userId],
  );

  // A guest reads as «ready» with no rows; `signedIn` says whether a signal can be marked at all.
  return { rows, status, signedIn: userId !== null, reload: load, save, remove };
}
