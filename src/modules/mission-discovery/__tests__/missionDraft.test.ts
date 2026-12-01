// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import {
  clearMissionDraft,
  parseMissionDraft,
  readMissionDraft,
  writeMissionDraft,
} from "../missionDraft";

describe("missionDraft (#639 item 5)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("round-trips a draft per player", () => {
    writeMissionDraft("u1", { state: "confirm", aiResponse: "raw paste", sentence: "My sentence" });
    expect(readMissionDraft("u1")).toEqual({ state: "confirm", aiResponse: "raw paste", sentence: "My sentence" });
    expect(readMissionDraft("u2")).toBeNull();
  });

  it("restores the empty prompt state, so a reload after «start fresh» does not fall back to the saved mission", () => {
    writeMissionDraft("u1", { state: "prompt", aiResponse: "", sentence: "" });
    expect(readMissionDraft("u1")).toEqual({ state: "prompt", aiResponse: "", sentence: "" });
  });

  it("clears the draft after a save", () => {
    writeMissionDraft("u1", { state: "prompt", aiResponse: "x", sentence: "" });
    clearMissionDraft("u1");
    expect(readMissionDraft("u1")).toBeNull();
  });

  it("drops anything that is not a draft", () => {
    expect(parseMissionDraft(null)).toBeNull();
    expect(parseMissionDraft("")).toBeNull();
    expect(parseMissionDraft("not json")).toBeNull();
    expect(parseMissionDraft("42")).toBeNull();
    expect(parseMissionDraft(JSON.stringify({ state: "saved", aiResponse: "", sentence: "" }))).toBeNull();
  });

  it("tolerates missing strings", () => {
    expect(parseMissionDraft(JSON.stringify({ state: "prompt" }))).toEqual({ state: "prompt", aiResponse: "", sentence: "" });
  });

  it("keeps Russian text with curly quotes intact", () => {
    const aiResponse = '{\n  "mission_one_sentence": “Помогать людям стать собой”\n}';
    writeMissionDraft("u1", { state: "prompt", aiResponse, sentence: "" });
    expect(readMissionDraft("u1")?.aiResponse).toBe(aiResponse);
  });
});
