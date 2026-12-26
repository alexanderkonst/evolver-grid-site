import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MOON_BEAT_ANSWER_HREF, moonBeatFor } from "@/lib/moonBeats";
import { moonDialNow, phaseLabel } from "@/lib/moonDial";
import { toLineLang } from "@/lib/uniquenessLine";
import { tr } from "@/lib/villageCopy";

/**
 * MoonBeat: tonight's beat of the moon call, shown when the Village moon dial is tapped (roadmap 4.3, judge FAIL #4).
 * The phase by the dial's own name, Sasha's one prompt for it, and, only at Intending, Planning and Celebrating, one
 * door to Equilibrium, where the answer is kept (Moon Focus, the three strategies, the cycle journal). Beats 3–7 are
 * offered and never nag. No count, no streak, no badge.
 */
export const MoonBeat = ({ now }: { now?: number }) => {
  const { t, i18n } = useTranslation();
  const lang = toLineLang(i18n?.resolvedLanguage);
  const { sector } = moonDialNow(now ?? Date.now());
  const beat = moonBeatFor(sector.name);
  return (
    <span className="vl-beat" data-beat-phase={sector.name} data-beat-asks={beat.asks ? "true" : "false"}>
      <span className="vl-beat__phase">{phaseLabel(sector, t)}</span>
      <span className="vl-beat__prompt">{beat.prompt[lang]}</span>
      {beat.asks ? (
        <Link className="vl-beat__go" to={MOON_BEAT_ANSWER_HREF}>
          {tr(t, "village.dial.beatAnswer", "Answer in Equilibrium")} <span aria-hidden="true">→</span>
        </Link>
      ) : null}
    </span>
  );
};

export default MoonBeat;
