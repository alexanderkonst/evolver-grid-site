import { useEffect, useId, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GuestSaveCard from "@/components/game/GuestSaveCard";
import ModuleIntro from "@/components/game/ModuleIntro";
import ModuleOutro from "@/components/game/ModuleOutro";
import ReadyForFmf from "@/components/game/ReadyForFmf";
import { JOURNEY_ITEM_COMPLETED_EVENT } from "@/data/journeySequence";
import { isGuestStep } from "@/lib/guestModule";
import {
  RATING_MAX,
  RATING_MIN,
  getJourneyModule,
  isQuestStep,
  moduleText,
  questDidItText,
  questLinkText,
  questTaskText,
  type JourneyModuleDef,
} from "@/data/journeyModules";
import { useJourneyVictory } from "@/hooks/useJourneyVictory";
import { useSessionUserId } from "@/hooks/useSessionUserId";
import { questRoute } from "@/lib/questBoard";
import { tr } from "@/lib/villageCopy";
import "./ModuleForm.css";

/**
 * QuestModule — a real-world quest of the Quest Board as a Journey module (WP-11, J8–J12).
 * J8 is the readiness rite (ReadyForFmf): «Yes» takes the place of «I did it».
 * Design: docs/02-strategy/game_of_being_you.md §14.2, §14.4, §14.8 row WP-11, §14.12.
 *
 *   ModuleIntro (one button) → the task in the world → «I did it» → ModuleOutro → /village
 *
 * The task happens outside the game. «I did it» is the player's own word, and it is recorded
 * as their victory: one row in `journey_victories` (the player's own, RLS), written with the
 * 1–10 «How much did this resonate?» they pick at that moment. The Outro then shows the badge,
 * the real choice and the way back. `sales_events` is never written from here: a first sale is
 * a self-report (§14.2 J12), checkout data comes later.
 *
 * A guest can read the board, the Intro and the task. Recording a victory needs a save file,
 * so «I did it» asks for the account right there (`GuestSaveCard`, the Reception «Save your
 * character» pattern) and the magic link returns to the task.
 *
 * A quest already recorded opens straight on its Outro.
 */

type Stage = "pending" | "intro" | "task" | "outro";

const RATINGS = Array.from({ length: RATING_MAX - RATING_MIN + 1 }, (_, i) => RATING_MIN + i);

type TaskProps = {
  module: JourneyModuleDef;
  onRecorded: () => void;
};

const QuestTask = ({ module, onRecorded }: TaskProps) => {
  const { t } = useTranslation();
  const userId = useSessionUserId();
  const victory = useJourneyVictory(module.id);
  const labelId = useId();
  const [said, setSaid] = useState(false);
  const [pending, setPending] = useState<number | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const quest = module.quest;
  // A guest-playable step (J8) records in this browser; every other quest needs the account.
  const guest = userId === null && !isGuestStep(module.id);

  const record = async (value: number) => {
    if (pending !== null) return;
    setPending(value);
    setNote(null);
    const res = await victory.rate(value);
    setPending(null);
    if (res.ok === false) {
      setNote(res.message);
      return;
    }
    // The seam: the save re-reads, so the village sees the victory (Town Hall) without a reload.
    window.dispatchEvent(new CustomEvent(JOURNEY_ITEM_COMPLETED_EVENT, { detail: { id: module.id } }));
    onRecorded();
  };

  return (
    <section className="mf mf--outro" aria-label={moduleText(module, "headline", t)}>
      <Link className="mf__back" to="/game/journey">
        {tr(t, "village.quest.backBoard", "← Quest Board")}
      </Link>
      <div className="mf__stage" data-place-state="open">
        <p className="mf__eyebrow">
          {moduleText(module, "eyebrow", t)}
          {quest ? ` · ${quest.journey}` : ""}
        </p>
        <h1 className="mf__headline">{moduleText(module, "headline", t)}</h1>
        <p className="mf__silhouette">{questTaskText(module, t)}</p>
        {quest?.link ? (
          <p className="mf__fact">
            {/^https?:\/\//.test(quest.link.to) ? (
              <a href={quest.link.to} target="_blank" rel="noopener noreferrer">
                {questLinkText(module, t)} <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link to={quest.link.to}>{questLinkText(module, t)}</Link>
            )}
          </p>
        ) : null}

        {said && guest ? (
          <GuestSaveCard next={`${questRoute(module.id)}?step=task`} />
        ) : said ? (
          <fieldset className="mf__rate" aria-describedby={note ? `${labelId}-note` : undefined}>
            <legend className="mf__rate-q" id={labelId}>
              {t("village.quest.rateQ", {
                min: RATING_MIN,
                max: RATING_MAX,
                defaultValue: "How much did this resonate, {{min}}–{{max}}? Tap a number to record it.",
              })}
            </legend>
            <div className="mf__rate-row" role="group" aria-labelledby={labelId}>
              {RATINGS.map((n) => (
                <button
                  key={n}
                  type="button"
                  className="mf__rate-btn"
                  aria-label={t("village.quest.rateOf", { n, max: RATING_MAX, defaultValue: "{{n}} of {{max}}" })}
                  aria-pressed={pending === n}
                  disabled={pending !== null}
                  onClick={() => record(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="mf__rate-note" id={`${labelId}-note`} role="status">
              {note}
            </p>
          </fieldset>
        ) : quest?.readiness ? (
          <ReadyForFmf yesLabel={questDidItText(module, t)} onYes={() => setSaid(true)} />
        ) : (
          <button type="button" className="mf__go" disabled={userId === undefined} onClick={() => setSaid(true)}>
            {questDidItText(module, t) || tr(t, "village.quest.didIt", "I did it")} <span aria-hidden="true">→</span>
          </button>
        )}
      </div>
    </section>
  );
};

const QuestFlow = ({ module }: { module: JourneyModuleDef }) => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const victory = useJourneyVictory(module.id);
  const userId = useSessionUserId();
  const { t } = useTranslation();
  const [stage, setStage] = useState<Stage>("pending");

  // Decide once, when the saved victory (if any) has been read.
  useEffect(() => {
    if (stage !== "pending" || victory.loading) return;
    if (victory.rating !== null) setStage("outro");
    else setStage(params.get("step") === "task" ? "task" : "intro");
  }, [stage, victory.loading, victory.rating, params]);

  if (stage === "pending") return null;
  if (stage === "intro") return <ModuleIntro module={module} onStart={() => setStage("task")} />;
  if (stage === "task") {
    return (
      <QuestTask
        module={module}
        onRecorded={() => {
          setStage("outro");
          // Drop «?step=task» from the address: a reload now lands on the Outro.
          navigate(questRoute(module.id), { replace: true });
        }}
      />
    );
  }
  // J8: «Yes» opens FMF whether or not the player has an account. The account is offered after, not before.
  const readiness = !!module.quest?.readiness;
  const offerSave = userId === null && isGuestStep(module.id);
  const extra =
    readiness || offerSave ? (
      <>
        {readiness ? (
          <p className="mf__fact" data-testid="j8-next-fmf">
            <Link to={questRoute("mastermind")}>{tr(t, "village.module.webinar.outro.nextLink", "Open the Live Room")} →</Link>
          </p>
        ) : null}
        {offerSave ? <GuestSaveCard next={questRoute(module.id)} /> : null}
      </>
    ) : undefined;
  return <ModuleOutro module={module} extra={extra} />;
};

const QuestModule = () => {
  const { questId } = useParams();
  const module = isQuestStep(questId) ? getJourneyModule(questId) : undefined;
  if (!module) return <Navigate to="/game/journey" replace />;
  return <QuestFlow key={module.id} module={module} />;
};

export default QuestModule;
