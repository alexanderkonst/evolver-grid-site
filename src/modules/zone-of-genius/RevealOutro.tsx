import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import RevelatoryHero from "@/components/game/RevelatoryHero";
import ModuleOutro from "@/components/game/ModuleOutro";
import MatchFlowCta from "@/components/landing/MatchFlowCta";
import { getJourneyModule } from "@/data/journeyModules";
import { useSkin } from "@/contexts/SkinContext";
import type { AppleseedData } from "./appleseedGenerator";
import { cardTalents } from "./cardTalents";
import EnterVillageButton from "./EnterVillageButton";
import NextPotentialHook from "./NextPotentialHook";

/**
 * RevealOutro (#605 A9): the sign. The Outro is a screen of its own, after the sentence, the
 * landing and the own words.
 *
 *   - The badge lands in Your House (the existing Outro: badge, where it lives, «Who will you
 *     tell … by Sunday?»). A fresh save only, as before.
 *   - Save image / Share live here now, not in the reveal card. The card below is the image.
 *   - The Outro's second 1–10 is gone: the reveal asked once.
 *   - A reveal that was not freshly saved (a guest) gets the same card, the way into the village
 *     and the Mission as the next gate, as it had before.
 *   - Celebration belongs here and nowhere earlier.
 */

const ZOG_MODULE = getJourneyModule("find-top-talent")!;

type Props = {
    appleseed: AppleseedData;
    /** True after a fresh save of a signed-in player: the Outro with the badge applies. */
    justSaved: boolean;
    onAccepted: (next: AppleseedData) => void;
};

const RevealOutro = ({ appleseed, justSaved, onAccepted }: Props) => {
    const { t } = useTranslation();
    const { skin } = useSkin();
    const dark = skin === "navy-gold" || skin === "aurum" || skin === "lunar";

    // A screen of its own: it opens at its top, not where the landing was scrolled to.
    const rootRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        rootRef.current?.scrollIntoView({ block: "start" });
    }, []);

    // The shareable image: name, sentence and talents. The shadow is private and stays in the reveal.
    const shareCard = (
        <div className="mx-auto w-full max-w-md px-1 pt-6" data-testid="outro-share-card">
            <RevelatoryHero
                type="appleseed"
                title={appleseed.vibrationalKey.name}
                tagline={t("appleseed.heroTagline")}
                actionStatement={appleseed.bullseyeSentence}
                topThreeTalents={cardTalents(appleseed.topTalentProfile)}
                darkMode={dark}
                withLockup={false}
            />
        </div>
    );

    return (
        <div ref={rootRef} data-testid="reveal-outro" className="relative z-10 pb-8 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">
            {justSaved ? (
                <ModuleOutro
                    module={ZOG_MODULE}
                    result={appleseed.vibrationalKey?.name?.replace(/[✦✧]/g, "").trim() || null}
                    hideRating
                    extra={
                        <>
                            {shareCard}
                            <NextPotentialHook appleseed={appleseed} onAccepted={onAccepted} />
                        </>
                    }
                />
            ) : (
                <>
                    <div className="px-4">{shareCard}</div>
                    <div className="pt-6">
                        <NextPotentialHook appleseed={appleseed} onAccepted={onAccepted} />
                    </div>
                    <div className="w-full max-w-3xl mx-auto px-5 pb-6">
                        <EnterVillageButton />
                    </div>
                    <MatchFlowCta step="top-talent" />
                </>
            )}
        </div>
    );
};

export default RevealOutro;
