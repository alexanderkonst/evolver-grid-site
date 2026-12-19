#!/usr/bin/env node
// Etalon Protocol v1.4 (docs/core/etalon-protocol.md §2, §7): every card carries the enrichment command.
// Sasha, 2026-12-18 21:27 MST: «Add this command to each button on the console, and to every etalon,
// including the most growth-hierarchy-wise top ones.»
// Idempotent: a card that already has `enrich:` (or a doc that already has the marked line) is left as is.
// Usage: node scripts/add-enrich-field.mjs [--dry]
import fs from "node:fs";
import path from "node:path";

export const ENRICH =
  "Update whatever etalon you touch wherever you see a potential for enrichment in quality. Guard: add, never break; meaning changes wait for the author's yes; log every change in `changes`.";
const LINE = `enrich: "${ENRICH}"`;
const MARK = `> **Enrichment command:** ${ENRICH} ([etalon-protocol.md §7](${"PROTO"}))`;

const dry = process.argv.includes("--dry");
// Same dirs as scripts/emit-holomaps.mjs for holomap cards; only files with a protocol card are touched.
const CARD_DIRS = ["docs/templates", "docs/modules/adopted", "docs/modules", "docs/holomaps",
  "docs/02-strategy", "docs/05-reference/money-studies", "docs/ai"];
// Top of the growth hierarchy: the whole, the Meta-Etalon, the protocol, the documentation etalon, other core etalons.
const TOP_DOCS = [
  "docs/core/project-map.md",
  "docs/core/etalon.md",
  "docs/core/etalon-protocol.md",
  "docs/core/documentation_etalon.md",
  "docs/core/holomap_presentation_etalon.md",
  "docs/core/multi_agent_etalon.md",
];

const added = { cards: [], top: [] };

const addToCard = (file) => {
  const text = fs.readFileSync(file, "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) return false;
  if (!/^protocol:\s*(etalon|holomap)\//m.test(fm[1])) return false;
  if (/^enrich:/m.test(fm[1])) return true;
  const out = `---\n${fm[1]}\n${LINE}\n---\n` + text.slice(fm[0].length);
  if (!dry) fs.writeFileSync(file, out);
  added.cards.push(file);
  return true;
};

const addTopLine = (file) => {
  if (!fs.existsSync(file)) return;
  if (addToCard(file)) return;
  const text = fs.readFileSync(file, "utf8");
  if (text.includes("**Enrichment command:**")) return;
  const rel = path.relative(path.dirname(file), "docs/core/etalon-protocol.md").replace(/\\/g, "/") || "etalon-protocol.md";
  const mark = MARK.replace("PROTO", rel);
  const m = text.match(/^(?:---\n[\s\S]*?\n---\n)?\s*#[^\n]*\n/);
  const at = m ? m[0].length : 0;
  const out = text.slice(0, at) + `\n${mark}\n` + text.slice(at);
  if (!dry) fs.writeFileSync(file, out);
  added.top.push(file);
};

const seen = new Set();
for (const dir of CARD_DIRS) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).sort()) {
    const file = path.join(dir, f);
    if (!f.endsWith(".md") || seen.has(file) || !fs.statSync(file).isFile()) continue;
    seen.add(file);
    addToCard(file);
  }
}
for (const f of TOP_DOCS) addTopLine(f);

console.log(`${dry ? "[dry] " : ""}enrich: added to ${added.cards.length} card(s), marked line in ${added.top.length} top doc(s)`);
for (const f of [...added.cards, ...added.top]) console.log("  + " + f);
