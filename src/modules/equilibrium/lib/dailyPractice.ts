import { LIBRARY_ITEMS, type LibraryItem } from "@/modules/library/libraryContent";
import { getLunarState } from "@/lib/equilibrium-cycles";
import { cycleStartMs, semanticPositionFromLunarIndex } from "../phasePlan";

/** Ordered by engine index, not semantic cycle position. Spec §4. */
export const PHASE_PRACTICE_POOL: readonly (readonly string[])[] = [
  ["deep-release", "psychic-clearing-archangel-mikael", "vagus-nerve-reset-anxiety"],
  ["spirit-of-money-activation", "manifest-unexpected-money", "regulate-nervous-system-8min"],
  ["soul-activation-christopher", "black-panther-journey", "heart-coherence-breathing"],
  ["chakra-activation", "energy-2", "boost-life-force-energy"],
  ["unity-breath", "energizing-breath-of-fire", "feel-better-fast-energy-boost"],
  ["heart-meditation-drunvalo", "feel-better", "feel-high-naturally"],
  ["clarity-focus-20min", "heart-coherence-stress-relief", "bashar-reality-wisdom-1"],
  ["rewire-brain-15min", "violet-emerald-flame-intuition", "bashar-reality-wisdom-2"],
];

export interface DailyPracticeLog {
  date: string;
  practiceId: string;
  practiceTitle: string;
  lunarPhaseIndex: number;
  lunarPhasePosition: number;
  cycleStart: string;
  doneAt: string;
  note?: string | null;
}
export type DailyPracticeLogs = Record<string, DailyPracticeLog>;
export const dailyPracticeKey = (userId?: string | null) => `eq_daily_practice_v1:${userId || "guest"}`;

export function localPracticeDate(now: number): string {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function phaseDayIndex(now: number): number {
  const phase = getLunarState(now).segmentIndex;
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  // A phase that began after midnight is still on day zero today.
  if (getLunarState(midnight.getTime()).segmentIndex !== phase) return 0;
  let days = 0;
  while (days < 5 && getLunarState(midnight.getTime() - (days + 1) * 86_400_000).segmentIndex === phase) days++;
  return days;
}

export function resolvePractice(id: string, items: readonly LibraryItem[] = LIBRARY_ITEMS): LibraryItem {
  return items.find((item) => item.id === id)
    ?? items.find((item) => item.id === "rewire-brain-15min")
    ?? items[0];
}

export function pickDailyPractice(now: number) {
  const lunarPhaseIndex = getLunarState(now).segmentIndex;
  const dayIndex = phaseDayIndex(now);
  const pool = PHASE_PRACTICE_POOL[lunarPhaseIndex];
  return {
    item: resolvePractice(pool[dayIndex % pool.length]),
    lunarPhaseIndex,
    lunarPhasePosition: semanticPositionFromLunarIndex(lunarPhaseIndex),
    dayIndex,
  };
}

export function completeDailyPractice(logs: DailyPracticeLogs, now: number): DailyPracticeLogs {
  const date = localPracticeDate(now);
  if (logs[date]) return logs;
  const pick = pickDailyPractice(now);
  return { ...logs, [date]: {
    date, practiceId: pick.item.id, practiceTitle: pick.item.title,
    lunarPhaseIndex: pick.lunarPhaseIndex, lunarPhasePosition: pick.lunarPhasePosition,
    cycleStart: new Date(cycleStartMs(now)).toISOString(), doneAt: new Date(now).toISOString(),
  } };
}

export function updateDailyPracticeNote(logs: DailyPracticeLogs, date: string, note: string): DailyPracticeLogs {
  if (!logs[date]) return logs;
  return { ...logs, [date]: { ...logs[date], note: note.replace(/[\r\n]+/g, " ").slice(0, 280) } };
}

export function readDailyPracticeLogs(storage: Pick<Storage, "getItem">, key: string): DailyPracticeLogs {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(key) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(Object.entries(parsed).filter(([date, row]) => {
      const r = row as DailyPracticeLog | null;
      return r && r.date === date && /^\d{4}-\d{2}-\d{2}$/.test(date)
        && typeof r.practiceId === "string" && typeof r.practiceTitle === "string"
        && typeof r.doneAt === "string" && typeof r.cycleStart === "string"
        && Number.isInteger(r.lunarPhaseIndex) && r.lunarPhaseIndex >= 0 && r.lunarPhaseIndex < 8
        && r.lunarPhasePosition === semanticPositionFromLunarIndex(r.lunarPhaseIndex)
        && (r.note == null || typeof r.note === "string");
    })) as DailyPracticeLogs;
  } catch { return {}; }
}