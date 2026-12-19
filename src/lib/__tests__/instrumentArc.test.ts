import { describe, expect, it } from "vitest";
import { crystalPx } from "../airOctahedron";
import { ARC_DEG, airBox, arcRadiusFor, bodyAnchor, bodyBox, overlaps, type Box } from "../instrument/arc";

// 360 phone, 768 tablet, 1280 desktop (the three widths the issue names), with a typical height each.
const VIEWPORTS: [number, number][] = [[360, 740], [768, 1024], [1280, 800]];
/** Every way the four bodies can be locked or lit. */
const LOCKS = Array.from({ length: 16 }, (_, m) => ARC_DEG.map((_, i) => !!(m & (1 << i))));

const layout = (w: number, h: number, locked: boolean[]) => {
  const airPx = crystalPx(w, h);
  const r = arcRadiusFor(w);
  const boxes = locked.map((l, i) => bodyBox(bodyAnchor(i, l, r, airPx, h), l));
  return { boxes, air: airBox(airPx), stageTop: h * 0.46 };
};

describe("the arc, at 360, 768 and 1280 px", () => {
  for (const [w, h] of VIEWPORTS) {
    it(`${w} px: no body overlaps another body or the centre crystal, locked or lit, and all stay on screen`, () => {
      for (const locked of LOCKS) {
        const { boxes, air, stageTop } = layout(w, h, locked);
        boxes.forEach((a, i) => {
          expect(overlaps(a, air), `body ${i} over the crystal, locked=${locked}`).toBe(false);
          boxes.forEach((b: Box, j) => {
            if (j > i) expect(overlaps(a, b), `body ${i} over body ${j}, locked=${locked}`).toBe(false);
          });
          expect(a.left + w / 2).toBeGreaterThanOrEqual(0);
          expect(a.right + w / 2).toBeLessThanOrEqual(w);
          expect(a.top + stageTop).toBeGreaterThanOrEqual(0);
        });
      }
    });
  }

  it("a body that would hang into the crystal rises clear of it, a locked one further (its note); the outer two stay put", () => {
    const airPx = crystalPx(768, 1024);
    const r = arcRadiusFor(768);
    expect(bodyAnchor(1, true, r, airPx).y).toBeLessThan(bodyAnchor(1, false, r, airPx).y);
    expect(bodyAnchor(0, true, r, airPx)).toEqual(bodyAnchor(0, false, r, airPx));
    expect(bodyAnchor(3, true, r, airPx)).toEqual(bodyAnchor(3, false, r, airPx));
  });
});
