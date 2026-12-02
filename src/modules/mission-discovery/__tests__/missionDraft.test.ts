import { describe, expect, it } from "vitest";
import {
  clearMissionDraft,
  isMeaningfulDraft,
  readMissionDraft,
  writeMissionDraft,
} from "../missionDraft";

const memory = () => {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
  };
};

describe("missionDraft (#639)", () => {
  it("round-trips the paste screen and the confirm screen per player", () => {
    const s = memory();
    writeMissionDraft("a", { state: "prompt", aiResponse: "pasted", sentence: "" }, s);
    writeMissionDraft("b", { state: "confirm", aiResponse: "", sentence: "my sentence" }, s);
    expect(readMissionDraft("a", s)).toEqual({ state: "prompt", aiResponse: "pasted", sentence: "" });
    expect(readMissionDraft("b", s)).toEqual({ state: "confirm", aiResponse: "", sentence: "my sentence" });
  });

  it("is gone after clear", () => {
    const s = memory();
    writeMissionDraft("a", { state: "confirm", aiResponse: "", sentence: "x" }, s);
    clearMissionDraft("a", s);
    expect(readMissionDraft("a", s)).toBeNull();
  });

  it("ignores garbage and unknown screens", () => {
    const s = memory();
    s.setItem("fytt:mission-draft:a", "{not json");
    expect(readMissionDraft("a", s)).toBeNull();
    s.setItem("fytt:mission-draft:a", JSON.stringify({ state: "saved", aiResponse: "x" }));
    expect(readMissionDraft("a", s)).toBeNull();
  });

  it("does not throw when storage is missing or throws", () => {
    expect(readMissionDraft("a", null)).toBeNull();
    expect(() => writeMissionDraft("a", { state: "prompt", aiResponse: "x", sentence: "" }, null)).not.toThrow();
    const broken = {
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("full"); },
      removeItem: () => { throw new Error("blocked"); },
    };
    expect(readMissionDraft("a", broken)).toBeNull();
    expect(() => writeMissionDraft("a", { state: "prompt", aiResponse: "x", sentence: "" }, broken)).not.toThrow();
    expect(() => clearMissionDraft("a", broken)).not.toThrow();
  });

  it("an empty paste screen is not worth keeping; a confirm screen always is", () => {
    expect(isMeaningfulDraft({ state: "prompt", aiResponse: "  ", sentence: "" })).toBe(false);
    expect(isMeaningfulDraft({ state: "prompt", aiResponse: "x", sentence: "" })).toBe(true);
    expect(isMeaningfulDraft({ state: "confirm", aiResponse: "", sentence: "" })).toBe(true);
  });
});
