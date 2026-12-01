import { useEffect, useSyncExternalStore } from "react";

/**
 * Focus mode (#605 A3): while the Top Talent offering and reveal are on screen, everything that is
 * not the rite steps aside: shell nav, counters, the floating chat launcher, sales blocks.
 *
 * The shell and the screens read the flag through props; the global chat launcher (mounted once in
 * App.tsx, outside any screen) reads it through this tiny store. A screen turns it on with
 * `useFocusMode(true)`; the flag is released when the screen goes or the argument turns false.
 */

let active = false;
const listeners = new Set<() => void>();

const set = (next: boolean) => {
  if (active === next) return;
  active = next;
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** Turns focus mode on for as long as `on` is true and the calling component is mounted. */
export function useFocusMode(on: boolean): void {
  useEffect(() => {
    if (!on) return;
    set(true);
    return () => set(false);
  }, [on]);
}

/** True while some screen holds focus mode. */
export function useIsFocusMode(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => active,
    () => false,
  );
}
