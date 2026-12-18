#!/usr/bin/env node
// Holomap Protocol v1: reads holomap cards and the tables they point to, writes public/holomaps.json.
// The card holds coordinates and pointers; the content stays in the map's own markdown tables (one source).
// Spec: docs/core/holomap_presentation_etalon.md § Holomap card. Usage: node scripts/emit-holomaps.mjs [--strict]
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";

const DIRS = ["docs/holomaps", "docs/02-strategy", "docs/05-reference/money-studies", "docs/ai"];
const REQUIRED = ["protocol", "id", "title", "one_line", "version", "author", "license", "number", "lens_type", "cycle"];
const strict = process.argv.includes("--strict");

/** First markdown table under a `## heading` (exact text) → array of row arrays, header first. */
function tableUnder(md, ref) {
  const [heading, nth = "1"] = String(ref).split("#");
  let skip = Number(nth) - 1;
  const lines = md.split("\n");
  const start = lines.findIndex((l) => /^#{2,4} /.test(l) && l.replace(/^#+ /, "").trim() === heading);
  if (start < 0) return null;
  const rows = [];
  for (let i = start + 1; i < lines.length; i++) {
    const l = lines[i];
    if (/^#{1,4} /.test(l)) break;
    if (!l.startsWith("|")) { if (rows.length) { if (skip-- > 0) { rows.length = 0; continue; } break; } continue; }
    if (/^\|\s*-/.test(l)) continue;
    rows.push(l.trim().replace(/^\||\|$/g, "").split(" | ").map((c) => c.trim()));
  }
  if (!rows.length) return null;
  const clean = (s) => s.replace(/\*\*/g, "").trim();
  // Fill down a blank first cell (grouped taxonomies list the group once).
  for (let i = 1; i < rows.length; i++) if (!rows[i][0]) rows[i][0] = rows[i - 1][0];
  return rows.map((r) => r.map(clean));
}

/** Stage rows: [name, center, voice]. A bare number in column 1 means the name is in column 2. */
function stageRowsOf(rows) {
  const body = rows.slice(1).filter((r) => !/^[—–-]*$/.test(r[0])).map((r) => (/^\d+\.?$/.test(r[0]) && r[1] ? r.slice(1) : r));
  const seen = new Set();
  return body
    .filter((r) => (seen.has(r[0]) ? false : seen.add(r[0])))
    .map((r) => { const i = r[0].indexOf(": "); return i > 0 ? [r[0].slice(0, i), r[0].slice(i + 2), r[2] ?? ""] : r; });
}

/** Stages from headings like «### Stage 3: Name» when a map has no stage table. */
function stagesFromHeadings(md, prefix) {
  return md.split("\n").filter((l) => l.startsWith(prefix)).map((l) => {
    const name = l.slice(prefix.length).replace(/^\s*\d+\s*[:.·-]?\s*/, "").trim();
    return [name, "", ""];
  });
}

const maps = [];
let broken = 0;
for (const dir of DIRS) {
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".md")).sort()) {
    const file = path.join(dir, f);
    const md = fs.readFileSync(file, "utf8");
    const fm = md.match(/^---\n([\s\S]*?)\n---\n/);
    if (!fm || !/^protocol: holomap\//m.test(fm[1])) continue;
    const c = YAML.parse(fm[1]);
    if (c?.protocol !== "holomap/v1") continue;
    const problems = REQUIRED.filter((k) => c[k] === undefined || c[k] === "").map((k) => `missing ${k}`);
    const stageRows = c.stages_headings
      ? stagesFromHeadings(md, c.stages_headings)
      : c.stages_header
        ? (() => { const s = tableUnder(md, c.stages_header); return s ? s[0].map((n) => [n.replace(/^Stage \d+:\s*/, ""), "", ""]) : null; })()
      : c.stages_section
        ? (() => { const s = tableUnder(md, c.stages_section); return s ? stageRowsOf(s) : null; })()
        : c.grid_section
          ? (() => { const g = tableUnder(md, c.grid_section); return g ? g[0].slice(1).map((n) => [n, "", ""]) : null; })()
          : null;
    if (!stageRows?.length) problems.push(c.stages_headings ? `no headings starting «${c.stages_headings}»` : `no table under «${c.stages_section}»`);
    const grid = c.grid_section ? tableUnder(md, c.grid_section) : null;
    if (c.grid_section && !grid) problems.push(`no table under «${c.grid_section}»`);
    const shifts = c.shifts_section ? tableUnder(md, c.shifts_section) : null;
    if (c.shifts_section && !shifts) problems.push(`no table under «${c.shifts_section}»`);
    if (grid && stageRows && grid[0].length - 1 !== stageRows.length) problems.push(`grid has ${grid[0].length - 1} stage columns, stages table has ${stageRows.length}`);
    if (stageRows && Number(c.number) !== stageRows.length) problems.push(`number ${c.number} ≠ ${stageRows.length} stages`);
    const aspects = grid ? grid.slice(1).map((r) => r[0]) : [];
    const grouped = (c.groups ?? []).flatMap((g) => g.aspects);
    if (grouped.length && grid && grouped.join("|") !== aspects.join("|")) problems.push("groups do not match the grid's aspect rows");
    if (!c.stages_section && !c.stages_headings && !c.stages_header && !c.grid_section) problems.push("needs stages_section, stages_headings or grid_section");
    if (problems.length) { broken++; console.log(`!! ${c.id ?? f}  ← ${problems.join("; ")}`); continue; }
    const { stages_section, stages_headings, stages_header, grid_section, shifts_section, ...meta } = c;
    maps.push({
      ...meta,
      file,
      stages: stageRows.map((r, i) => ({ n: i + 1, name: r[0].replace(/^\d+\.\s*/, ""), center: r[1] ?? "", voice: r[2] ?? "" })),
      aspects,
      cells: grid ? Object.fromEntries(grid.slice(1).map((r) => [r[0], r.slice(1)])) : {},
      shifts: shifts ? Object.fromEntries(shifts.slice(1).map((r) => [r[0], r.slice(1)])) : {},
    });
    console.log(`ok ${c.id}: ${stageRows.length} stages × ${aspects.length} aspects${shifts ? `, ${shifts.length - 1} shift rows` : ""}`);
  }
}
fs.writeFileSync("public/holomaps.json", JSON.stringify({ protocol: "holomap/v1", spec: "docs/core/holomap_presentation_etalon.md", count: maps.length, holomaps: maps }, null, 2) + "\n");
console.log(`\n${maps.length} holomaps → public/holomaps.json${broken ? ` · ${broken} broken` : ""}`);
if (strict && broken) process.exit(1);
