import { describe, expect, it, vi, beforeEach } from "vitest";

const { calls, state, chain } = vi.hoisted(() => {
  const calls: Record<string, unknown[]> = {};
  const state: { result: { data: unknown; error: unknown } } = { result: { data: null, error: null } };
  const chain: Record<string, unknown> = {};
  for (const name of ["from", "select", "eq", "order", "upsert", "single", "maybeSingle"]) {
    chain[name] = (...args: unknown[]) => {
      (calls[name] ||= []).push(args);
      return name === "single" || name === "maybeSingle" ? Promise.resolve(state.result) : chain;
    };
  }
  chain.then = (resolve: (v: unknown) => void) => resolve(state.result);
  return { calls, state, chain };
});
vi.mock("@/integrations/supabase/client", () => ({ supabase: chain }));

import {
  DNA_KEYS,
  DNA_MAX,
  WHY_MAX,
  canvasPhrases,
  cleanOptional,
  cleanPhrase,
  cycleStartIso,
  dnaComplete,
  draftFrom,
  emptyDraft,
  loadReadiness,
  rowFrom,
  readinessView,
  saveReadiness,
  swordDrawn,
  type ReadinessRecord,
} from "@/lib/excaliburReadiness";
import { cycleStartMs } from "@/modules/equilibrium/phasePlan";

const sig = (signal: string, evidence: string) => ({
  signal,
  evidence,
  logged_at: "2026-12-20T00:00:00Z",
  updated_at: "2026-12-20T00:00:00Z",
});

const saved = (over: Partial<ReadinessRecord> = {}): ReadinessRecord => ({
  cycle_start: "2026-12-16T00:00:00.000Z",
  uniqueness: "u",
  myth: "m",
  tribe: "t",
  shift: "s",
  crossing: "c",
  signal_a: "sa",
  signal_b: "",
  signal_c: "",
  signal_d: "",
  why_now: "w",
  edit_count: 0,
  created_at: "2026-12-21T00:00:00Z",
  updated_at: "2026-12-21T00:00:00Z",
  ...over,
});

beforeEach(() => {
  for (const k of Object.keys(calls)) delete calls[k];
  state.result = { data: null, error: null };
});

describe("cleaning", () => {
  it("folds spaces and trims a phrase; empty or too long is null", () => {
    expect(cleanPhrase("  я  помогаю \n людям  ")).toBe("я помогаю людям");
    expect(cleanPhrase("   ")).toBeNull();
    expect(cleanPhrase("x".repeat(DNA_MAX + 1))).toBeNull();
    expect(cleanPhrase("x".repeat(DNA_MAX))).not.toBeNull();
  });
  it("an optional answer may be empty, never over the limit", () => {
    expect(cleanOptional("  ", 100)).toBe("");
    expect(cleanOptional(" Маша: «ты» ", 100)).toBe("Маша: «ты»");
    expect(cleanOptional("x".repeat(WHY_MAX + 1), WHY_MAX)).toBeNull();
  });
  it("keeps line breaks of an optional answer (a list of names)", () => {
    expect(cleanOptional("Маша\nАнтон", 100)).toBe("Маша\nАнтон");
  });
});

describe("prefill", () => {
  it("fills the signals from the 4.1 record and the five phrases from the canvas", () => {
    const d = draftFrom({
      saved: null,
      signals: [sig("A", "я помогаю…"), sig("C", "Антон спросил цену")] as never,
      canvas: { uniqueness: "моя уникальность", myth: "мой миф" },
    });
    expect(d.signals).toEqual({ A: "я помогаю…", B: "", C: "Антон спросил цену", D: "" });
    expect(d.dna.uniqueness).toBe("моя уникальность");
    expect(d.dna.myth).toBe("мой миф");
    expect(d.dna.tribe).toBe("");
    expect(d.why).toBe("");
  });
  it("what was sent this moon wins over the prefill, so a second press edits the same answers", () => {
    const d = draftFrom({
      saved: saved({ signal_a: "как отправил", signal_b: "" }),
      signals: [sig("A", "новее в записи"), sig("B", "Б из записи")] as never,
      canvas: { uniqueness: "из канвы" },
    });
    expect(d.dna.uniqueness).toBe("u");
    expect(d.signals.A).toBe("как отправил");
    expect(d.signals.B).toBe(""); // the player emptied it in the rite: it stays empty
    expect(d.why).toBe("w");
  });
  it("an empty start is empty", () => {
    const d = emptyDraft();
    expect(DNA_KEYS.every((k) => d.dna[k] === "")).toBe(true);
    expect(dnaComplete(d)).toBe(false);
  });
});

describe("canvas phrases", () => {
  const row = (artifact_key: string, content: unknown, created_at = "2026-12-01T00:00:00Z") => ({
    artifact_key,
    content: typeof content === "string" ? content : null,
    content_json: typeof content === "string" ? null : content,
    created_at,
  });
  it("takes the newest row per artifact; promise is the shift", () => {
    const out = canvasPhrases([
      row("uniqueness", "новая", "2026-12-10T00:00:00Z"),
      row("uniqueness", "старая", "2026-12-01T00:00:00Z"),
      row("promise", "из А в Б"),
      row("tribe", "мои люди"),
      row("pain", "боль"),
    ]);
    expect(out).toEqual({ uniqueness: "новая", shift: "из А в Б", tribe: "мои люди" });
  });
  it("leaves out a text that is not one phrase (a long page is not guessed at)", () => {
    const out = canvasPhrases([row("myth", "x".repeat(DNA_MAX + 1)), row("tribe", "одна\n\nдве строки")]);
    expect(out.myth).toBeUndefined();
    expect(out.tribe).toBe("одна две строки");
  });
  it("reads text out of content_json", () => {
    expect(canvasPhrases([row("uniqueness", { statement: "из json" })]).uniqueness).toBe("из json");
  });
});

