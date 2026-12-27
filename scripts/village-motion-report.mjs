// node scripts/village-motion-report.mjs < playwright-report.json
import { readFileSync } from "node:fs";

const report = JSON.parse(readFileSync(0, "utf8"));
const rows = new Map();
function collect(suite) {
  for (const spec of suite.specs) {
    for (const test of spec.tests) {
      const attachment = test.results.at(-1)?.attachments.find(a => a.name === "village-motion");
      if (!attachment) continue;
      const row = JSON.parse(Buffer.from(attachment.body, "base64").toString());
      rows.set(row.device + row.light, row);
    }
  }
  suite.suites?.forEach(collect);
}
report.suites.forEach(collect);

const lines = [
  "# Village motion · Row 34",
  "",
  "Template: [QA pass](../../templates/qa-pass.md)",
  "",
  "Chromium guest view. Counts are unique pixels differing from the initial frame at 1.5 or 3 seconds by more than 2/255 in any channel. Each layer is advanced separately. Haze starts 23 seconds into its 50-second drift. A dash marks a layer absent by design.",
  "",
  "| Viewport | Local light | Haze | Surf | Spray | Sway | Lights | Map mist | Outside map layers | Waterfall mist | Outside scene layers | Reduced map | Reduced scene |",
  "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
];
for (const [device, size] of [["desktop", "1280×800"], ["phone", "390×844"]]) {
  for (const light of ["morning", "day", "golden", "night"]) {
    const row = rows.get(device + light);
    if (!row) throw Error("Missing measurement for " + device + " " + light);
    const values = ["haze", "surf", "spray", "sway", "lights", "mist", "outside",
      "waterfall", "routeOutside", "reduced", "reducedWaterfall"].map(key => row[key] ?? "—");
    lines.push(`| ${device} ${size} | ${light} | ${values.join(" | ")} |`);
  }
}
console.log(lines.join("\n"));
console.log(`
The map measurement excludes sibling UI and holds the camera still. Outside columns count changes with the named animations held at their initial positions, since the haze and surf boxes span the entire map. The scene control holds mist and chest glow still. Reduced columns cover the full captured element.

The visible mist on /village belongs to the map. On /village/waterfall the guest sees a chest frame with a drifting background and a glow. A zero in Waterfall mist fails the motion check. Any nonzero outside or reduced count also fails.

## Reproduce

The repository config targets e2e/tests and has no chromium project. With the guest site running on port 8080, a temporary config can run the root spec using the root Playwright installation.

\`\`\`sh
config=$(mktemp --suffix=.mts)
echo "export default { testDir: '$PWD/tests', projects: [{name: 'chromium'}], use: {baseURL: 'http://localhost:8080'}, timeout: 120000 }" > "$config"
npx playwright test -c "$config" --project=chromium village-motion-measure.spec.ts --reporter=json > /tmp/village-motion.json
node scripts/village-motion-report.mjs < /tmp/village-motion.json
\`\`\`
`.trimEnd());
