#!/usr/bin/env node
// Etalon Protocol conformance check (docs/core/etalon-protocol.md §3).
// Usage: node scripts/check-etalons.mjs [dir] [--strict]   (no dir = docs/templates + docs/modules/adopted, §5a)
// --strict exits 1 if any file that carries a card is below L1.
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const argDir = args.find((a) => !a.startsWith("--"));
const DIRS = argDir ? [argDir] : ["docs/templates", "docs/modules/adopted"].filter((d) => fs.existsSync(d));
const REQUIRED = ["protocol", "id", "button", "version", "author", "license", "parent",
  "etalon", "calibration", "attunement", "input", "output"];

const files = DIRS.flatMap((dir) => fs.readdirSync(dir)
  .filter((f) => f.endsWith(".md") && f !== "README.md" && f !== "registry.md")
  .map((f) => path.join(dir, f)));
const ids = new Set(files.map((f) => path.basename(f, ".md")));
const rows = [];
let failed = 0;
const noEnrich = []; // protocol v1.4: `enrich` is optional but on by default; missing = warning, never an error

for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  const id = path.basename(f, ".md");
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  let level = /Awakened holon: four fields/.test(text) ? "L0" : "-";
  const problems = [];
  if (fm) {
    let card;
    try { card = YAML.parse(fm[1]); } catch (e) { problems.push(`YAML: ${e.message.split("\n")[0]}`); }
    if (card && /^etalon\/v[01]$/.test(card.protocol ?? "")) {
      for (const k of REQUIRED) if (card[k] === undefined || card[k] === null || card[k] === "") problems.push(`missing ${k}`);
      if (card.id !== id) problems.push(`id "${card.id}" ≠ file "${id}"`);
      if (card.version && !/^\d+\.\d+\.\d+$/.test(String(card.version))) problems.push("version not X.Y.Z");
      if (!problems.length) {
        level = "L1";
        const refs = [card.parent, ...(card.feeds ?? [])];
        const missing = refs.filter((r) => !ids.has(r));
        if (missing.length) problems.push(`unresolved: ${missing.join(", ")}`);
        else level = "L2";
      }
      if (level !== "L1" && level !== "L2") { failed++; level = "!!"; }
      if (!card.enrich) noEnrich.push(id);
    }
  }
  rows.push({ id, level, problems });
}

const count = (l) => rows.filter((r) => r.level === l).length;
for (const r of rows) console.log(`${r.level.padEnd(3)} ${r.id}${r.problems.length ? "  ← " + r.problems.join("; ") : ""}`);
console.log(`\n${rows.length} etalons · L2 ${count("L2")} · L1 ${count("L1")} · L0 ${count("L0")} · none ${count("-")}${failed ? ` · ${failed} broken card(s)` : ""}`);
if (noEnrich.length) console.warn(`warning: ${noEnrich.length} card(s) without \`enrich\` (protocol §2; fix: node scripts/add-enrich-field.mjs): ${noEnrich.join(", ")}`);
if (strict && failed) process.exit(1);
