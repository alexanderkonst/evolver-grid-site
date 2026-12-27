import { getLunarState, getSolarState } from "@/lib/equilibrium-cycles";
import { moonDisplayTurn } from "@/lib/moonRing";

/**
 * What is LIT on the Biologic Clock = what has PASSED (docs/specs/equilibrium/clock/README.md §0, L-12, Sasha's decree 2026-12-19).
 * One grammar for all three cycles: the lit part is what has been lived since the cycle started, from 12 o'clock clockwise.
 * Each function returns where «now» is on its ring, in turns from 12 o'clock (0 = the cycle has just begun, 1 = it is about to end).
 */

/** Week: from Monday 00:00 in the player's own time zone (the device's local time) to Sunday 24:00. */
export const weekLivedTurn = (nowMs: number): number => {
  const d = new Date(nowMs);
  const mondayBased = (d.getDay() + 6) % 7; // Monday 0 … Sunday 6
  const secondsOfDay = d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
  return (mondayBased + secondsOfDay / 86_400) / 7;
};

/** Moon: from the start of Intending (Fading Half, the Last Quarter, the phase after Celebrating) at 12 o'clock; the engine's `moonDisplayTurn`. */
export const moonLivedTurn = (nowMs: number): number => moonDisplayTurn(getLunarState(nowMs).progress);

/** Year: from the last birthday (at 12 o'clock) to the next one, local time. `null` without a (valid) birthday: a guest has no year to light. */
export const yearLivedTurn = (nowMs: number, birthday: string | null | undefined): number | null => {
  if (!birthday) return null;
  const parts = birthday.split("-");
  if (parts.length !== 3) return null;
  const month = parseInt(parts[1], 10);
  const day = parseInt(parts[2], 10);
  if (!(month >= 1 && month <= 12) || !(day >= 1 && day <= 31)) return null;
  return getSolarState(nowMs, birthday).personalProgress;
};

/**
 * Year for a player with no birthday (a guest, or a signed-in player who has not added one): the calendar year, from 1 January 00:00 local to the next
 * one, so the ring still shows the part of the year lived (judge 2026-12-26: «give signed-out a sensible default»). A real birthday replaces it.
 */
export const calendarYearTurn = (nowMs: number): number => {
  const d = new Date(nowMs);
  const start = new Date(d.getFullYear(), 0, 1).getTime();
  const end = new Date(d.getFullYear() + 1, 0, 1).getTime();
  return Math.min(1, Math.max(0, (nowMs - start) / (end - start)));
};

/**
 * How much of each of `n` equal inlays is lit when `turn` of the cycle has been lived: a whole past inlay 1, the current one the fraction
 * already lived, a future one 0. Clamped to 0..1.
 */
export const inlayLit = (n: number, turn: number): number[] => {
  const t = Math.min(1, Math.max(0, turn));
  return Array.from({ length: n }, (_, i) => Math.min(1, Math.max(0, t * n - i)));
};
