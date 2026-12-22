import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import {
  buildDraft,
  buildSubmission,
  cleanOptional,
  cleanPhrase,
  dnaComplete,
  emptyDna,
  moonKey,
  sameMoon,
  type ReadinessRecord,
} from "@/lib/excaliburReadiness";

const dna = { uniqueness: "u", myth: "m", tribe: "t", shift: "s", crossing: "c" };
const record = (over: Partial<ReadinessRecord> = {}): ReadinessRecord => ({
  cycle_start: "2026-12-01T00:00:00Z",
  ...dna,
  signals: {},
  why_now: null,
  sent_at: "2026-12-02T00:00:00Z",
  updated_at: "2026-12-02T00:00:00Z",
  revision: 1,
  ...over,
});

describe("excaliburReadiness", () => {
  it("cleans phrases: trimmed, empty and over-long refused", () => {
    expect(cleanPhrase("  голос  ")).toBe("голос");
    expect(cleanPhrase("   ")).toBeNull();
    expect(cleanPhrase("x".repeat(2001))).toBeNull();
    expect(cleanOptional("  ", 10)).toBe("");
    expect(cleanOptional("abcdef", 3)).toBe("abc");
  });

  it("requires all five phrases and sends none without them", () => {
    expect(dnaComplete(dna)).toBe(true);
    expect(dnaComplete({ ...dna, crossing: " " })).toBe(false);
    const base = { dna: emptyDna(), signals: { A: "", B: "", C: "", D: "" }, whyNow: "" };
    expect(buildSubmission(base)).toBeNull();
    expect(buildSubmission({ ...base, dna: { ...dna, shift: "" } })).toBeNull();
  });

  it("submits the signals that have words and the reason, word for word", () => {
    const body = buildSubmission({ dna, signals: { A: " мой ответ ", B: "", C: "", D: "обмен" }, whyNow: "" });
    expect(body).toMatchObject({ uniqueness: "u", signals: { A: "мой ответ", D: "обмен" }, why_now: null });
    expect(body?.signals).not.toHaveProperty("B");
  });

  it("prefills: the sent answers first, then the 4.2 rite answers, signals from the stone", () => {
    const fromRites = buildDraft({ latest: null, riteAnswers: { myth: "вера", tribe: "клиент" }, signals: [{ signal: "A", evidence: "e" }] });
    expect(fromRites.dna).toMatchObject({ uniqueness: "", myth: "вера", tribe: "клиент" });
    expect(fromRites.signals).toEqual({ A: "e", B: "", C: "", D: "" });
    const fromSent = buildDraft({ latest: record({ myth: "моё", why_now: "пора" }), riteAnswers: { myth: "вера" }, signals: [] });
    expect(fromSent.dna.myth).toBe("моё");
    expect(fromSent.whyNow).toBe("пора");
  });

  it("knows a moon by its start, compared as instants", () => {
    const now = Date.parse("2026-12-22T20:00:00Z");
    const moon = moonKey(now);
    expect(sameMoon(record({ cycle_start: moon.replace("Z", "+00:00") }), moon)).toBe(true);
    expect(sameMoon(record({ cycle_start: "2026-11-01T00:00:00Z" }), moon)).toBe(false);
    expect(sameMoon(null, moon)).toBe(false);
    // two instants in the same moon give the same key
    expect(moonKey(now + 60_000)).toBe(moon);
  });
});
