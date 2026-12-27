// @vitest-environment jsdom
// Row 19 · judge FAIL #8 (2026-12-27 08:20 MST): the crown's tap box centred on the knob; the RU phrases clear of the day labels.
import { describe, expect, it } from "vitest";
import { crownHit, CROWN, CENTRE_LINES, centreLabelLimit } from "../BiologicClock";

const HEAD_MID = (CROWN.headX0 + CROWN.headX1) / 2;

describe("Crown tap box is centred on the drawn knob (L-6)", () => {
  it("a probe ±22 px from the knob's centre (±32 px up and down) lands in the box at every dial size, Village (200) to stage (768)", () => {
    for (let px = 120; px <= 900; px += 4) {
      const u = px / 200;
      const h = crownHit(u);
      const knobX = HEAD_MID * u;
      const left = h.x * u;
      const right = (h.x + h.w) * u;
      expect(knobX - left, `${px}px: left reach`).toBeGreaterThanOrEqual(22.5);
      expect(right - knobX, `${px}px: right reach`).toBeGreaterThanOrEqual(22.5);
      expect(Math.abs(knobX - left - (right - knobX)), `${px}px: centred`).toBeLessThanOrEqual(0.5);
      expect(h.h * u / 2, `${px}px: vertical reach`).toBeGreaterThanOrEqual(32 - 0.01);
      expect(h.y + h.h / 2).toBeCloseTo(100, 1);
    }
  });
});

describe("Centre lines clear the weekday labels on the small Village dial", () => {
  const font = 12; // viewBox units on a 200 px dial: 12 px
  const labelFont = 8;
  it("the lower lines (+10% and +15.5%) are limited to the gap between the Wednesday and Friday labels; the Thursday label at 6 o'clock stays clear of them", () => {
    for (const line of [CENTRE_LINES[2], CENTRE_LINES[3]]) {
      const lim = centreLabelLimit(line, font, labelFont);
      expect(lim, `line ${line}`).toBeGreaterThan(40);
      expect(lim, `line ${line}`).toBeLessThan(60); // ~ twice the labels' inner edge (x ≈ 29.6) less the gap
    }
  });
  it("a line far from every label is not limited", () => {
    expect(centreLabelLimit(0.05, font, labelFont)).toBe(Infinity); // y = +10: between the Tuesday/Monday and Wednesday labels
  });
});
