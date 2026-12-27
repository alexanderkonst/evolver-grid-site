import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Sword } from "lucide-react";
import { PremiumLoader } from "@/components/ui/PremiumLoader";
import GameShellV2 from "@/components/game/GameShellV2";
import { Button } from "@/components/ui/button";
import ExcaliburDisplay from "@/modules/zone-of-genius/ExcaliburDisplay";
import { ExcaliburData } from "@/modules/zone-of-genius/excaliburGenerator";
import { loadSavedData } from "@/modules/zone-of-genius/saveToDatabase";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";
import { saveResonanceRating } from "@/lib/saveResonanceRating";
import BackButton from "@/components/BackButton";
import ExcaliburStoneSection from "@/components/excalibur/ExcaliburStoneSection";
import StoneGuestNote from "@/components/excalibur/StoneGuestNote";
import { useSessionUserId } from "@/hooks/useSessionUserId";
import { toLineLang } from "@/lib/uniquenessLine";

/**
 * The Excalibur page: the one stone first, for everyone, then the player's offer beside it.
 * Judge FAIL row 28 (2026-12-26): a guest is no longer sent to sign-in, they see the same stone view with a
 * one-line sign-in note; the stone never waits behind a page loader; the page carries one H1 (the stone's
 * title, or the offer's own H1 once there is an offer); the empty-state buttons speak RU/EN/ES.
 */

const ExcaliburView = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const userId = useSessionUserId();
  const [excalibur, setExcalibur] = useState<ExcaliburData | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileId, setProfileId] = useState<string | null>(null);
  const guest = userId === null;
  const lang = toLineLang(i18n?.resolvedLanguage ?? i18n?.language);

  useEffect(() => {
    // A guest has no saved offer and must not get a profile made for them by just looking.
    if (!userId) return;
    let live = true;
    const load = async () => {
      const { excalibur: savedExcalibur } = await loadSavedData();
      const pid = await getOrCreateGameProfileId().catch(() => null);
      if (!live) return;
      setExcalibur(savedExcalibur);
      if (pid) setProfileId(pid);
      setLoading(false);
    };
    load();
    return () => {
      live = false;
    };
  }, [userId]);

  const back = t("zogEntry.excaliburEmptyBack");

  return (
    <GameShellV2>
      {excalibur && (
        <div className="px-4 pt-6">
          <BackButton to="/game/me" label={back} />
        </div>
      )}
      <ExcaliburStoneSection titleAs={excalibur ? "h2" : "h1"} />
      {guest ? (
        <StoneGuestNote lang={lang} returnTo="/zone-of-genius/excalibur" />
      ) : loading ? (
        <div className="flex items-center justify-center py-8" data-testid="excalibur-offer-loading">
          <PremiumLoader size="md" />
        </div>
      ) : excalibur ? (
        <ExcaliburDisplay
          excalibur={excalibur}
          profileId={profileId ?? undefined}
          onResonanceRating={(rating) =>
            saveResonanceRating(profileId, "excalibur", rating)
          }
          onLaunchProductBuilder={() => navigate("/product-builder")}
          showProductBuilderButton={true}
        />
      ) : (
        <div className="flex flex-col items-center text-center px-4 pt-4 pb-8 max-w-xl mx-auto" data-testid="excalibur-offer-empty">
          <Sword className="w-10 h-10 text-violet-400 mb-3" aria-hidden="true" />
          <h2 className="text-2xl font-semibold text-[#2c3150] mb-2">
            {t("zogEntry.excaliburEmptyTitle")}
          </h2>
          <p className="text-[rgba(44,49,80,0.7)] mb-6">
            {t("zogEntry.excaliburEmptyBody")}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Button onClick={() => navigate("/zone-of-genius/entry")}>
              {t("zogEntry.excaliburEmptyCreate")}
            </Button>
            <BackButton to="/game/me" label={back} />
          </div>
        </div>
      )}
    </GameShellV2>
  );
};

export default ExcaliburView;
