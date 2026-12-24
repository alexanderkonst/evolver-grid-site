import { expect, it } from "vitest";
import { chestDoor, expired } from "./chestKey";

const doors = { P: "prep", G: "guided", F: "faster", O: "open" };
["PPPPPPP", "PPPPPPP", "GGGFFFF", "GGGFOOO", "GGGFOOO", "GGGFOOO", "GGGFOOO"].forEach((row, i) => {
  [...row].forEach((cell, j) => {
    it(`routes self ${i + 1}, AI ${j + 1}`, () => {
      expect(chestDoor(i + 1, j + 1)).toBe(doors[cell as keyof typeof doors]);
    });
  });
});

it("keeps answers through exactly one moon", () => {
  const start = "2026-01-01T00:00:00Z";
  const boundary = Date.parse("2026-01-30T12:00:00Z");
  expect(expired(start, boundary)).toBe(false);
  expect(expired(start, boundary + 1)).toBe(true);
});
