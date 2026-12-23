import { describe, expect, it, vi } from "vitest";

const calls = vi.hoisted(() => ({ order: [] as [string, unknown][], limit: 0 }));

vi.mock("@/integrations/supabase/client", () => {
  const b: Record<string, unknown> = {};
  b.select = () => b;
  b.order = (col: string, opts: unknown) => {
    calls.order.push([col, opts]);
    return b;
  };
  b.limit = (n: number) => {
    calls.limit = n;
    return Promise.resolve({ data: [], error: null });
  };
  return { supabase: { from: () => b } };
});

import { needsNotice, readinessView, type ReadinessRecord } from "@/lib/excaliburReadiness";
import { loadReadinessList, sortReadiness, type ReadinessListItem } from "@/lib/excaliburVerdict";

const MOON = "2026-12-20T00:00:00.000Z";
const row = (extra: Partial<ReadinessRecord> = {}): ReadinessRecord => ({
  cycle_start: MOON,
  uniqueness: "u", myth: "m", tribe: "t", shift: "s", crossing: "c",
  signal_a: "", signal_b: "", signal_c: "", signal_d: "", why_now: "",
  edit_count: 0, created_at: MOON, updated_at: MOON,
  notified_edit_count: null, verdict: null, verdict_line: "", verdict_signal: null, verdict_at: null,
  ...extra,
});

describe("needsNotice", () => {
  it("is due before the first email, and again after an edit; not when Sasha is up to date", () => {
    expect(needsNotice({ edit_count: 0, notified_edit_count: null })).toBe(true);
    expect(needsNotice({ edit_count: 0, notified_edit_count: undefined })).toBe(true);
    expect(needsNotice({ edit_count: 0, notified_edit_count: 0 })).toBe(false);
    expect(needsNotice({ edit_count: 2, notified_edit_count: 1 })).toBe(true);
    expect(needsNotice({ edit_count: 2, notified_edit_count: 2 })).toBe(false);
  });
});

describe("readinessView", () => {
  it("finds this moon's row even when the database writes the date in another format", () => {
    const v = readinessView([row({ cycle_start: "2026-12-20T00:00:00+00:00" })], MOON);
    expect(v.current).not.toBeNull();
    expect(v.passed).toBe(false);
    expect(v.verdict).toBeNull();
  });
  it("«Да» in any moon opens the door for good and wins over a «Пока нет»", () => {
    const rows = [
      row({ cycle_start: "2026-11-20T00:00:00.000Z", verdict: "not_yet" }),
      row({ cycle_start: "2026-10-20T00:00:00.000Z", verdict: "yes" }),
    ];
    const v = readinessView(rows, MOON);
    expect(v.passed).toBe(true);
    expect(v.verdict?.verdict).toBe("yes");
    expect(v.current).toBeNull();
  });
  it("«Пока нет» holds the stone for this moon only", () => {
    expect(readinessView([row({ verdict: "not_yet" })], MOON).waitsForMoon).toBe(true);
    expect(readinessView([row({ cycle_start: "2026-11-20T00:00:00.000Z", verdict: "not_yet" })], MOON).waitsForMoon).toBe(false);
  });
  it("shows the newest «Пока нет» when there are several", () => {
    const rows = [
      row({ cycle_start: "2026-10-20T00:00:00.000Z", verdict: "not_yet", verdict_line: "old" }),
      row({ cycle_start: "2026-11-20T00:00:00.000Z", verdict: "not_yet", verdict_line: "new" }),
    ];
    expect(readinessView(rows, MOON).verdict?.verdict_line).toBe("new");
  });
});

describe("sortReadiness", () => {
  const item = (id: string, updated: string, verdict: ReadinessListItem["verdict"]) =>
    ({ id, updated_at: updated, verdict }) as ReadinessListItem;
  it("puts the unanswered first, newest edit on top, then the answered", () => {
    const sorted = sortReadiness([
      item("answered-new", "2026-12-22T00:00:00Z", "yes"),
      item("open-old", "2026-12-20T00:00:00Z", null),
      item("open-new", "2026-12-21T00:00:00Z", null),
    ]);
    expect(sorted.map((r) => r.id)).toEqual(["open-new", "open-old", "answered-new"]);
  });
});

describe("loadReadinessList", () => {
  it("orders the unanswered first in the query itself, before the limit can cut anything off", async () => {
    await loadReadinessList();
    expect(calls.order[0]).toEqual(["verdict", { ascending: false, nullsFirst: true }]);
    expect(calls.order[1]).toEqual(["updated_at", { ascending: false }]);
    expect(calls.limit).toBe(300);
  });
});
