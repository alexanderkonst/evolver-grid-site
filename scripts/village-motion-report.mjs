import { readFileSync } from "node:fs";

const report = JSON.parse(readFileSync("e2e/artifacts/motion.json", "utf8"));
const rows = new Map();
for (const suite of report.suites) {
  for (const spec of suite.specs) {
    for (const test of spec.tests) {
      const result = test.results.at(-1);
      const attachment = result.attachments.find(a => a.name === "motion");
      if (!attachment) throw Error("Missing measurements for " + spec.title);
      const row = JSON.parse(Buffer.from(attachment.body, "base64").toString());
      rows.set([row.device, row.light, row.reduce].join(), row);
    }
  }
}
const lines = [
  "# Village motion · R34",
  "",
  "Template: qa-pass · #1022",
  "",
  "Chromium guest at 1280×800 and 390×844. Each count is the number of distinct pixels whose channel range exceeds 2/255 over 0, 1.5 and 3 seconds. Layers are sampled separately. Haze starts at 23 s and other loops at 3 s. A dash means the light has no such layer.",
  "",
  "Mist is the waterfall spray on /village. On /village/waterfall the map is hidden and the visible effect is chest glow. Outside sums the two scenes with known effects held still. Reduced sums both complete scenes under reduced motion.",
  "",
  "| Viewport | Light | Haze | Surf | Spray | Sway | Lights | Mist | Glow | Outside | Reduced |",
  "|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|",
];
for (const device of ["desktop", "phone"]) {
  for (const light of ["morning", "day", "golden", "night"]) {
    const { village: v, waterfall: w } = rows.get([device, light, false].join());
    const reduced = rows.get([device, light, true].join());
    lines.push("| " + [device, light, v.haze ?? "—", v.surf, v.spray, v.sway, v.lights ?? "—",
      v.mist, w.glow, v.outside + w.outside, reduced.village.reduced + reduced.waterfall.reduced].join(" | ") + " |");
  }
}
console.log(lines.join("\n") + "\n\nRun with the guest site at PREVIEW_URL and dependencies installed in e2e.\n\n```sh\ne2e/node_modules/.bin/playwright test -c tests/playwright.config.ts --project chromium\nnode scripts/village-motion-report.mjs > docs/02-strategy/qa-layer-3/village-motion-measure.md\n```");
