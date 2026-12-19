// Module registry → graph. The registry is docs/modules/registry/*.md (one file per module, YAML front matter).
// Reads those files, validates them, and writes three outputs (never edit any by hand):
//   public/modules.json                 the open feed (nodes + edges + counts)
//   docs/modules/registry/README.md     the holarchy view (Mermaid + one table per facet)
//   docs/core/synthesis/button-chains-2026-12.md   the chain map: requirements and prices (scripts/button-chains.ts)
// Usage: bunx tsx scripts/modules-graph.ts [--check]    (--check validates only and exits 1 on errors, writes nothing)
// Also: `npm run modules:graph` / `npm run modules:check`. Node 22+ runs it without tsx (type stripping).
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { buildChains, isLadder, PRICE_STATUSES } from "./button-chains.ts";

const REG = "docs/modules/registry";
const OUT_JSON = "public/modules.json";
const OUT_README = path.join(REG, "README.md");
const OUT_CHAINS = "docs/core/synthesis/button-chains-2026-12.md";
const APP = "src/App.tsx";
const checkOnly = process.argv.includes("--check");

const KINDS = ["whole", "facet", "sub-facet", "product", "etalon", "lens", "adopted-module", "doc-module", "technology-library"];
const LIVES = ["game", "my-ai", "meta-module"];
const PRISMS = [2, 3, 4, 7, 12, 13, 26, 27]; // universal_ontology.md §4e
const STATUSES = ["live", "planned", "specified", "seed", "retired"];
const STAGES = [
  "Concept: idea or spec on paper, no code",
  "Prototype: a card or a first build, works in isolation",
  "Proof of concept: connected to real data or a real run",
  "Alpha: feature-complete, needs polish",
  "MVP: usable by real people, stable",
  "Commercial: production-ready, polished, monetizable",
  "Iterating: post-launch improvements",
];

type Mod = {
  id: string; name: string; kind: string; parent: string | null; also_in?: string[]; facet: number | null;
  prism: number | null; stage: number | null; etalon: string | null; form: string | null; lives: string;
  route: string | null; owner: string; source: string; status?: string;
  requires?: string[]; requires_soft?: string[]; price?: number; price_status?: string;
};

const errors: string[] = [];
const warnings: string[] = [];

// ---------- read
const mods: Mod[] = [];
for (const f of fs.readdirSync(REG).sort()) {
  if (!f.endsWith(".md") || f === "README.md") continue;
  const fm = fs.readFileSync(path.join(REG, f), "utf8").match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) { errors.push(`${f}: no front matter`); continue; }
  let m: Mod;
  try { m = YAML.parse(fm[1]); } catch (e) { errors.push(`${f}: YAML ${(e as Error).message.split("\n")[0]}`); continue; }
  if (m.id !== f.replace(/\.md$/, "")) errors.push(`${f}: id "${m.id}" ≠ file name`);
  mods.push(m);
}

// ---------- routes from src/App.tsx
const routes = new Map<string, "page" | "redirect">();
if (fs.existsSync(APP)) {
  for (const line of fs.readFileSync(APP, "utf8").split("\n")) {
    const r = line.match(/<Route\s+path="([^"]+)"/);
    if (r) routes.set(r[1], /<Navigate\b/.test(line) ? "redirect" : "page");
  }
} else warnings.push(`${APP} not found: routes not checked`);

