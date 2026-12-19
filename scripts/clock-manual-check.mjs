#!/usr/bin/env node
/**
 * Clock manual check (clock manual §14, item 2; K-ID discipline).
 *
 *   node scripts/clock-manual-check.mjs
 *
 * Law: docs/specs/equilibrium/clock/README.md. Its lines carry stable IDs (`K-WHY-1`, `K-GEO-5`, …). This script keeps the manual and the tests
 * in step, and fails (exit 1) when:
 *   1. an ID of the manual is named by no test (a test title or a comment in a test file), or
 *   2. a test names a `K-…` ID that the manual does not have.
 * An ID whose status is «open», «agreed concept», «draft» or «to build / not built» needs no test (§11 premium lines, K-GRM-1 while O-1 is open).
 * Sub-items such as `K-ONE-2b` belong to their line (`K-ONE-2`).
 *
 * Tests are the Vitest files (the `__tests__` folders and `*.test.ts(x)` files under `src`) and the Playwright specs (`e2e/tests/*.spec.ts`).
 * Wired into `npm run build` (prebuild) and into `npm test` (src/lib/clock/__tests__/manual-check.test.ts) so CI runs it.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const MANUAL = "docs/specs/equilibrium/clock/README.md";
const ID = /\bK-[A-Z][A-Z0-9]*-\d+/g;
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "artifacts", "build", "coverage"]);

const walk = (dir, out = []) => {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
};

/** Test files: Vitest (`__tests__`, `.test.`) under `src/`, Playwright specs under `e2e/tests/`. */
const isTestFile = (rel) =>
  /\.(ts|tsx|js|jsx|mjs)$/.test(rel) &&
  ((rel.startsWith("src/") && (/\/__tests__\//.test(rel) || /\.test\.[jt]sx?$/.test(rel))) || (rel.startsWith("e2e/tests/") && /\.spec\.ts$/.test(rel)));

/** The manual's lines: `{ id, line, required }`. A line starts with `- K-XXX-n`; the §11 premium lines carry several IDs each. */
export const parseManual = (text) => {
  const ids = new Map();
  let agreedConcept = false;
  for (const line of text.split("\n")) {
    if (/^## /.test(line)) agreedConcept = /agreed concept/i.test(line);
    const head = /^- (K-[A-Z][A-Z0-9]*-\d+)\b/.exec(line);
    if (!head) continue;
    const found = agreedConcept ? [...new Set(line.match(ID) ?? [])] : [head[1]];
    // «open» (Sasha decides) and «agreed concept» lines need no test: the status closes the line, or `Open: O-n` names the decision
    const trimmed = line.trim();
    const open = /Open: O-\d+\.?$/.test(trimmed) || /\bopen\.?$/i.test(trimmed) || /\bagreed concept\b[^.]*\.?$/i.test(trimmed) ||
      /\b(draft|not built|to build)\b[^.]*\.?$/i.test(trimmed); // not built yet: K-ENG-9 (until its PR), K-ENG-10, K-ENG-11
    for (const id of found) ids.set(id, { line: line.slice(0, 90), required: !(agreedConcept || open) });
  }
  return ids;
};

/** Every `K-…` ID a test file names (title or comment), sub-items folded into their line (`K-ONE-2b` → `K-ONE-2`). */
export const namedByTests = (root = ROOT) => {
  const named = new Map(); // id -> Set(file)
  const raw = new Map(); // as written -> Set(file)
  for (const full of walk(root)) {
    const rel = relative(root, full).split("\\").join("/");
    if (!isTestFile(rel)) continue;
    const text = readFileSync(full, "utf8");
    for (const m of text.matchAll(/\bK-[A-Z][A-Z0-9]*-\d+[a-z]?\b/g)) {
      const written = m[0];
      const id = written.replace(/[a-z]$/, "");
      (named.get(id) ?? named.set(id, new Set()).get(id)).add(rel);
      (raw.get(written) ?? raw.set(written, new Set()).get(written)).add(rel);
    }
  }
  return { named, raw };
};

export const checkClockManual = (root = ROOT) => {
  const manual = parseManual(readFileSync(join(root, MANUAL), "utf8"));
  const { named } = namedByTests(root);
  const problems = [];
  for (const [id, info] of manual) {
    if (info.required && !named.has(id)) problems.push(`${id} is in the manual but no test names it (${info.line.trim()}…)`);
  }
  for (const [id, files] of named) {
    if (!manual.has(id)) problems.push(`${id} is named in ${[...files].join(", ")} but the manual has no such line`);
  }
  const required = [...manual.values()].filter((v) => v.required).length;
  return { problems, ids: manual.size, required, tested: [...manual.keys()].filter((id) => named.has(id)).length };
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { problems, ids, required, tested } = checkClockManual();
  if (problems.length) {
    console.error(`clock-manual-check: ${problems.length} problem(s)`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  console.log(`clock-manual-check: ok (${ids} IDs in the manual, ${required} need a test, ${tested} are named by tests)`);
}
