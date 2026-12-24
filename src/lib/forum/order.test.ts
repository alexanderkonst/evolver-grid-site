import { expect, it } from "vitest";
import { byBestReply, byBestThread, newestFirst } from "./order";

const older = { createdAt: "2026-12-01", score: 8, up: 9, down: 1 };
const newer = { createdAt: "2026-12-02", score: 1, up: 1, down: 0 };

it("New sorts timestamps descending and treats equal times as ties", () => {
  expect([older.createdAt, newer.createdAt].sort(newestFirst)).toEqual([newer.createdAt, older.createdAt]);
  expect(newestFirst(older.createdAt, older.createdAt)).toBe(0);
});

it("Best uses score for threads and Wilson confidence for replies", () => {
  expect([newer, older].sort(byBestThread)).toEqual([older, newer]);
  const popular = { ...newer, up: 109, down: 100, score: 9 };
  expect([popular, older].sort(byBestReply)).toEqual([older, popular]);
});

it("Best breaks equal rankings by recency and preserves exact ties", () => {
  for (const compare of [byBestThread, byBestReply]) {
    const recent = { ...older, createdAt: newer.createdAt };
    expect([older, recent].sort(compare)).toEqual([recent, older]);
    expect(compare(older, { ...older })).toBe(0);
  }
});