// ---------- validate
const byId = new Map(mods.map((m) => [m.id, m]));
for (const m of mods) {
  const at = `${m.id}`;
  for (const k of ["id", "name", "kind", "facet", "lives", "owner", "source"] as const) {
    if (k === "facet" && (m.kind === "whole")) continue;
    if (m[k] === undefined || m[k] === null || m[k] === "") errors.push(`${at}: missing ${k}`);
  }
  if (!KINDS.includes(m.kind)) errors.push(`${at}: kind "${m.kind}" not in ${KINDS.join("|")}`);
  if (!LIVES.includes(m.lives)) errors.push(`${at}: lives "${m.lives}" not in ${LIVES.join("|")}`);
  if (m.kind !== "whole" && !(Number.isInteger(m.facet) && m.facet! >= 1 && m.facet! <= 6)) errors.push(`${at}: facet must be 1–6`);
  if (m.stage !== null && m.stage !== undefined && !(Number.isInteger(m.stage) && m.stage >= 1 && m.stage <= 7)) errors.push(`${at}: stage must be 1–7 or null`);
  if (m.prism !== null && m.prism !== undefined && !PRISMS.includes(m.prism)) errors.push(`${at}: prism ${m.prism} not in ${PRISMS.join(",")}`);
  if (!Array.isArray(m.requires)) errors.push(`${at}: requires must be a list (may be empty)`);
  if (!Number.isInteger(m.price) || m.price! < 0) errors.push(`${at}: price must be a non-negative integer (USD)`);
  else if (!m.price_status || !PRICE_STATUSES.includes(m.price_status)) errors.push(`${at}: price_status "${m.price_status}" not in ${PRICE_STATUSES.join("|")}`);
  else {
    if ((m.price_status === "free" || m.price_status === "not-sold") && m.price !== 0) errors.push(`${at}: price_status ${m.price_status} needs price 0`);
    if (m.price_status === "proposed" && (m.price === 0 || !isLadder(m.price!))) errors.push(`${at}: a proposed price must be a positive Fibonacci integer, got ${m.price}`);
    if (m.price_status === "live" && m.price === 0) errors.push(`${at}: a live price must be above 0`);
  }
  if (m.status && !STATUSES.includes(m.status)) errors.push(`${at}: status "${m.status}" not in ${STATUSES.join("|")}`);
  if (m.parent === null || m.parent === undefined) { if (m.kind !== "whole") errors.push(`${at}: only the whole has no parent`); }
  else if (!byId.has(m.parent)) errors.push(`${at}: parent "${m.parent}" does not exist`);
  for (const a of m.also_in ?? []) if (!byId.has(a)) errors.push(`${at}: also_in "${a}" does not exist`);
  if (m.etalon && !fs.existsSync(m.etalon)) errors.push(`${at}: etalon file ${m.etalon} not found`);
  const src = String(m.source ?? "").split(/ [§(]/)[0].trim();
  if (src && !fs.existsSync(src)) errors.push(`${at}: source ${src} not found`);
  if (m.route) {
    if (!routes.has(m.route)) {
      if (m.status === "planned") warnings.push(`${at}: route ${m.route} is planned, not yet in ${APP}`);
      else errors.push(`${at}: route ${m.route} not found in ${APP}`);
    } else if (routes.get(m.route) === "redirect") warnings.push(`${at}: route ${m.route} is a redirect in ${APP}`);
  }
}
const wholes = mods.filter((m) => m.kind === "whole");
if (wholes.length !== 1) errors.push(`exactly one whole expected, found ${wholes.length}`);
// cycles / reachability
const children = new Map<string, string[]>();
for (const m of mods) if (m.parent) (children.get(m.parent) ?? children.set(m.parent, []).get(m.parent)!).push(m.id);
const depth = new Map<string, number>();
const walk = (id: string, d: number) => { if (depth.has(id)) { errors.push(`cycle or double parent at ${id}`); return; } depth.set(id, d); for (const c of children.get(id) ?? []) walk(c, d + 1); };
if (wholes[0]) walk(wholes[0].id, 0);
for (const m of mods) if (!depth.has(m.id)) errors.push(`${m.id}: not reachable from the whole`);

const chains = buildChains(mods);
errors.push(...chains.errors);
for (const w of warnings) console.warn("warning:", w);
if (errors.length) { for (const e of errors) console.error("error:", e); console.error(`\n${errors.length} error(s) in ${REG}`); process.exit(1); }

// ---------- derive
const descendants = (id: string): string[] => (children.get(id) ?? []).flatMap((c) => [c, ...descendants(c)]);
const count = <T,>(xs: T[], f: (x: T) => string | number) => xs.reduce<Record<string, number>>((a, x) => { const k = String(f(x)); a[k] = (a[k] ?? 0) + 1; return a; }, {});
const leaves = mods.filter((m) => !(children.get(m.id)?.length));
const nodes = mods.map((m) => ({
  ...m, depth: depth.get(m.id), children: children.get(m.id) ?? [], descendants: descendants(m.id).length,
  route_live: m.route ? routes.get(m.route) ?? null : null,
}));
const edges = mods.filter((m) => m.parent).map((m) => ({ from: m.parent, to: m.id, type: "holon" }))
  .concat(mods.flatMap((m) => (m.also_in ?? []).map((a) => ({ from: a, to: m.id, type: "also" }))));
const rated = mods.filter((m) => m.stage != null);
const feed = {
  protocol: "modules/v1",
  spec: "docs/modules/registry/README.md",
  source: "docs/modules/registry/*.md (front matter). Generated by scripts/modules-graph.ts; do not edit by hand.",
  counts: {
    modules: mods.length, by_kind: count(mods, (m) => m.kind), by_facet: count(mods.filter((m) => m.facet), (m) => m.facet!),
    by_lives: count(mods, (m) => m.lives), stage_rated: rated.length, stage_unrated: mods.length - rated.length,
    by_stage: count(rated, (m) => m.stage!), with_route: mods.filter((m) => m.route).length,
    with_prism: mods.filter((m) => m.prism != null).length, leaves: leaves.length,
  },
  stages: STAGES, prisms: PRISMS, nodes, edges,
};

// ---------- README
const e = (s: string) => s.replace(/\|/g, "\\|");
const mid = (id: string) => "n_" + id.replace(/[^a-zA-Z0-9]/g, "_");
const label = (m: Mod) => { const t = m.name.replace(/["\[\]()<>]/g, "'"); return t.length > 48 ? t.slice(0, 47).replace(/\s+\S*$/, "") + "…" : t; };
const kids = (id: string) => (children.get(id) ?? []).map((c) => byId.get(c)!)
  .sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));
const facets = kids(wholes[0].id).sort((a, b) => a.facet! - b.facet!);

let top = `flowchart LR\n  ${mid(wholes[0].id)}(["${label(wholes[0])}"])\n`;
for (const f of facets) {
  top += `  ${mid(wholes[0].id)} --> ${mid(f.id)}["${f.facet}. ${label(f)}"]\n`;
  for (const s of kids(f.id)) top += `  ${mid(f.id)} --> ${mid(s.id)}("${label(s)} · ${descendants(s.id).length}")\n`;
}

const priceCell = (m: Mod) => (m.price_status === "not-sold" ? "·" : m.price === 0 ? "free" : `${m.price}${m.price_status === "live" ? " (live)" : ""}`);
const reqCell = (m: Mod) => [...(m.requires ?? []).map((r) => `\`${r}\``), ...(m.requires_soft ?? []).map((r) => `soft \`${r}\``)].join(", ") || "·";
const stageCell = (m: Mod) => (m.stage ? `${m.stage}` : "·");
const link = (m: Mod) => {
  const target = m.etalon ?? (/^docs\//.test(m.source) ? m.source.split(/ [§(]/)[0] : null);
  return target ? `[${e(m.name)}](../../${target.replace(/^docs\//, "")})` : e(m.name);
};
let body = "";
for (const f of facets) {
  const subs = kids(f.id);
  body += `\n### ${f.facet}. ${f.name}\n\n`;
  body += "```mermaid\nflowchart LR\n" + `  ${mid(f.id)}["${f.facet}. ${label(f)}"]\n`;
  for (const s of subs) {
    body += `  ${mid(f.id)} --> ${mid(s.id)}("${label(s)}")\n`;
    for (const m of kids(s.id)) body += `  ${mid(s.id)} --> ${mid(m.id)}["${label(m)}"]\n`;
  }
  body += "```\n\n| Sub-facet | Module | Kind | Stage | Lives | Route | Price, USD | Requires |\n|---|---|---|---|---|---|---|---|\n";
  for (const s of subs) {
    const ms = kids(s.id);
    if (!ms.length) body += `| ${e(s.name)} | *(no module yet)* | | | | | | |\n`;
    ms.forEach((m, i) => {
      body += `| ${i === 0 ? e(s.name) : ""} | ${link(m)} | ${m.kind} | ${stageCell(m)} | ${m.lives} | ${m.route ? "`" + m.route + "`" : ""} | ${priceCell(m)} | ${reqCell(m)} |\n`;
    });
  }
}

const c = feed.counts;
const live = mods.filter((m) => m.price_status === "live");
const priceCounts = count(mods, (m) => m.price_status ?? "none");
const offLadder = live.filter((m) => !isLadder(m.price!));
const readme = `# Module registry: the holonic inventory of every module

> **Generated.** Do not edit this file by hand: it is rebuilt by \`scripts/modules-graph.ts\` from the module files next to it. Change a module file, then run \`npm run modules:graph\`. The open feed is [\`/modules.json\`](../../../public/modules.json).
>
> Origin: Sasha, 2026-12-19 01:35 MST, verbatim (roadmap, «Autopilot on the roadmap»): «Кажется настало время инвентаризации модулей. Это явно будет холонический документ, как мы это сделаем? как отдельный граф знаний может быть?» Issue #724, Step 3. How it was made: Evolver's recommendation, docs only. Status: first pass, waiting for Sasha's check.

**What it is.** One file per module in this folder, each with YAML front matter. A module is an etalon, a product, a button, an app, a document that does a job, or a place in the map (a facet or a sub-facet). Every module has exactly one parent, so the files form a tree (a holarchy: whole → facet → sub-facet → module); \`also_in\` records the other sub-facets a module serves. This folder is the single home of the inventory: other documents link here and do not copy the list.

**Counts** (from the files): ${c.modules} modules · ${c.by_kind["sub-facet"]} sub-facets · ${c.by_kind["facet"]} facets · ${c.leaves} leaves · ${c.stage_rated} with a stage, ${c.stage_unrated} not yet rated · ${c.with_route} with a route · prism filled on ${c.with_prism} (the prism column is empty until Sasha reads it per module; the 213 technologies carry theirs in [technology-buttons-2026-12.md](../../core/synthesis/technology-buttons-2026-12.md)) · prices: ${priceCounts["proposed"] ?? 0} proposed, ${priceCounts["live"] ?? 0} live, ${priceCounts["free"] ?? 0} free, ${priceCounts["not-sold"] ?? 0} not sold (map places, texts) · ${offLadder.length} live price${offLadder.length === 1 ? "" : "s"} off the Fibonacci ladder: ${offLadder.map((m) => `${m.name} $${m.price}`).join(", ") || "none"}.

## The map (whole → facets → sub-facets; the number after a sub-facet = modules under it)

\`\`\`mermaid
${top}\`\`\`

## Facets, sub-facets and their modules
${body}
## The file format

\`\`\`yaml
---
id: unique-gift                 # = file name; unique
name: Unique Gift
kind: product                   # ${KINDS.join(" | ")}
status: live                    # optional: ${STATUSES.join(" | ")}
parent: f5-1-uniqueness-scanner # the one parent holon (children are derived from this, never written)
also_in: []                     # optional: other sub-facets this module serves
facet: 5                        # 1 Theory of Everything · 2 I / the Game · 3 Meta-Etalon · 4 My AI · 5 Uniqueness & collective · 6 Etalons & technologies
prism: null                     # ${PRISMS.join(" | ")} (docs/01-vision/universal_ontology.md §4e) or null
stage: 5                        # readiness 1–7 (below) or null = not yet rated
etalon: null                    # path to the etalon card, if the module is one
form: "screen at /zone-of-genius"  # product / button form
lives: game                     # ${LIVES.join(" | ")}
route: /zone-of-genius          # checked against src/App.tsx
owner: Sasha (Aleksandr Konstantinov)
requires: [unique-gift]         # module ids this one needs done or bought first (hard); [] = an entry module
requires_soft: []               # optional: the usual way in, not required
price: 0                        # integer USD, one-time; a Fibonacci step, or 0
price_status: free              # free | not-sold | live (kept from product_brief §0, may be off the ladder) | proposed (Evolver's, Fibonacci)
source: docs/02-strategy/module_taxonomy.md
---
\`\`\`

**Why \`children\` is not a field.** A parent written in both directions drifts. The script derives children from \`parent\`, fails on a missing parent, a cycle, or a module not reachable from the whole, and writes the children into \`modules.json\`.

**Requirements and price (issue #744; fields defined in [console-button.md](../../templates/console-button.md) §6, rules and the off-ladder list in [prices-2026-12.md](../prices-2026-12.md)).** \`requires\` lists module ids that must be done or bought first, written only where the source says so (the growth tree's Needs column, the Excalibur order, the product brief's ladder); \`requires_soft\` is the usual way in. \`price\` is one-time USD: only integer Fibonacci steps (0, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, …), by the size of the shift and the form (AI alone cheap, with the author higher, in a container highest; [set-assembly.md](../../02-strategy/set-assembly.md)). \`price_status\`: **proposed** = Evolver's proposal, waiting on Sasha (all of them today); **live** = the live price from [product_brief.md](../../04-products/product_brief.md) §0, kept as it is even when it is off the ladder; **free** = free tier, 0 (the free tier is whole, D11); **not-sold** = a place in the map, a text, or a retired item, 0. The generator fails on a price off the ladder (unless live), on a missing field, on a cycle, and when a free module hard-requires a paid one. The chain map built from these fields: [button-chains-2026-12.md](../../core/synthesis/button-chains-2026-12.md).

**Stage of readiness (1–7)** is the module taxonomy's version scale ([module_taxonomy.md](../../02-strategy/module_taxonomy.md), «Module Versioning Scheme»): ${STAGES.map((s, i) => `${i + 1} = ${s.split(":")[0].toLowerCase()}`).join(" · ")}. Taxonomy versions map 0.1→1, 0.3→2, 0.5→3, 0.7→4, 0.9→5, 1.0→6, 1.x→7. For an etalon card, a version 0.x or a «draft» status = 2, a card at 1.0 or higher with no «draft» = 4, an adopted card (author not yet confirmed) = 2: Evolver's rule, a guess for Sasha to correct. Documents that are modules carry no stage until rated.

**Where it lives.** \`game\` = a screen or space the player enters; \`my-ai\` = part of the Console (facet 4); \`meta-module\` = the machinery under both (etalons, theory, the library, the platform's trust pages).

## Where the modules came from

| Source | What it gave |
|---|---|
| [project-map.md](../../core/project-map.md) | the whole, 6 facets, 49 sub-facets (Sasha, 2026-12-12/14) |
| [module_taxonomy.md](../../02-strategy/module_taxonomy.md) v3.4 | 45 product rows with version, status, route (audited against \`src/App.tsx\`) |
| [meta-meta-etalon-module-map-2026-12.md](../../core/synthesis/meta-meta-etalon-module-map-2026-12.md) and its six facet files | which of our files serve which sub-facet («Our modules» column) |
| [docs/templates/](../../templates/registry.md) and [docs/modules/adopted/](../adopted/README.md) | every etalon card (placed by the facet tables; the rest by Evolver's reading) |
| [technology-buttons-2026-12.md](../../core/synthesis/technology-buttons-2026-12.md) | the 213 technologies as one module, not 213 files |

**Marked as guesses (Evolver's reading, for Sasha's check):** every placement of a product under a sub-facet; the placement of cards that no facet table names; every stage derived by the rule above. **Not yet in the registry:** the submodules of each product (e.g. the 15 under Unique Gift in the taxonomy), the individual 213 technologies, and the people behind each module (the module map names authors for adopted cards only).

## How to add or change a module
1. Copy any file here, change \`id\` (and the file name), \`parent\`, \`facet\` and the rest.
2. Run \`npm run modules:graph\` (rebuilds \`public/modules.json\` and this README; fails with the reason if a field, a parent or a route is wrong). \`npm run modules:check\` validates only.
3. Commit the module file and the two outputs together. (A CI step for this is not wired yet: the workflow files need a human to add it.)

## Rules
- A new etalon card in \`docs/templates/\` gets a registry file in the same change (\`etalon:\` = its card; the card stays the module, this file only places it).
- A product with a route needs its route in \`src/App.tsx\`; a planned route says \`status: planned\`.
- Never write children, counts or the graph by hand.
`;

if (checkOnly) {
  console.log(`ok: ${mods.length} modules, ${edges.length} edges, ${warnings.length} warning(s); nothing written`);
} else {
  fs.writeFileSync(OUT_JSON, JSON.stringify(feed, null, 2) + "\n");
  fs.writeFileSync(OUT_README, readme);
  fs.writeFileSync(OUT_CHAINS, chains.md);
  console.log(`wrote ${OUT_JSON} and ${OUT_README} and ${OUT_CHAINS}: ${mods.length} modules, ${edges.length} edges, ${warnings.length} warning(s)`);
}
