import type { TFunction } from "i18next";
import { phaseByLunarIndex, type EqPhaseName } from "@/modules/equilibrium/phasePlan";
import { tr } from "@/lib/villageCopy";

/**
 * Clock · Phase Verbs (clock manual K-ENG-9). Spec and single source of truth:
 * docs/specs/equilibrium/clock/phase_verbs.md.
 *
 * Beside each one-word moon energy (`PHASE_LABEL` in moonDial.ts) sits one soft imperative verb: what you do in
 * that phase. This file is the ONLY place the English verbs live in code. ru / es live in the locale tables
 * (`village.clock.moonVerb.<engine index>`, next to `village.clock.moonWord.<engine index>`).
 * Day-of-week energies have no verbs in v1.0.
 */
export const PHASE_VERBS_VERSION = "1.0";

/** The verbs, keyed by the stored phase names (same keys as `PHASE_LABEL`). Insertion order = Sasha's cycle order. */
export const PHASE_VERB: Record<EqPhaseName, string> = {
  Planning: "notice", // shown as «Intending»
  Planting: "note", // shown as «Planning»
  Clearing: "release",
  Gathering: "receive", // shown as «Resourcing»
  Seeing: "see", // shown as «Clarifying»
  Leading: "equip", // shown as «Prepping»
  Harvesting: "reap",
  Celebrating: "thank",
};

/** The English verb for the engine's `segmentIndex` (New Moon = 0), e.g. 0 → «release», 6 → «notice». */
export const phaseVerbByIndex = (segmentIndex: number): string => PHASE_VERB[phaseByLunarIndex(segmentIndex).name];

/** The verb in the reader's language: `village.clock.moonVerb.<segmentIndex>`, English where missing or without `t`. */
export const phaseVerbText = (segmentIndex: number, t?: TFunction): string =>
  tr(t, `village.clock.moonVerb.${segmentIndex}`, phaseVerbByIndex(segmentIndex));
