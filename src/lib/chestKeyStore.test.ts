// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { clearLocal, markSynced, newerThan, readLocal, writeLocal } from "./chestKeyStore";

const at = "2026-12-20T10:00:00.000Z";

describe("chest key local store", () => {
  beforeEach(() => window.localStorage.clear());

  it("round-trips answers and the synced flag", () => {
    expect(readLocal()).toBeNull();
    writeLocal({ self: 4, ai: 2, answered_at: at }, false);
    expect(readLocal()).toEqual({ self: 4, ai: 2, answered_at: at, synced: false });
  });

  it("marks synced only for the same answers, never for newer ones", () => {
    writeLocal({ self: 4, ai: 2, answered_at: at }, false);
    markSynced("2026-12-19T00:00:00.000Z");
    expect(readLocal()?.synced).toBe(false);
    markSynced(at);
    expect(readLocal()?.synced).toBe(true);
  });

  it("ignores corrupt or out-of-range storage", () => {
    window.localStorage.setItem("chest_key_answers", "{nope");
    expect(readLocal()).toBeNull();
    window.localStorage.setItem("chest_key_answers", JSON.stringify({ self: 9, ai: 2, answered_at: at, synced: true }));
    expect(readLocal()).toBeNull();
    window.localStorage.setItem("chest_key_answers", JSON.stringify({ self: 3, ai: 2, answered_at: "not a date", synced: true }));
    expect(readLocal()).toBeNull();
  });

  it("compares answers by date; a missing side loses", () => {
    expect(newerThan({ answered_at: "2026-12-21T00:00:00Z" }, { answered_at: at })).toBe(true);
    expect(newerThan({ answered_at: at }, { answered_at: "2026-12-21T00:00:00Z" })).toBe(false);
    expect(newerThan({ answered_at: at }, null)).toBe(true);
    expect(newerThan(null, { answered_at: at })).toBe(false);
  });

  it("forgets the answers on log out", () => {
    writeLocal({ self: 6, ai: 6, answered_at: at }, true);
    clearLocal();
    expect(readLocal()).toBeNull();
  });
});
