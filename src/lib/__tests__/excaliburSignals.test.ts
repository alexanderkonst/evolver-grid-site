import { describe, expect, it, vi, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const { calls, state, chain } = vi.hoisted(() => {
  const calls: Record<string, unknown[]> = {};
  const state: { result: { data: unknown; error: unknown } } = { result: { data: null, error: null } };
  const chain: Record<string, unknown> = {};
  for (const name of ["from", "select", "eq", "upsert", "delete", "single"]) {
    chain[name] = (...args: unknown[]) => {
      (calls[name] ||= []).push(args);
      return name === "single" ? Promise.resolve(state.result) : chain;
    };
  }
  // select/eq/delete chains end by being awaited
  chain.then = (resolve: (v: unknown) => void) => resolve(state.result);
  return { calls, state, chain };
});
vi.mock("@/integrations/supabase/client", () => ({ supabase: chain }));

import {
  EVIDENCE_MAX,
  bySignal,
  cleanEvidence,
  isSignalKey,
  loadMySignals,
  removeSignal,
  saveSignal,
  stoneView,
  type SignalRecord,
} from "@/lib/excaliburSignals";
import { SIGNAL_ORDER, copyFor } from "@/data/excaliburSignalsCopy";

const rec = (signal: string): SignalRecord =>
  ({ signal, evidence: "x", logged_at: "2026-12-19T00:00:00Z", updated_at: "2026-12-19T00:00:00Z" }) as SignalRecord;

beforeEach(() => {
  for (const k of Object.keys(calls)) delete calls[k];
  state.result = { data: null, error: null };
});

describe("stoneView", () => {
  it("is whole with nothing logged", () => {
    expect(stoneView([])).toMatchObject({ state: "whole", cracks: 0, logged: 0 });
  });
  it("opens one crack per logged signal A, B, C", () => {
    expect(stoneView([rec("A")])).toMatchObject({ state: "cracked", cracks: 1 });
    expect(stoneView([rec("A"), rec("C")])).toMatchObject({ state: "cracked", cracks: 2, logged: 2 });
    expect(stoneView([rec("B"), rec("A"), rec("C")])).toMatchObject({ state: "cracked", cracks: 3, logged: 3 });
  });
  it("opens the stone with D, after three cracks (A-D: three cracks, then open)", () => {
    expect(stoneView(SIGNAL_ORDER.map(rec))).toMatchObject({ state: "open", cracks: 3, logged: 4 });
  });
  it("does not count a signal twice, and ignores unknown keys", () => {
    expect(stoneView([rec("A"), rec("A"), rec("Z")]).logged).toBe(1);
  });
  it("D alone is open: the player can pull the marks in any order", () => {
    expect(stoneView([rec("D")])).toMatchObject({ state: "open", cracks: 0, logged: 1 });
  });
});

describe("helpers", () => {
  it("cleanEvidence trims and refuses empty or too long", () => {
    expect(cleanEvidence("  моё  ")).toBe("моё");
    expect(cleanEvidence("   ")).toBeNull();
    expect(cleanEvidence("a".repeat(EVIDENCE_MAX))).not.toBeNull();
    expect(cleanEvidence("a".repeat(EVIDENCE_MAX + 1))).toBeNull();
  });
  it("isSignalKey accepts only A to D", () => {
    expect(["A", "B", "C", "D"].every(isSignalKey)).toBe(true);
    expect(isSignalKey("E")).toBe(false);
    expect(isSignalKey(null)).toBe(false);
  });
  it("bySignal keys rows by signal", () => {
    const out = bySignal([rec("B")]);
    expect(out.B?.signal).toBe("B");
    expect(out.A).toBeNull();
  });
});

describe("database calls", () => {
  it("loadMySignals reads only the given player's rows from excalibur_signals", async () => {
    state.result = { data: [rec("A"), rec("Q")], error: null };
    const rows = await loadMySignals("u1");
    expect(calls.from[0]).toEqual(["excalibur_signals"]);
    expect(calls.eq[0]).toEqual(["user_id", "u1"]);
    expect(rows.map((r) => r.signal)).toEqual(["A"]);
  });
  it("loadMySignals throws when the read fails", async () => {
    state.result = { data: null, error: new Error("nope") };
    await expect(loadMySignals("u1")).rejects.toThrow("nope");
  });
  it("saveSignal upserts one row per (user, signal) with trimmed evidence", async () => {
    state.result = { data: rec("B"), error: null };
    await saveSignal("u1", "B", "  Маша: «это ты»  ");
    expect(calls.upsert[0]).toEqual([
      { user_id: "u1", signal: "B", evidence: "Маша: «это ты»" },
      { onConflict: "user_id,signal" },
    ]);
  });
  it("saveSignal refuses empty evidence before touching the database", async () => {
    await expect(saveSignal("u1", "A", "   ")).rejects.toThrow();
    expect(calls.upsert).toBeUndefined();
  });
  it("removeSignal deletes that player's row for that signal", async () => {
    await removeSignal("u1", "C");
    expect(calls.delete).toHaveLength(1);
    expect(calls.eq).toEqual([["user_id", "u1"], ["signal", "C"]]);
  });
});

describe("copy", () => {
  it("has the four signals in both languages, Russian for ru", () => {
    for (const lang of ["ru", "ru-RU", "en", "es"]) {
      const c = copyFor(lang);
      for (const key of SIGNAL_ORDER) {
        expect(c.signals[key].name.length).toBeGreaterThan(0);
        expect(c.signals[key].question.length).toBeGreaterThan(0);
      }
    }
    expect(copyFor("ru").signals.A.name).toBe("Моё");
    expect(copyFor("ru").signals.B.name).toBe("Узнали");
    expect(copyFor("ru").signals.C.name).toBe("Нужно");
    expect(copyFor("ru").signals.D.name).toBe("Обмен");
    expect(copyFor(undefined).title).toBe("The stone");
  });
  it("speaks Spanish for es and es-*, with the signal names the Hall already uses (R12 layer 2, fix 5)", () => {
    for (const lang of ["es", "es-MX"]) {
      const c = copyFor(lang);
      expect(c.title).toBe("La piedra");
      expect(c.lead).toBe("Una espada en una piedra. Cada señal que marques abre una grieta en ella.");
      expect(c.signals.A.name).toBe("Mío");
      expect(c.signals.B.name).toBe("Reconocido");
      expect(c.signals.C.name).toBe("Pedido");
      expect(c.signals.D.name).toBe("Intercambio");
      expect([1, 2].map(c.stateSome)).toEqual(["Una grieta en la piedra.", "2 grietas en la piedra."]);
    }
    expect(copyFor("en").lead).toBe("A sword in a stone. Each sign you mark opens one crack in it.");
  });
  it("pluralizes cracks in Russian", () => {
    const c = copyFor("ru");
    expect([1, 2, 3].map(c.stateSome)).toEqual(["В камне одна трещина.", "В камне 2 трещины.", "В камне 3 трещины."]);
  });
});

describe("migration 20261219210000_excalibur_signals.sql", () => {
  const sql = readFileSync(join(process.cwd(), "supabase/migrations/20261219210000_excalibur_signals.sql"), "utf8");
  it("turns row-level security on", () => {
    expect(sql).toMatch(/alter table public\.excalibur_signals enable row level security/i);
  });
  it("lets only the player and an admin read; only the player writes", () => {
    expect(sql).toMatch(/for select[\s\S]*auth\.uid\(\) = user_id or public\.has_role\(auth\.uid\(\), 'admin'/i);
    for (const verb of ["insert", "update", "delete"]) {
      const policy = sql.match(new RegExp(`create policy \\w+ on public\\.excalibur_signals\\s+for ${verb}[\\s\\S]*?;`, "i"));
      expect(policy, verb).not.toBeNull();
      expect(policy![0]).not.toMatch(/has_role/);
      expect(policy![0]).toMatch(/auth\.uid\(\) = user_id/);
    }
  });
  it("allows no public read and exactly the four signals, one row per player per signal", () => {
    expect(sql).not.toMatch(/to anon|to public/i);
    expect(sql).toMatch(/signal in \('A', 'B', 'C', 'D'\)/);
    expect(sql).toMatch(/unique \(user_id, signal\)/);
  });
});
