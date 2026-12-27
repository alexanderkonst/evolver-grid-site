import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import ErrorBoundary from "@/components/ErrorBoundary";

/**
 * Town Hall · Hall of Fame (row 32, slice 1; docs/tasks/R32.md). Code only: no art, no map pin (slice 2).
 *
 * Hall of Fame v0 lists the ACCEPTED shifts of the shifts register (docs/02-strategy/shifts-register-2026-12.md,
 * Register A), opt-in only, newest first. Each entry reads in rule 11 form (Когда · Было: мог · Стало: могу) and
 * carries no personal data beyond a chosen display name.
 *
 * `/village/town-hall` is already the Town Hall place (pin, rooms pane, lock rule), so this page lives under it,
 * at `/village/town-hall/hall-of-fame`: spaces nest under buildings (game_multiplayer.md §9).
 */
export const HALL_OF_FAME_PATH = "/village/town-hall/hall-of-fame";

export type HallOfFameEntry = {
  /** Register A row; the wording lives in `townHall.seed.<id>.{when,was,now}` in the locale files. */
  id: string;
  /** Date and time of the judge's PASS (judge-verdicts.md), the sort key. */
  acceptedAt: string;
  /** The one name shown with the shift: the person's own choice, never an account or an email. */
  displayName: string;
  /** Shown only when true. Nothing enters the Hall without it. */
  optIn: boolean;
};

/**
 * Seed: every judged-PASS row of Register A (shifts-register-2026-12.md §3), 2026-12-22. These are the project's own
 * shifts, so the display name is the register's author. Players' own entries replace this list when they exist.
 */
export const hallOfFameSeed: HallOfFameEntry[] = [
  ["16", "2026-12-21T19:50:00-07:00"],
  ["1", "2026-12-21T01:35:00-07:00"],
  ["27", "2026-12-20T23:20:00-07:00"],
  ["22", "2026-12-20T18:10:00-07:00"],
  ["25", "2026-12-20T10:45:00-07:00"],
  ["6", "2026-12-20T05:10:00-07:00"],
  ["8", "2026-12-20T02:35:00-07:00"],
  ["4b", "2026-12-20T01:20:00-07:00"],
  ["14", "2026-12-19T22:05:00-07:00"],
  ["20", "2026-12-19T20:50:00-07:00"],
  ["21", "2026-12-19T19:28:00-07:00"],
  ["17", "2026-12-19T17:40:00-07:00"],
  ["2c", "2026-12-19T16:30:00-07:00"],
].map(([id, acceptedAt]) => ({ id, acceptedAt, displayName: "Evolver", optIn: true }));

/** Opted-in entries only, newest first. */
export const visibleEntries = (entries: HallOfFameEntry[]): HallOfFameEntry[] =>
  entries
    .filter((e) => e.optIn)
    .sort((a, b) => Date.parse(b.acceptedAt) - Date.parse(a.acceptedAt));

export const TownHallHall = ({ entries = hallOfFameSeed }: { entries?: HallOfFameEntry[] }) => {
  const { t } = useTranslation();
  const shown = visibleEntries(entries);
  const title = t("townHall.title");

  useEffect(() => {
    document.title = `${title} · FindYourTopTalent`;
  }, [title]);

  return (
    <section className="mx-auto w-full max-w-2xl" aria-labelledby="town-hall-title" data-testid="town-hall">
      <Link className="inline-block min-h-[44px] py-3 text-sm underline-offset-4 hover:underline" to="/village">
        {t("village.backVillage")}
      </Link>
      <h1 id="town-hall-title" className="mt-2 text-2xl font-semibold leading-tight sm:text-3xl">
        {title}
      </h1>
      <p className="mt-3 text-base text-muted-foreground">{t("townHall.intro")}</p>

      {shown.length === 0 ? (
        <p className="mt-8" data-testid="town-hall-empty">
          {t("townHall.empty")}
        </p>
      ) : (
        <ul className="mt-8 space-y-6" aria-label={t("townHall.listAria")} data-testid="town-hall-list">
          {shown.map((e) => (
            <li key={e.id} className="border-b pb-6" data-testid="town-hall-entry" data-entry={e.id}>
              <p>
                <span className="font-semibold">{t("townHall.when")}</span> {t(`townHall.seed.${e.id}.when`)}
              </p>
              <p className="mt-1">
                <span className="font-semibold">{t("townHall.was")}</span> {t(`townHall.seed.${e.id}.was`)}
              </p>
              <p className="mt-1">
                <span className="font-semibold">{t("townHall.now")}</span> {t(`townHall.seed.${e.id}.now`)}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                {t("townHall.shownAs", { name: e.displayName })} ·{" "}
                <time dateTime={e.acceptedAt}>{t("townHall.accepted", { date: e.acceptedAt.slice(0, 10) })}</time> ·{" "}
                {t("townHall.row", { row: e.id })}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const TownHall = () => (
  <GameShellV2>
    <ErrorBoundary>
      <div className="p-4 lg:p-8">
        <TownHallHall />
      </div>
    </ErrorBoundary>
  </GameShellV2>
);

export default TownHall;
