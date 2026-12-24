import { expect, it } from "vitest";
import { chestDoor, chestKeyExpired } from "./chestKey";

const doors = { P: "preparation", G: "guided", F: "faster", O: "open" };
["PPPPPPP", "PPPPPPP", "GGGFFFF", "GGGFOOO", "GGGFOOO", "GGGFOOO", "GGGFOOO"].forEach((row, i) => {
  [...row].forEach((letter, j) => {
    it(`routes self ${i + 1} and AI ${j + 1}`, () => {
      expect(chestDoor(i + 1, j + 1)).toBe(doors[letter as keyof typeof doors]);
    });
  });
});

it("keeps the answer through exactly one moon", () => {
  const date = "2026-12-01T00:00:00Z";
  const edge = Date.parse("2026-12-30T12:00:00Z");
  expect(chestKeyExpired(date, edge)).toBe(false);
  expect(chestKeyExpired(date, edge + 1)).toBe(true);
});
