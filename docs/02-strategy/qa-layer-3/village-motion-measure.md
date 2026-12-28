# Village motion · R34 · PR #1024

Template: [qa-pass](../../templates/qa-pass.md) · #1046

Local production build, Chromium guest, Playwright project `village-motion`. Counts come from the 16 `motion` attachments in the Playwright JSON report with retries disabled. Lunar is the guest skin. The four application light IDs are morning, day, golden and night.

Each sample uses the visible portion of the scene at 0, 1.5 and 3 seconds. A pixel counts once when any channel varies by more than 2/255. Haze starts at 23 seconds and other loops at 3 seconds. A dash means the layer is absent.

The test holds the camera zoom at its initial scale and hides unrelated overlays without transitions. Previously, hiding the waterfall sky veil triggered a 1.5-second opacity fade across the frame. The glow box spans the chest frame, so the independent still-frame check matters. Each Outside column counts changes with all measured layers paused. The test also advances each layer separately and requires zero changes beyond its sampled boxes. Reduced counts cover the whole visible scene with reduced motion enabled.

## Desktop 1280×800

| Light | Haze | Surf | Spray | Sway | Lights | Mist | Outside map | Glow | Outside waterfall | Reduced map | Reduced waterfall |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| morning | 601 | 34,478 | 1,822 | 5,083 | — | 10,625 | 0 | 238,233 | 0 | 0 | 0 |
| day | — | 30,539 | 1,720 | 4,621 | — | 10,620 | 0 | 238,233 | 0 | 0 | 0 |
| golden | 11,054 | 35,927 | 1,719 | 4,630 | — | 10,170 | 0 | 238,233 | 0 | 0 | 0 |
| night | 1,024 | 35,576 | 1,676 | 4,217 | 582 | 10,846 | 0 | 238,233 | 0 | 0 | 0 |

## Phone 390×844

| Light | Haze | Surf | Spray | Sway | Lights | Mist | Outside map | Glow | Outside waterfall | Reduced map | Reduced waterfall |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| morning | 1,234 | 18,057 | 3,785 | 534 | — | 1,135 | 0 | 130,227 | 0 | 0 | 0 |
| day | — | 12,765 | 3,230 | 466 | — | 1,143 | 0 | 130,227 | 0 | 0 | 0 |
| golden | 4,888 | 17,488 | 3,748 | 452 | — | 1,035 | 0 | 130,227 | 0 | 0 | 0 |
| night | 1,508 | 16,852 | 3,684 | 370 | 581 | 1,160 | 0 | 130,227 | 0 | 0 | 0 |

**Reduced motion is stable.** The earlier non-zero reduced counts (for example 275,457 on the desktop waterfall and 15,128 on the phone map) were not animation. The village draws other players as soft lights from a live Supabase Realtime presence channel. Real players and the parallel workers of the same run joined and left it mid-measurement, so a light appeared between two samples. The spec now answers that socket with silence, so no other lights exist during a sample.

Local result: 16 of 16 cases passed in three consecutive runs with 3 workers, retries disabled. The motion counts matched the earlier measurement exactly.

## Rerun

With the production preview at `http://127.0.0.1:8080` or `PREVIEW_URL` set to its URL, run

```sh
cd e2e && npm ci && npx playwright install chromium
npx playwright test --project=village-motion --workers=3 --retries=0 --trace=off
```
