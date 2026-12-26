import { useCallback, useEffect, useState } from "react";

/**
 * The line the village hint shows when a guest taps «My AI» and the instrument is not carried yet.
 * Row 9, judge 2026-12-25 09:10 MST: it used to stick (a second tap and Escape did nothing).
 * It now closes on a second tap, on Escape, and when `clear` is called (the player moved elsewhere).
 */
export function useAirNote() {
  const [note, setNote] = useState<string | null>(null);

  const toggle = useCallback((text: string) => setNote((current) => (current === null ? text : null)), []);
  const clear = useCallback(() => setNote(null), []);

  useEffect(() => {
    if (note === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setNote(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [note]);

  return { note, toggle, clear };
}
