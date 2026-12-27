import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import ErrorBoundary from "@/components/ErrorBoundary";
import { getVillagePlace, sceneObjectPosition } from "@/data/villagePlaces";

/**
 * Town Hall · Hall of Fame (row 32, slice 3; docs/tasks/R32.md).
 * The Hall is open to everyone. It stays honest until players choose to share their shifts.
 */
const TOWN_HALL_PLACE = getVillagePlace("town-hall")!;

export const TownHallHall = () => {
  const { t } = useTranslation();
  const title = t("townHall.title");

  useEffect(() => {
    document.title = `${title} · FindYourTopTalent`;
  }, [title]);

  return (
    <section className="mx-auto w-full max-w-2xl py-4 sm:py-8" aria-labelledby="town-hall-title" data-testid="town-hall">
      <Link
        className="inline-flex min-h-[44px] items-center text-sm underline-offset-4 hover:underline"
        to="/village"
        data-testid="town-hall-back"
      >
        {t("village.backVillage")}
      </Link>

      <img
        src={TOWN_HALL_PLACE.image}
        alt={t("townHall.heroAlt")}
        className="mt-4 aspect-[16/9] w-full rounded-3xl object-cover"
        style={{ objectPosition: sceneObjectPosition(TOWN_HALL_PLACE) }}
        decoding="async"
      />

      <div className="liquid-glass mt-4 rounded-3xl p-6 sm:p-10">
        <span
          className="inline-flex rounded-full border border-white/20 px-3 py-1 text-xs font-medium tracking-wide"
          data-testid="town-hall-opt-in"
        >
          {t("townHall.optIn")}
        </span>
        <h1 id="town-hall-title" className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-xl text-muted-foreground sm:text-2xl">{t("townHall.subtitle")}</p>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg" data-testid="town-hall-empty">
          {t("townHall.empty")}
        </p>
        <div className="mt-8 border-t border-white/15 pt-6">
          <Link
            className="liquid-glass-strong inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2 text-sm font-medium"
            to="/village"
            data-testid="town-hall-next"
          >
            {t("townHall.backToVillage")}
          </Link>
        </div>
      </div>
    </section>
  );
};

const TownHall = () => (
  <GameShellV2>
    <ErrorBoundary>
      <div className="p-4 sm:p-6 lg:p-8">
        <TownHallHall />
      </div>
    </ErrorBoundary>
  </GameShellV2>
);

export default TownHall;
