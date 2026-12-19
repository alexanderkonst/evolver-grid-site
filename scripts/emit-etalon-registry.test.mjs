import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const emitter = fileURLToPath(new URL("./emit-etalon-registry.mjs", import.meta.url));

describe("Etalon registry routing", () => {
  it.each([
    ['when: "Scalar task"', "Scalar task", ""],
    ['when:\n  - task: "List task"\n    at: "#details More"', "List task", "#details"],
    ['when:\n  task: "Single task"', "Single task", ""],
    ["", null, ""],
  ])("emits routes for %s without changing the card", (when, task, anchor) => {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "etalon-registry-"));
    try {
      const dir = path.join(cwd, "docs/templates");
      fs.mkdirSync(dir, { recursive: true });
      const card = `---\nprotocol: etalon/v1\nid: sample\nparent: sample\nbutton: Sample result\nversion: 1.0.0\n${when}\n---\n`;
      fs.writeFileSync(path.join(dir, "sample.md"), card);
      for (const file of ["template-router.md", "README.md"]) {
        fs.writeFileSync(path.join(dir, file), "Before\n<!-- etalons:begin -->\n<!-- etalons:end -->\nAfter\n");
      }
      execFileSync(process.execPath, [emitter], { cwd, encoding: "utf8" });
      const router = fs.readFileSync(path.join(dir, "template-router.md"), "utf8");
      if (task) expect(router).toContain(`| ${task} | [sample.md](./sample.md${anchor})`);
      else expect(router).not.toContain("[sample.md]");
      expect(router).toContain("Before\n");
      expect(router).toContain("\nAfter\n");
      expect(fs.readFileSync(path.join(dir, "sample.md"), "utf8")).toBe(card);
      expect(JSON.parse(fs.readFileSync(path.join(cwd, "public/etalons.json"), "utf8")).count).toBe(1);
    } finally {
      fs.rmSync(cwd, { recursive: true, force: true });
    }
  });
});