import NamedBenefitLanding from "./NamedBenefitLanding";
import ExcaliburStone from "@/components/excalibur/ExcaliburStone";
import type { StoneView } from "@/lib/excaliburSignals";
import { useTranslation } from "react-i18next";

/**
 * /unique-business (B): your unique business in one sentence = pulling Excalibur.
 * One next step: the Excalibur rite at /game/stone (unchanged). Step one of the pair: /uniqueness.
 * Hero: the rite's own stone with the sword in it (ExcaliburStone, whole, no signals).
 */
const WHOLE: StoneView = { state: "whole", cracks: 0, logged: 0, open: { A: false, B: false, C: false, D: false } };

export default function UniqueBusinessLanding() {
  const { t } = useTranslation();
  return (
    <NamedBenefitLanding
      ns="uniqueBusinessLanding"
      path="/unique-business"
      ctaTo="/game/stone"
      pairTo="/uniqueness"
      hero={<ExcaliburStone view={WHOLE} alt={t("uniqueBusinessLanding.hero.imageAlt")} />}
    />
  );
}
