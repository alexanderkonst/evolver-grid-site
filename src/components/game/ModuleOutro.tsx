import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLeave } from "@/lib/motion";
import LeaveParticle from "@/components/game/LeaveParticle";
import NameTodaysAct from "@/components/game/NameTodaysAct";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { useJourneyVictory } from "@/hooks/useJourneyVictory";
import { useModuleChoice } from "@/hooks/useModuleChoice";
import { markParticleInvite, useVillageParticles } from "@/hooks/useVillageParticles";
import { RATING_MAX, RATING_MIN, moduleResultText, outroText, type JourneyModuleDef } from "@/data/journeyModules";
import { tr } from "@/lib/villageCopy";
import { CHOICE_MAX, choiceDate, getJourneyChoice } from "@/data/journeyChoices";
import "./ModuleForm.css";

/**
 * ModuleOutro — the After screen of a Journey module (WP-5, WP-19).
 * Design: docs/02-strategy/game_of_being_you.md §14.4, §14.12, §15.5.
 *
 * A stable screen, never a toast: it stays until the player presses the one button.
 *
 *   «Done · …» eyebrow · the badge (the result IS the badge: the player's own words in a
 *   frame, and below them the player's decision with its date) · where it lives (Home)
 *   · what opened · the real choice (one plain question, the player's own words) ·
 *   «How much did this resonate, 1–10?» · ONE button, «Back to the village» → /village.
 *
 * The real choice (WP-19) goes to `module_choices` (one per player per step), private to the
 * player. It never blocks the button. While that table does not exist, or for a guest, the
 * choice is simply absent and the rest is the same. The prompts live in
 * src/data/journeyChoices.ts.
 *
 * The 1–10 answer goes to `journey_victories` (one per player per step). While that table
 * does not exist, or for a guest, the rating row is simply absent and the rest is the same.
 * After the button, WP-17's LeaveParticle sits quietly beside the way back; it renders
 * nothing when it cannot be used.
 *
 * `result` is the fresh result when the module has it in hand (a just-typed mission); it
 * wins over what the save says, which may not have caught up yet.
 *
 * #639: the words are read through i18n (`village.outro.*` for the shared labels,
 * `village.module.<id>.outro.*` for a module's own lines), English as the fallback. The 1–10
 * scale stays on screen after an answer, with the answer marked. «This is my choice» says why
 * it is off. A screen taller than the window shows a «More below» cue until the way back is in
 * view. A long result (a mission sentence) is set smaller and in a wider frame.
 *
 * Motion (WP-15, src/lib/motion.ts): the screen fades in, then the badge fills with colour
 * (§14.11, the «what opened» beat) and the facts follow; «Back to the village» fades the
 * screen out before the village fades in. Reduced motion: all of it is an instant change.
 */

type Props = {
  module: JourneyModuleDef;
  result?: string | null;
  className?: string;
  /**
   * #605: a module whose own screen already asked «how does this land?» (the Top Talent reveal)
   * hides this second 1–10, so there is one rating, written to one table.
   */
  hideRating?: boolean;
  /** #605 A9: content placed between the choice and the way back (Save image / Share). */
  extra?: ReactNode;
};

const RATINGS = Array.from({ length: RATING_MAX - RATING_MIN + 1 }, (_, i) => RATING_MIN + i);

/** A result longer than this is a sentence, not a name: set it smaller, in a wider frame. */
const LONG_RESULT = 80;

