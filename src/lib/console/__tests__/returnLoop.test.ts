import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));

import { assemble } from "../../../../supabase/functions/your-ai-console/assemble";
import { handle, type Deps } from "../../../../supabase/functions/your-ai-console/handler";
import { ConsoleError } from "../consoleClient";
import { MAX_CONTEXT_CHARS, RETURN_BUTTON, emptyChain, requestFor } from "../phoenixChain";
import { MAX_LESSONS, keepLesson, parseReturnOutput, readLessons, removeLesson, returnRequest, runReturn } from "../returnLoop";
import { runStep } from "../runStep";
import { CARDS, chainWith, output, rec } from "./fixtures";

const memory = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), size: () => m.size };
};
const RETURN = { mismatch: "The goal has no date.", fix: "Launch the first paid cohort by March 3.", lesson: "Always put a date on the goal." };
const base = { ownerId: "u1", id: 1 as const, record: rec(1), lap: 1, lessons: [] as string[], locale: "en" as const };

describe("return loop · parse", () => {
  it("one mismatch, the fix and one lesson", () => {
    expect(parseReturnOutput(output(RETURN))).toEqual({ ok: true, kind: "card", card: RETURN });
  });
  it("aligned is its own answer, not a mismatch", () => {
    expect(parseReturnOutput(output({ aligned: true }))).toEqual({ ok: true, kind: "aligned" });
  });
  it("a missing field or raw prose is malformed", () => {
    expect(parseReturnOutput(output({ mismatch: "x", fix: "y" })).ok).toBe(false);
    expect(parseReturnOutput("just words").ok).toBe(false);
  });
  it("a long lesson is cut to one short line", () => {
    const out = parseReturnOutput(output({ ...RETURN, lesson: `a ${"b".repeat(400)}` }));
    expect(out.ok && out.kind === "card" && out.card.lesson.length).toBeLessThanOrEqual(200);
  });
});

describe("return loop · nothing is written without Keep", () => {
  it("a Return run and a Drop leave storage empty; Keep stores the lesson", async () => {
    const store = memory();
    const call = vi.fn().mockResolvedValue(output(RETURN));
    const out = await runReturn({ ...base, call });
    expect(out).toEqual({ kind: "card", card: RETURN });
    expect(store.size()).toBe(0);
    expect(readLessons("u1", store)).toEqual([]);
    expect(keepLesson("u1", RETURN.lesson, store)).toEqual([RETURN.lesson]);
    expect(readLessons("u1", store)).toEqual([RETURN.lesson]);
  });
  it("lessons are per owner, never doubled, capped, and removable", () => {
    const store = memory();
    keepLesson("u1", "Be brief.", store);
    keepLesson("u1", "be brief.", store);
    expect(readLessons("u1", store)).toEqual(["Be brief."]);
    expect(readLessons("u2", store)).toEqual([]);
    for (let i = 0; i < MAX_LESSONS + 3; i++) keepLesson("u1", `Lesson ${i}`, store);
    expect(readLessons("u1", store)).toHaveLength(MAX_LESSONS);
    expect(removeLesson("u1", "Lesson 14", store)).not.toContain("Lesson 14");
  });
  it("a guest keeps nothing and makes no model call", async () => {
    const store = memory();
    const call = vi.fn();
    expect(keepLesson(null, "x", store)).toEqual([]);
    expect(store.size()).toBe(0);
    expect(await runReturn({ ...base, ownerId: null, call })).toEqual({ kind: "signin" });
    expect(call).not.toHaveBeenCalled();
  });
  it("corrupt storage reads as no lessons", () => {
    expect(readLessons("u1", { getItem: () => "{nope", setItem: () => undefined })).toEqual([]);
  });
});

describe("return loop · request and problems", () => {
  it("the Return request carries the result as the previous card and the kept lessons as context", () => {
    const req = returnRequest(3, rec(3), 2, ["Be brief."], "en");
    expect(req.button).toBe(RETURN_BUTTON);
    expect(req.previousCards).toEqual([{ button: 3, lap: 2, card: CARDS[3] }]);
    expect(req.context).toContain("- Be brief.");
  });
  it("model errors come back as calm problems", async () => {
    const run = (err: unknown) => runReturn({ ...base, call: vi.fn().mockRejectedValue(err) });
    expect(await run(new ConsoleError("daily_cap_reached"))).toEqual({ kind: "problem", problem: "cap" });
    expect(await run(new ConsoleError("failed"))).toEqual({ kind: "problem", problem: "failed" });
    expect(await runReturn({ ...base, call: vi.fn().mockResolvedValue("not json") })).toEqual({ kind: "problem", problem: "malformed" });
  });
});

describe("return loop · kept lessons feed the next runs", () => {
  it("every chain button request carries the lessons; without lessons the request is unchanged", () => {
    const plain = requestFor(chainWith(1), 2, "CTX", "en");
    expect(plain.context).toBe("CTX");
    const withL = requestFor(chainWith(1), 2, "CTX", "en", ["Be brief."]);
    expect(withL.context).toContain("CTX");
    expect(withL.context).toContain("OWNER'S KEPT LESSONS");
    expect(withL.context).toContain("- Be brief.");
  });
  it("a full context is trimmed to leave room: the request stays under the server cap", () => {
    const req = requestFor(emptyChain(), 1, "x".repeat(MAX_CONTEXT_CHARS), "en", ["Be brief."]);
    expect(req.context.length).toBeLessThanOrEqual(MAX_CONTEXT_CHARS);
    expect(req.context).toContain("- Be brief.");
  });
  it("runStep passes the lessons into the model request", async () => {
    const call = vi.fn().mockResolvedValue(output(CARDS[1]));
    await runStep({ chain: emptyChain(), id: 1, ownerId: "u1", playerCard: null, messages: [], goal: "Launch.", locale: "en", lessons: ["Be brief."], call });
    expect(call.mock.calls[0][0].context).toContain("- Be brief.");
  });
});

describe("return loop · server (same function, button 6)", () => {
  it("assembles AI OS as the system message, the Return prompt, the lessons and the checked card", () => {
    const req = returnRequest(1, rec(1), 1, ["Be brief."], "en");
    const { system, user } = assemble({ button: req.button, context: req.context, previousCards: req.previousCards, locale: "en" });
    expect(system.length).toBeGreaterThan(10_000);
    expect(user).toContain('You are the "Return" step');
    expect(user).toContain("=== OWNER'S KEPT LESSONS ===");
    expect(user).toContain("- Be brief.");
    expect(user).toContain(CARDS[1] && (CARDS[1] as { goal: string }).goal);
    expect(user.endsWith("Answer in English.")).toBe(true);
  });
  it("the handler accepts button 6 and still refuses 7", async () => {
    const deps: Deps = {
      corsHeaders: {},
      getUserId: async () => "u1",
      takeTurn: async () => 1,
      complete: async () => ({ status: 200, text: output(RETURN) }),
    };
    const post = (button: number) =>
      handle(new Request("http://x", { method: "POST", headers: { Authorization: "Bearer t" }, body: JSON.stringify({ button, context: "", previousCards: [], locale: "en" }) }), deps);
    expect((await post(6)).status).toBe(200);
    expect((await post(7)).status).toBe(400);
  });
});