describe("the row", () => {
  const full = () => {
    const d = emptyDraft();
    for (const k of DNA_KEYS) d.dna[k] = `фраза ${k}`;
    d.signals.A = "  A  ";
    d.why = "потому что";
    return d;
  };
  it("is built from five phrases, with the optional parts cleaned", () => {
    const row = rowFrom("u1", "2026-12-16T00:00:00.000Z", full());
    expect(row).toMatchObject({
      user_id: "u1",
      cycle_start: "2026-12-16T00:00:00.000Z",
      uniqueness: "фраза uniqueness",
      crossing: "фраза crossing",
      signal_a: "A",
      signal_b: "",
      why_now: "потому что",
    });
  });
  it("is refused when any of the five phrases is missing", () => {
    const d = full();
    d.dna.tribe = "  ";
    expect(dnaComplete(d)).toBe(false);
    expect(rowFrom("u1", "x", d)).toBeNull();
  });
});

describe("the moon", () => {
  it("is the start of the Equilibrium cycle, the same for every minute inside it", () => {
    const now = Date.UTC(2027, 0, 5, 12, 0);
    const start = cycleStartMs(now);
    expect(cycleStartIso(now)).toBe(new Date(start).toISOString());
    expect(cycleStartIso(start + 60_000)).toBe(cycleStartIso(now));
    expect(cycleStartIso(start - 60_000)).not.toBe(cycleStartIso(now));
  });
});

describe("database calls", () => {
  it("reads this moon's row for the player", async () => {
    state.result = { data: saved(), error: null };
    const got = await loadReadiness("u1", "2026-12-16T00:00:00.000Z");
    expect(got?.uniqueness).toBe("u");
    expect(calls.from).toEqual([["excalibur_readiness"]]);
    expect(calls.eq).toEqual([
      ["user_id", "u1"],
      ["cycle_start", "2026-12-16T00:00:00.000Z"],
    ]);
  });
  it("no row this moon is null", async () => {
    expect(await loadReadiness("u1", "x")).toBeNull();
  });
  it("sends with one upsert on player and moon: the second press edits the same row", async () => {
    state.result = { data: saved(), error: null };
    const d = emptyDraft();
    for (const k of DNA_KEYS) d.dna[k] = "фраза";
    await saveReadiness("u1", "2026-12-16T00:00:00.000Z", d);
    expect(calls.upsert).toHaveLength(1);
    expect((calls.upsert[0] as unknown[])[1]).toEqual({ onConflict: "user_id,cycle_start" });
  });
  it("does not send an incomplete five", async () => {
    await expect(saveReadiness("u1", "x", emptyDraft())).rejects.toThrow();
    expect(calls.upsert).toBeUndefined();
  });
  it("a database error is thrown, not swallowed", async () => {
    state.result = { data: null, error: new Error("down") };
    const d = emptyDraft();
    for (const k of DNA_KEYS) d.dna[k] = "фраза";
    await expect(saveReadiness("u1", "x", d)).rejects.toThrow("down");
  });
});

describe("the cult check: plain words, no confetti", () => {
  it("every line of the rite, in every language, is quiet: no exclamation marks, no emoji, no praise", async () => {
    const { readinessCopyFor } = await import("@/data/excaliburReadinessCopy");
    const strings = (v: unknown): string[] =>
      typeof v === "string" ? [v] : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];
    for (const lang of ["ru", "en", "es"] as const) {
      const copy = readinessCopyFor(lang);
      const all = [...strings(copy), copy.sentOn("22.12.2026")];
      expect(all.length).toBeGreaterThan(40);
      for (const line of all) {
        expect(line).not.toMatch(/[!¡]/);
        expect(line).not.toMatch(/\p{Extended_Pictographic}/u);
        expect(line).not.toMatch(/поздравля|молодец|congrat|great job|felicit|enhorabuena|🎉/i);
      }
    }
  });
  it("says the wait sentence in Sasha's words, verbatim, in Russian", async () => {
    const { readinessCopyFor } = await import("@/data/excaliburReadinessCopy");
    const ru = readinessCopyFor("ru");
    expect(`${ru.waitTitle} ${ru.waitBody}`).toBe("Ожидайте ответа. Мы пришлём уведомление вам на почту.");
  });
  it("has the same keys in the three languages", async () => {
    const { readinessCopyFor } = await import("@/data/excaliburReadinessCopy");
    const shape = (v: unknown): unknown =>
      v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;
    expect(shape(readinessCopyFor("en"))).toEqual(shape(readinessCopyFor("ru")));
    expect(shape(readinessCopyFor("es"))).toEqual(shape(readinessCopyFor("ru")));
  });
});

describe("swordDrawn: the one rule the stone and /path share (judge FAIL #4)", () => {
  it("is true only after Sasha's «Да, готов», in any moon", () => {
    expect(swordDrawn([])).toBe(false);
    expect(swordDrawn([saved()])).toBe(false);
    expect(swordDrawn([saved({ verdict: "not_yet" } as Partial<ReadinessRecord>)])).toBe(false);
    expect(swordDrawn([saved({ verdict: "not_yet" } as Partial<ReadinessRecord>), saved({ cycle_start: "2026-11-16T00:00:00.000Z", verdict: "yes" } as Partial<ReadinessRecord>)])).toBe(true);
  });

  it("agrees with the stone's own view", () => {
    const rows = [saved({ verdict: "yes" } as Partial<ReadinessRecord>)];
    expect(swordDrawn(rows)).toBe(readinessView(rows, "2026-12-16T00:00:00.000Z").passed);
  });
});
