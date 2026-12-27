# Village motion · R34 · measured in CI

Template: [qa-pass](../../templates/qa-pass.md) · #1022 · PR #1024

Source: QA pass run [52172799900](https://github.com/alexanderkonst/evolver-grid-site/actions/runs/52172799900) on `a1314e4`, project `village-motion` (`e2e/playwright.config.ts`), spec `tests/village-motion-measure.spec.ts`. Numbers are read from the `motion` attachments in `report.json` of artifacts `qa-pass-artifacts-2` and `-3` (shard 1 was cancelled by the 30-minute job limit and left no report).

Method (from the spec): Chromium guest, three screenshots of the scene at 0, 1.5 and 3 s, one layer moving at a time, all other known layers held still. A count is the number of distinct pixels whose channel range exceeds 2/255 across the three frames and that sit inside the moving layer's box. Haze is sampled from 23 s of its 50 s drift, other loops from 3 s. A dash means the light has no such layer. «Outside» counts changed pixels outside every layer's box; it must be 0.

## Phone 390×844 · motion on

| Light | Haze | Surf | Spray | Sway | Lights | Mist | Outside, /village | Glow, /village/waterfall | Outside, /village/waterfall |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| morning | 1,234 | 18,057 | 3,785 | 534 | — | 1,135 | 0 | 130,227 | 276,769 |
| day | — | 12,765 | 3,230 | 466 | — | 1,143 | 0 | 130,227 | 276,956 |
| golden | 4,888 | 17,488 | 3,748 | 452 | — | 1,035 | 0 | 129,997 | 274,630 |
| night | 1,508 | 16,852 | 3,684 | 370 | 581 | 1,160 | 0 | 130,227 | 276,769 |

Values are from the second attempt (CI retries once). The first attempt agreed on every `/village` cell. The waterfall columns differed between attempts (glow 129,624 to 130,227; outside 274,630 to 280,775).

## Phone 390×844 · reduced motion

| Light | /village (all layers) | /village/waterfall (glow) |
|---|---:|---:|
| morning | 0 | 0 |
| day | 0 | 0 (first attempt read 2,716, retry 0) |
| golden | 0 | 0 |
| night | 0 | 0 |

## Desktop 1280×800

| Light | Motion on | Reduced motion |
|---|---|---|
| morning | not measured: timed out (120 s, both attempts) | 0 / 0 |
| day | not measured: timed out | 0 / 0 |
| golden | not measured: timed out | 0 / 0 |
| night | not measured: timed out | 0 / 0 |

Reduced cells read «/village, /village/waterfall».

## What this does and does not show

- **Measured:** every phone light on `/village`. Each layer moves (haze, surf, spray, sway, lights at night, mist all above 0) and nothing outside the layers' boxes moves (Outside = 0 in all four lights). Reduced motion changes nothing on either page (one flake, below).
- **Not measured: desktop with motion on, all four lights.** Each desktop motion test fails at the first `locator.screenshot()` on `/village` (spec line 65, called from line 118): «element is not stable», retried 218 times until the 120 s timeout. The map element keeps changing its box on a 1280×800 viewport, so Playwright never takes the frame. This is the «desktop screenshot stability» block named in the PR body. Its cause is not isolated here.
- **Not trustworthy yet: the waterfall columns.** `/village/waterfall` shows about 275,000 changed pixels outside the glow's box, on every light and every attempt, and the value shifts between attempts. The spec asserts 0, so those four phone tests are red. Something other than the chest glow moves on that page, or the glow paints beyond its box. The glow figure (about 130,000) is therefore a count inside a box that does not hold all the motion.
- **Single flake:** phone day reduced read 2,716 waterfall pixels on the first attempt and 0 on the retry.

## Rerun

```sh
cd e2e && npm ci && npx playwright install chromium
PREVIEW_URL=<site> npx playwright test --project=village-motion
```

The `node scripts/village-motion-report.mjs` generator reads `e2e/artifacts/motion.json` from the separate `tests/playwright.config.ts` run. It throws on the desktop motion rows, which have no attachment, so this table was written from the CI `report.json` by hand.
