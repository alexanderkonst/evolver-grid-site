import { useEffect, useRef } from "react";
import { useExcaliburSignals, type SignalsStatus } from "@/hooks/useExcaliburSignals";
import { hallView, type HallView } from "@/lib/excaliburHall";

/** The one closed hall on the Village map (roadmap 4.5): its door state, read from the 4.1 record. */
export interface HallState {
  status: SignalsStatus;
  view: HallView;
  /** null until the session is known. */
  signedIn: boolean | null;
  reload: () => void;
}

/** The player's hall: the 4.1 record read once, and again whenever the session changes (sign in, sign out). */
export function useExcaliburHall(signedIn: boolean | null): HallState {
  const { rows, status, reload } = useExcaliburSignals();
  const seen = useRef<boolean | null>(null);
  useEffect(() => {
    if (signedIn === null) return;
    // The hook has already read once on mount; read again only when the session really changes.
    if (seen.current !== null && seen.current !== signedIn) void reload();
    seen.current = signedIn;
  }, [signedIn, reload]);
  // Until the read has finished the door counts as closed: it never flashes open.
  return { status, view: hallView(status === "ready" ? rows : []), signedIn, reload };
}
