// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { FMF_DATES } from "@/data/fmfSession";
import {
  J8_GROUP_CALL,
  J8_NOT_YET_KEY,
  J8_TALK,
  clearNotYet,
  nextMoonStart,
  notYetHolds,
  readNotYetUntil,
  retryDay,
  saveNotYet,
} from "@/data/j8Readiness";

describe("J8 readiness (roadmap row 27)", () => {
  afterEach(() => window.localStorage.clear());

  it("the next moon is the first Planning day after now, from the FMF dates", () => {
    expect(nextMoonStart(new Date("2026-12-20T12:00:00Z")).toISOString()).toBe(new Date(FMF_DATES[1].lastQuarter).toISOString());
    expect(nextMoonStart(new Date("2026-12-30T20:00:00Z")).toISOString()).toBe(new Date(FMF_DATES[2].lastQuarter).toISOString());
  });

  it("after the list has run out the door still reopens, 30 days on", () => {
    const late = new Date("2030-01-01T00:00:00Z");
    expect(nextMoonStart(late).getTime() - late.getTime()).toBe(30 * 24 * 60 * 60 * 1000);
  });

  it("«not yet» holds until the next moon and then lets the player answer again", () => {
    const now = new Date("2026-12-20T12:00:00Z");
    const until = saveNotYet(now);
    expect(window.localStorage.getItem(J8_NOT_YET_KEY)).toBe(until);
    expect(notYetHolds(readNotYetUntil(), now)).toBe(true);
    expect(notYetHolds(readNotYetUntil(), new Date(Date.parse(until) + 1000))).toBe(false);
    clearNotYet();
    expect(notYetHolds(readNotYetUntil(), now)).toBe(false);
    expect(notYetHolds("garbage", now)).toBe(false);
  });

  it("names the retry day in the reader's language", () => {
    expect(retryDay("2027-01-29T10:55:00Z", "en")).toBe("January 29");
    expect(retryDay("2027-01-29T10:55:00Z", "es")).toMatch(/29 de enero/);
    expect(retryDay("2027-01-29T10:55:00Z", "ru")).toMatch(/29 января/);
  });

  it("the group call is off while no host other than Sasha exists, and the talk is named", () => {
    expect(J8_GROUP_CALL).toBeNull();
    expect(J8_TALK.youtubeId).toMatch(/^[\w-]{11}$/);
  });
});
