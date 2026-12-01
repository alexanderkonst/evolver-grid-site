import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode, type RefObject } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useLeave } from "@/lib/motion";
import LeaveParticle from "@/components/game/LeaveParticle";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { useJourneyVictory } from "@/hooks/useJourneyVictory";
import { useModuleChoice } from "@/hooks/useModuleChoice";
import { markParticleInvite, useVillageParticles } from "@/hooks/useVillageParticles";
import {
  RATING_MAX,
  RATING_MIN,
  moduleOutroText,
  moduleResultText,
  type JourneyModuleDef,
} from "@/data/journeyModules";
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
 * Issue #639 (item 10, with the strings of item 9): every word is translated
 * (`village.outro.*`, and `village.module.<id>.outro.*` for the module's own lines, English
 * until a module has them); the 1–10 scale stays on screen after an answer, the chosen number
 * marked, with the thanks under it (the first answer stands, so the buttons are off); the choice
 * button says why it is off; a long result is set in a size and a column that read as a sentence,
 * not as 12 lines of display type; and when the screen is taller than the window a quiet
 * «More below» cue stands at the bottom edge until the end is in view.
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

/** A result longer than this reads as a sentence, not a title: smaller type, wider column. */
const LONG_RESULT = 70;

/** «More below»: shown while the end of the screen is out of view; a click brings it in. */
const MoreBelow = ({ target, label }: { target: RefObject<HTMLElement>; label: string }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = target.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  if (!visible) return null;
  const go = () => {
    const calm = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "end" });
  };
  return (
    <button type="button" className="mf__more" onClick={go}>
      <span aria-hidden="true">↓</span> {label}
    </button>
  );
};

const ModuleOutro = ({ module, result, className, hideRating = false, extra }: Props) => {
  const { t } = useTranslation();
  const endRef = useRef<HTMLDivElement>(null);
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

  // If the particle prompt is skipped here, the place screen offers it once more.
  useEffect(() => {
    markParticleInvite(module.place);
  }, [module.place]);

  const shown = result?.trim() || moduleResultText(module.id, sheet) || moduleOutroText(module, "fallbackResult", t);
  const long = shown.length > LONG_RESULT;
  const doneText = moduleOutroText(module, "done", t);
  const badgeText = moduleOutroText(module, "badge", t);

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
          aria-label={t("village.outro.badgeAria", { name: badgeText, defaultValue: "Badge: {{name}}" })}
        >
          <figcaption className="mf__badge-name">{badgeText}</figcaption>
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
            <Link to={module.outro.livesIn.to}>{moduleOutroText(module, "livesIn", t)}</Link>
          </p>
          <p className="mf__fact">{moduleOutroText(module, "opened", t)}</p>
        </div>

        {showChoice && prompt && !decision.choice ? (
          <form className="mf__choice" onSubmit={decide} aria-describedby={choiceNote ? `${labelId}-choice-note` : undefined}>
            <label className="mf__choice-q" htmlFor={`${labelId}-choice`}>
              {t(`village.module.${module.id}.outro.choiceQuestion`, { defaultValue: prompt.question })}
            </label>
            <textarea
              id={`${labelId}-choice`}
              className="mf__choice-input"
              rows={2}
              maxLength={CHOICE_MAX}
              placeholder={t(`village.module.${module.id}.outro.choicePlaceholder`, { defaultValue: prompt.placeholder })}
              value={draft}
              disabled={saving}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button
              type="submit"
              className="mf__choice-btn"
              disabled={saving || draft.trim().length === 0}
              aria-describedby={draft.trim().length === 0 ? `${labelId}-choice-why` : undefined}
            >
              {t("village.outro.choiceButton", { defaultValue: "This is my choice" })}
            </button>
            {draft.trim().length === 0 ? (
              <p className="mf__hint" id={`${labelId}-choice-why`}>
                {t("village.outro.choiceWhy", { defaultValue: "Write your answer above to turn this on." })}
              </p>
            ) : null}
            <p className="mf__rate-note" id={`${labelId}-choice-note`} role="status">
              {choiceNote}
            </p>
          </form>
        ) : null}

        {showRating ? (
          <fieldset className="mf__rate" aria-describedby={note || victory.rating !== null ? `${labelId}-note` : undefined}>
            <legend className="mf__rate-q" id={labelId}>
              {t("village.outro.rateQ", {
                min: RATING_MIN,
                max: RATING_MAX,
                defaultValue: "How much did this resonate, {{min}}–{{max}}?",
              })}
            </legend>
            <div className="mf__rate-row" role="group" aria-labelledby={labelId}>
              {RATINGS.map((n) => (
                <button
                  key={n}
                  type="button"
                  className="mf__rate-btn"
                  aria-label={t("village.outro.rateOf", { n, max: RATING_MAX, defaultValue: "{{n}} of {{max}}" })}
                  aria-pressed={victory.rating !== null ? victory.rating === n : pending === n}
                  disabled={pending !== null || victory.rating !== null}
                  onClick={() => rate(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <p className="mf__rate-note" id={`${labelId}-note`} role="status">
              {victory.rating !== null
                ? t("village.outro.rateThanks", {
                    n: victory.rating,
                    max: RATING_MAX,
                    defaultValue: "Thank you. You gave it {{n}} of {{max}}.",
                  })
                : note}
            </p>
          </fieldset>
        ) : null}

        {extra}

        <div className="mf__after">
          <Link className="mf__go" to="/village" onClick={(e) => leave(() => navigate("/village"), e)}>
            {t("village.outro.backToVillage", { defaultValue: "Back to the village" })}
          </Link>
          <LeaveParticle placeKey={module.place} api={particles} variant="scene" />
        </div>
        <div ref={endRef} aria-hidden="true" />
      </div>
      <MoreBelow target={endRef} label={t("village.outro.moreBelow", { defaultValue: "More below" })} />
    </section>
  );
};

export default ModuleOutro;
