import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DIAL_SECTORS } from "@/lib/moonDial";
import { PHASE_VERB, PHASE_VERBS_VERSION, phaseVerbByIndex, phaseVerbText } from "@/lib/phaseVerbs";
import { PHASE_PLAN } from "@/modules/equilibrium/phasePlan";

// K-ENG-9 (docs/specs/equilibrium/clock/phase_verbs.md): the phase verbs, one source.
const locale = (lng: string) => JSON.parse(readFileSync(new URL(`../../locales/${lng}/common.json`, import.meta.url), "utf8")).village.clock;

describe("phase verbs v1.0 (K-ENG-9)", () => {
  it("is version 1.0", () => {
    expect(PHASE_VERBS_VERSION).toBe("1.0");
  });

  it("has eight verbs, in cycle order notice → note → release → receive → see → equip → reap → thank", () => {
    expect(Object.keys(PHASE_VERB)).toEqual(PHASE_PLAN.map((p) => p.name));
    expect(PHASE_PLAN.map((p) => PHASE_VERB[p.name])).toEqual(["notice", "note", "release", "receive", "see", "equip", "reap", "thank"]);
  });

  it("reads by the engine's segmentIndex (New Moon = 0): the spec table", () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7].map(phaseVerbByIndex)).toEqual(["release", "receive", "see", "equip", "reap", "thank", "notice", "note"]);
  });

  it("every dial sector carries its verb from the constant", () => {
    expect(DIAL_SECTORS.map((s) => s.verb)).toEqual(PHASE_PLAN.map((p) => PHASE_VERB[p.name]));
  });

  it("the locale tables use the engine indexing: en equals the constant, ru and es are the spec's", () => {
    const verbs = (lng: string) => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => locale(lng).moonVerb[String(i)]);
    expect(verbs("en")).toEqual([0, 1, 2, 3, 4, 5, 6, 7].map(phaseVerbByIndex));
    expect(verbs("ru")).toEqual(["отпускай", "принимай", "смотри", "снаряжайся", "пожинай", "благодари", "замечай", "записывай"]);
    expect(verbs("es")).toEqual(["suelta", "recibe", "mira", "equípate", "cosecha", "agradece", "nota", "anota"]);
  });

  it("phaseVerbText: the locale word when there is one, else the English", () => {
    expect(phaseVerbText(3)).toBe("equip");
    const ru = ((key: string, o?: { defaultValue?: string }) => (key === "village.clock.moonVerb.3" ? "снаряжайся" : o?.defaultValue)) as never;
    expect(phaseVerbText(3, ru)).toBe("снаряжайся");
    expect(phaseVerbText(4, ru)).toBe("reap");
  });
});
