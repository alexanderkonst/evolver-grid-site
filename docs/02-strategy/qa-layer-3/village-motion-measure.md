# Village motion · Row 34

Template: [QA pass](../../templates/qa-pass.md)

Chromium guest view. Counts are unique pixels differing from the initial frame at 1.5 or 3 seconds by more than 2/255 in any channel. Each layer is advanced separately. Haze starts 23 seconds into its 50-second drift. A dash marks a layer absent by design.

| Viewport | Local light | Haze | Surf | Spray | Sway | Lights | Map mist | Outside map layers | Waterfall mist | Outside scene layers | Reduced map | Reduced scene |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| desktop 1280×800 | morning | 654 | 2269 | 1945 | 9222 | — | 11501 | 0 | 0 | 2123 | 0 | 0 |
| desktop 1280×800 | day | — | 2224 | 1828 | 8815 | — | 11469 | 0 | 0 | 254 | 0 | 0 |
| desktop 1280×800 | golden | 11610 | 2691 | 1859 | 8859 | — | 11073 | 0 | 0 | 90 | 0 | 0 |
| desktop 1280×800 | night | 1058 | 2420 | 1813 | 8306 | 535 | 11610 | 0 | 0 | 2230 | 0 | 0 |
| phone 390×844 | morning | 1219 | 2525 | 4055 | 1046 | — | 1324 | 0 | 0 | 0 | 0 | 0 |
| phone 390×844 | day | — | 1100 | 3512 | 957 | — | 1307 | 0 | 0 | 0 | 0 | 0 |
| phone 390×844 | golden | 4873 | 2076 | 4041 | 979 | — | 1237 | 0 | 0 | 0 | 0 | 0 |
| phone 390×844 | night | 1495 | 1975 | 3979 | 839 | 533 | 1320 | 0 | 0 | 0 | 0 | 0 |

The map measurement excludes sibling UI and holds the camera still. Outside columns count changes with the named animations held at their initial positions, since the haze and surf boxes span the entire map. The scene control holds mist and chest glow still. Reduced columns cover the full captured element.

The visible mist on /village belongs to the map. On /village/waterfall the guest sees a chest frame with a drifting background and a glow. A zero in Waterfall mist fails the motion check. Any nonzero outside or reduced count also fails.

## Reproduce

The repository config targets e2e/tests and has no chromium project. With the guest site running on port 8080, a temporary config can run the root spec using the root Playwright installation.

```sh
config=$(mktemp --suffix=.mts)
echo "export default { testDir: '$PWD/tests', projects: [{name: 'chromium'}], use: {baseURL: 'http://localhost:8080'}, timeout: 120000 }" > "$config"
npx playwright test -c "$config" --project=chromium village-motion-measure.spec.ts --reporter=json > /tmp/village-motion.json
node scripts/village-motion-report.mjs < /tmp/village-motion.json
```
