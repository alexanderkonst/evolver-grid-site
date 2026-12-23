import { describe, expect, it } from "vitest";
import { LIBRARY_ITEMS } from "@/modules/library/libraryContent";
import { getLunarState } from "@/lib/equilibrium-cycles";
import {
  PHASE_PRACTICE_POOL, completeDailyPractice, dailyPracticeKey, localPracticeDate,
  phaseDayIndex, pickDailyPractice, readDailyPracticeLogs, resolvePractice, updateDailyPracticeNote,
} from "../lib/dailyPractice";

describe("daily lunar practice (spec §4–5)", () => {
  it("uses the exact eight ordered pools, resolving only real library items", () => {
    expect(PHASE_PRACTICE_POOL.map((pool) => pool[0])).toEqual([
      "deep-release", "spirit-of-money-activation", "soul-activation-christopher", "chakra-activation",
      "unity-breath", "heart-meditation-drunvalo", "clarity-focus-20min", "rewire-brain-15min",
    ]);
    for (const pool of PHASE_PRACTICE_POOL) for (const id of pool) expect(LIBRARY_ITEMS.some((item) => item.id === id)).toBe(true);
  });

  it("starts every phase at pool[0], then rotates by local phase day across all eight phases", () => {
    const covered = new Set<number>();
    let lastPhase = -1;
    for (let day = 1; day <= 62; day++) {
      const now = new Date(2026, 10, day, 12).getTime();
      const phase = getLunarState(now).segmentIndex;
      const pick = pickDailyPractice(now);
      expect(pick.item.id).toBe(PHASE_PRACTICE_POOL[phase][phaseDayIndex(now) % 3]);
      expect(pick.lunarPhasePosition).toBe(((phase + 2) % 8) + 1);
      if (phase !== lastPhase && lastPhase !== -1) {
        expect(pick.dayIndex).toBe(0);
        expect(pick.item.id).toBe(PHASE_PRACTICE_POOL[phase][0]);
        covered.add(phase);
      }
      lastPhase = phase;
    }
    expect(covered.size).toBe(8);
  });

  it("uses day zero for a phase that begins during the current local day", () => {
    let transition: number | undefined;
    for (let day = 1; day <= 35; day++) {
      const start = new Date(2026, 11, day).getTime();
      const end = new Date(2026, 11, day, 23, 59).getTime();
      if (getLunarState(start).segmentIndex !== getLunarState(end).segmentIndex) { transition = end; break; }
    }
    expect(transition).toBeDefined();
    expect(phaseDayIndex(transition!)).toBe(0);
  });

  it("falls back to the actual 15-minute practice, or the first library item", () => {
    expect(resolvePractice("removed").id).toBe("rewire-brain-15min");
    expect(resolvePractice("removed", [LIBRARY_ITEMS[0]])).toBe(LIBRARY_ITEMS[0]);
  });

  it("stores the full dated trace and preserves its first completion timestamp", () => {
    const now = new Date(2026, 11, 23, 9).getTime();
    const logs = completeDailyPractice({}, now);
    const date = localPracticeDate(now);
    const row = logs[date];
    expect(row).toMatchObject({ date: "2026-12-23", practiceId: pickDailyPractice(now).item.id, practiceTitle: pickDailyPractice(now).item.title, doneAt: new Date(now).toISOString() });
    expect(Number.isFinite(Date.parse(row.cycleStart))).toBe(true);
    expect(completeDailyPractice(logs, now + 60_000)).toBe(logs);
    expect(Object.keys(logs)).toHaveLength(1);
  });

  it("allows an empty note, sanitizes one line to 280 characters and keeps doneAt", () => {
    const now = new Date(2026, 11, 23, 9).getTime();
    const logs = completeDailyPractice({}, now);
    const date = localPracticeDate(now);
    const updated = updateDailyPracticeNote(logs, date, "noticed\n" + "a".repeat(300));
    expect(updated[date].note).toHaveLength(280);
    expect(updated[date].note).not.toContain("\n");
    expect(updated[date].doneAt).toBe(logs[date].doneAt);
    expect(updateDailyPracticeNote(updated, date, "")[date].note).toBe("");
  });

  it("restores valid local records, ignores corrupt storage, and separates guest/accounts", () => {
    const logs = completeDailyPractice({}, new Date(2026, 11, 23, 9).getTime());
    expect(readDailyPracticeLogs({ getItem: () => JSON.stringify(logs) }, "key")).toEqual(logs);
    for (const value of ["invalid", "null", "[]", '{"2026-12-23":{}}']) expect(readDailyPracticeLogs({ getItem: () => value }, "key")).toEqual({});
    expect(dailyPracticeKey(null)).toBe("eq_daily_practice_v1:guest");
    expect(dailyPracticeKey("player")).toBe("eq_daily_practice_v1:player");
  });

  it("leaves next day and two-week return ready without erasing previous completion", () => {
    const now = new Date(2026, 11, 23, 9).getTime();
    const logs = completeDailyPractice({}, now);
    expect(logs[localPracticeDate(new Date(2026, 11, 24, 9).getTime())]).toBeUndefined();
    expect(logs[localPracticeDate(new Date(2027, 0, 6, 9).getTime())]).toBeUndefined();
    expect(Object.keys(logs)).toEqual(["2026-12-23"]);
  });
});