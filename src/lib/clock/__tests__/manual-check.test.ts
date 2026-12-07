import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * The clock manual check (`scripts/clock-manual-check.mjs`, manual §14 item 2) runs with the unit tests, so CI that runs `npm test` runs it too
 * (it also runs before `npm run build`). K-ONE-3: a clock rule that cannot rot: the manual and the tests are held together here.
 */
type Check = { problems: string[]; ids: number; required: number; tested: number };
const load = async () =>
  (await import(/* @vite-ignore */ new URL("../../../../scripts/clock-manual-check.mjs", import.meta.url).href)) as {
    checkClockManual: (root?: string) => Check;
    parseManual: (text: string) => Map<string, { required: boolean }>;
  };

// Made-up IDs are built in two pieces, so the checker (which scans this file too) never sees them written out.
const NOPE = (n: number) => `K-NO${"PE"}-${n}`;

const MANUAL_REL = "docs/specs/equilibrium/clock/README.md";
const manualText = readFileSync(new URL(`../../../../${MANUAL_REL}`, import.meta.url), "utf8");

/** A scratch repo: the real manual plus the test files given. */
const scratch = (tests: Record<string, string>, manual = manualText) => {
  const root = mkdtempSync(join(tmpdir(), "clock-manual-"));
  mkdirSync(join(root, "docs/specs/equilibrium/clock"), { recursive: true });
  writeFileSync(join(root, MANUAL_REL), manual);
  for (const [rel, text] of Object.entries(tests)) {
    mkdirSync(join(root, rel, ".."), { recursive: true });
    writeFileSync(join(root, rel), text);
  }
  return root;
};

describe("clock manual check", () => {
  it("passes on this repo: every K-ID of the manual is named by a test, every K-ID in a test exists", async () => {
    const { checkClockManual } = await load();
    const r = checkClockManual();
    expect(r.problems).toEqual([]);
    expect(r.required).toBeGreaterThan(40);
  });

  it("fails when an ID of the manual is named by no test", async () => {
    const { checkClockManual } = await load();
    const root = scratch({ "src/x/__tests__/a.test.ts": "// K-GEO-1 only" });
    try {
      const r = checkClockManual(root);
      expect(r.problems.some((p) => p.startsWith("K-GEO-2 is in the manual but no test names it"))).toBe(true);
      expect(r.problems.some((p) => p.startsWith("K-GEO-1 "))).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("fails when a test names an ID the manual does not have; sub-items like K-ONE-2b fold into their line", async () => {
    const { checkClockManual } = await load();
    const root = scratch({ "e2e/tests/a.spec.ts": `// ${NOPE(3)} and K-ONE-2b` });
    try {
      const r = checkClockManual(root);
      expect(r.problems.some((p) => p.startsWith(`${NOPE(3)} is named in e2e/tests/a.spec.ts`))).toBe(true);
      expect(r.problems.some((p) => p.includes("K-ONE-2b"))).toBe(false);
      expect(r.problems.some((p) => p.startsWith("K-ONE-2 is in the manual"))).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("needs no test for IDs whose status is open or agreed concept (K-GRM-1, the premium lines)", async () => {
    const { parseManual } = await load();
    const ids = parseManual(manualText);
    expect(ids.get("K-GRM-1")?.required).toBe(false);
    for (let i = 1; i <= 10; i++) expect(ids.get(`K-PRM-${i}`)?.required, `K-PRM-${i}`).toBe(false);
    expect(ids.get("K-GEO-1")?.required).toBe(true);
    expect(ids.get("K-MAT-4")?.required).toBe(true);
  });

  it("ignores files that are not tests", async () => {
    const { checkClockManual } = await load();
    const root = scratch({ "src/components/Thing.tsx": `// ${NOPE(9)}`, "src/lib/notes.md": NOPE(8) });
    try {
      expect(checkClockManual(root).problems.some((p) => p.includes("K-NO" + "PE"))).toBe(false);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
