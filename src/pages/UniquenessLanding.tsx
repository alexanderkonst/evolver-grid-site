import NamedBenefitLanding from "./NamedBenefitLanding";
import { useTranslation } from "react-i18next";

/**
 * /uniqueness (A): your uniqueness, named in one sentence. Myth object: the Grail.
 * One next step: the free mini-training at /grow/uniqueness. Step two of the pair: /unique-business.
 * Hero: the Uniqueness app icon (public/apps/icons/uniqueness-lunar.png, the lunar register of
 * this page). No grail image exists in public/ yet; the myth lives in the copy.
 */
export default function UniquenessLanding() {
  const { t } = useTranslation();
  return (
    <NamedBenefitLanding
      ns="uniquenessLanding"
      path="/uniqueness"
      ctaTo="/grow/uniqueness"
      pairTo="/unique-business"
      hero={<img src="/apps/icons/uniqueness-lunar.png" alt={t("uniquenessLanding.hero.imageAlt")} width={260} height={260} />}
    />
  );
}