const ModuleOutro = ({ module, result, className, hideRating = false, extra }: Props) => {
  const { t } = useTranslation();
  const sheet = useCharacterSheet();
  const victory = useJourneyVictory(module.id);
  const particles = useVillageParticles(module.place);
  const prompt = getJourneyChoice(module.id);
  const decision = useModuleChoice(prompt ? module.id : null);
  const labelId = useId();
  const navigate = useNavigate();
  const { leaving, leave } = useLeave("fast");
  const [pending, setPending] = useState<number | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [choiceNote, setChoiceNote] = useState<string | null>(null);
  // The one button (the way back) and whether it is out of view: then a «More below» cue shows.
  const goRef = useRef<HTMLAnchorElement>(null);
  const [moreBelow, setMoreBelow] = useState(false);

  // If the particle prompt is skipped here, the place screen offers it once more.
  useEffect(() => {
    markParticleInvite(module.place);
  }, [module.place]);

  useEffect(() => {
    const el = goRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setMoreBelow(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const scrollToGo = () => {
    const reduce = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    goRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  };

  const shown = result?.trim() || moduleResultText(module.id, sheet) || outroText(module, "fallbackResult", t);
  const long = shown.length > LONG_RESULT;
  const badgeName = outroText(module, "badge", t);
  const doneText = outroText(module, "done", t);

  const rate = async (value: number) => {
    if (pending !== null) return;
    setPending(value);
    setNote(null);
    const res = await victory.rate(value);
    setPending(null);
    if (res.ok === false) setNote(res.message);
  };

  const decide = async (e: FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setChoiceNote(null);
    const res = await decision.choose(draft);
    setSaving(false);
    if (res.ok === false) setChoiceNote(res.message);
  };

  const showRating = !hideRating && victory.available && victory.signedIn && !victory.loading;
  const showChoice = !!prompt && decision.available && decision.signedIn && !decision.loading;

  return (
    <section className={`mf mf--outro${leaving ? " is-leaving" : ""}${className ? ` ${className}` : ""}`} aria-label={doneText}>
      <div className="mf__stage" data-place-state="done">
        <p className="mf__eyebrow">{doneText}</p>

        <figure
          className={`mf__badge${long ? " mf__badge--long" : ""}`}
          aria-label={String(t("village.outro.badgeLabel", { name: badgeName, defaultValue: "Badge: {{name}}" }))}
        >
          <figcaption className="mf__badge-name">{badgeName}</figcaption>
          <h2 className={`mf__result${long ? " mf__result--long" : ""}`}>{shown}</h2>
          {decision.choice ? (
            <p className="mf__badge-choice">
              <span className="mf__badge-choice-text">{decision.choice.choice_text}</span>
              <time className="mf__badge-date" dateTime={decision.choice.created_at}>
                {choiceDate(decision.choice.created_at)}
              </time>
            </p>
          ) : null}
        </figure>

        <div className="mf__facts">
          <p className="mf__fact">
            <Link to={module.outro.livesIn.to}>{outroText(module, "livesIn", t)}</Link>
          </p>
          <p className="mf__fact">{outroText(module, "opened", t)}</p>
        </div>

        {showChoice && prompt && !decision.choice ? (
          <form className="mf__choice" onSubmit={decide} aria-describedby={choiceNote ? `${labelId}-choice-note` : undefined}>
            <label className="mf__choice-q" htmlFor={`${labelId}-choice`}>
              {tr(t, `village.module.${module.id}.outro.choiceQuestion`, prompt.question)}
            </label>
            <textarea
              id={`${labelId}-choice`}
              className="mf__choice-input"
              rows={2}
              maxLength={CHOICE_MAX}
              placeholder={tr(t, `village.module.${module.id}.outro.choicePlaceholder`, prompt.placeholder)}
              value={draft}
              disabled={saving}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button
              type="submit"
              className="mf__choice-btn"
              disabled={saving || draft.trim().length === 0}
              aria-describedby={draft.trim().length === 0 ? `${labelId}-choice-hint` : undefined}
            >
              {tr(t, "village.outro.choiceButton", "This is my choice")}
            </button>
            {draft.trim().length === 0 ? (
              <p className="mf__rate-note mf__rate-note--hint" id={`${labelId}-choice-hint`}>
                {tr(t, "village.outro.choiceHint", "Write your choice above to turn this button on.")}
              </p>
            ) : null}
            <p className="mf__rate-note" id={`${labelId}-choice-note`} role="status">
              {choiceNote}
            </p>
          </form>
        ) : null}

        {showRating ? (
          <fieldset className="mf__rate" aria-describedby={note ? `${labelId}-note` : undefined}>
            <legend className="mf__rate-q" id={labelId}>
              {String(t("village.outro.rateQ", { min: RATING_MIN, max: RATING_MAX, defaultValue: "How much did this resonate, {{min}}–{{max}}?" }))}
            </legend>
            <div className="mf__rate-row" role="group" aria-labelledby={labelId}>
              {RATINGS.map((n) => {
                const marked = (pending ?? victory.rating) === n;
                return (
                  <button
                    key={n}
                    type="button"
                    className="mf__rate-btn"
                    aria-label={String(t("village.outro.rateOf", { n, max: RATING_MAX, defaultValue: "{{n}} of {{max}}" }))}
                    aria-pressed={marked}
                    disabled={pending !== null || victory.rating !== null}
                    onClick={() => rate(n)}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
            <p className="mf__rate-note" id={`${labelId}-note`} role="status">
              {victory.rating !== null
                ? String(t("village.outro.thanks", { n: victory.rating, max: RATING_MAX, defaultValue: "Thank you. You gave it {{n}} of {{max}}." }))
                : note}
            </p>
          </fieldset>
        ) : null}

        <NameTodaysAct source="journey" />

        {extra}

        <div className="mf__after">
          <Link ref={goRef} className="mf__go" to="/village" onClick={(e) => leave(() => navigate("/village"), e)}>
            {tr(t, "village.outro.back", "Back to the village")}
          </Link>
          <LeaveParticle placeKey={module.place} api={particles} variant="scene" />
        </div>
      </div>
      {moreBelow && typeof document !== "undefined"
        ? createPortal(
            <button type="button" className="mf-cue" onClick={scrollToGo}>
              <span aria-hidden="true">↓</span> {tr(t, "village.outro.moreBelow", "More below")}
            </button>,
            document.body,
          )
        : null}
    </section>
  );
};

export default ModuleOutro;
