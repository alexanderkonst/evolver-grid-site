#!/usr/bin/env node
// Etalon Protocol v1: builds the registry from the cards (docs/core/etalon-protocol.md §4).
// Writes docs/templates/registry.md (for people and agents) and public/etalons.json (the open feed).
// Never edit either output by hand: change the card, then run `npm run etalons:emit`.
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const DIR = "docs/templates";
// Adopted modules (etalon-protocol §5a) live in their own folder and join the same registry and feed.
const SOURCES = [DIR, "docs/modules/adopted"].filter((d) => fs.existsSync(d));
const cards = [];
for (const src of SOURCES) for (const f of fs.readdirSync(src).sort()) {
  if (!f.endsWith(".md") || f === "README.md" || f === "registry.md") continue;
  const fm = fs.readFileSync(path.join(src, f), "utf8").match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) continue;
  const c = YAML.parse(fm[1]);
  if (c?.protocol?.startsWith("etalon/")) cards.push({ ...c, file: `${src}/${f}` });
}
// Link to a card from docs/templates/ (registry, router, README live there).
const rel = (id) => { const c = cards.find((x) => x.id === id); return c ? path.relative(DIR, c.file) .replace(/^(?!\.)/, "./") : `./${id}.md`; };

const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
const usedBy = {};
for (const c of cards) for (const t of c.feeds ?? []) (usedBy[t] ??= []).push(c.id);

const feed = {
  protocol: "etalon/v1",
  spec: "docs/core/etalon-protocol.md",
  count: cards.length,
  etalons: cards.map(({ file, ...c }) => ({ ...c, file, fed_by: usedBy[c.id] ?? [] })),
};
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/etalons.json", JSON.stringify(feed, null, 2) + "\n");

const esc = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const lines = [
  "# Etalon registry (generated)",
  "",
  "> Built from the cards by `npm run etalons:emit`. Do not edit by hand: change the card in the etalon's own file. Spec: [etalon-protocol.md](../core/etalon-protocol.md). Open feed: `/etalons.json`.",
  "",
  `${cards.length} etalons.`,
  "",
  "| Button (the result) | Etalon | Input → Output | Part of | Feeds | Version | Author |",
  "|---|---|---|---|---|---|---|",
  ...cards.map((c) =>
    `| ${esc(c.button)} | [${c.id}](${rel(c.id)}) | ${esc(c.input)} → ${esc(c.output)} | ${c.parent === c.id ? "root" : `[${c.parent}](${rel(c.parent)})`} | ${(c.feeds ?? []).map((t) => (byId[t] ? `[${t}](${rel(t)})` : t)).join(", ")} | ${c.version} | ${esc(c.author)} |`),
  "",
];
fs.writeFileSync(path.join(DIR, "registry.md"), lines.join("\n"));

// Router and README tables: generated between markers, the rest of each file is kept by hand.
const fill = (file, table) => {
  const p = path.join(DIR, file);
  const t = fs.readFileSync(p, "utf8");
  const re = /(<!-- etalons:begin[^>]*-->)[\s\S]*?(<!-- etalons:end -->)/;
  if (!re.test(t)) throw new Error(`${file}: etalons markers missing`);
  fs.writeFileSync(p, t.replace(re, `$1\n${table.join("\n")}\n$2`));
};
const link = (c, at) => `[${c.id}.md](${rel(c.id)}${at?.startsWith("#") ? at.split(" ")[0] : ""})${at ? " " + esc(at.startsWith("#") ? at.split(" ").slice(1).join(" ") : at) : ""}`.trim();
// Compact cards may describe one task as a scalar rather than a route list.
const routes = cards.flatMap((c) => {
  const when = c.when == null ? [] : Array.isArray(c.when) ? c.when : [c.when];
  return when.map((w) => ({ c, w: typeof w === "string" ? { task: w } : w }));
});
fill("template-router.md", [
  "| Task | Template | Result (= Controller button) | Phase Shift Technology |",
  "|---|---|---|---|",
  ...routes.map(({ c, w }) => `| ${esc(w.task)} | ${link(c, w.at)} | ${esc(c.button)} | ${esc(c.shift ?? "")} |`),
]);
fill("README.md", [
  "| Template | What it produces | Status |",
  "|---|---|---|",
  ...cards.map((c) => `| [${c.id}.md](${rel(c.id)}) | ${esc(c.summary ?? c.output)} | ${esc(c.status ?? "")} |`),
]);
console.log(`router: ${routes.length} routes · README: ${cards.length} rows`);
console.log(`registry: ${cards.length} etalons → docs/templates/registry.md, public/etalons.json`);
