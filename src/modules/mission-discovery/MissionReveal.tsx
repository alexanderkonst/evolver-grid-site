import { useEffect, useRef, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { prefersReducedMotion } from "@/lib/motion";
import { SENTENCE_HOLD_MS } from "@/modules/zone-of-genius/revealTiming";
import { QUESTION_STAGES, isMiss } from "./missionFlow";
import { bodyFont, card, field, halo, ink, muted, pill, serif } from "./missionStyle";

/**
 * The Mission reveal as an initiation (#640 MD9–MD13), the mechanics of the Top Talent reveal
 * (src/modules/zone-of-genius/RevealSequence.tsx) carried to step 2:
 *
 *   MissionPrepare   MD9   a deliberate beat (the AI already answered, so there is no wait to use):
 *                          three lines, one at a time, ~4 seconds. Reduced motion: no beat.
 *   MissionSentence  MD10  the sentence alone, large, revealed slowly, no buttons for 3 seconds;
 *                    MD11  «How does this land?» 1–10 (the only rating) + «Where do you feel it?».
 *   MissionWords     MD12  rating 1–5: thank you, the player's own words straight away.
 *                    MD13  rating 6–10: the AI's sentence beside the player's three answers;
 *                          «Keep these words» or «Say it in your own words» (never pre-filled).
 *
 * Copy: the locale files (common.json) → missionFlow.
 */

export type BodyPlace = "chest" | "belly" | "throat" | "nowhere";
const BODY_PLACES: BodyPlace[] = ["chest", "belly", "throat", "nowhere"];
const RATINGS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

/** One line of the beat stays this long: three lines come to about four seconds. */
export const PREPARE_LINE_MS = 1300;
const PREPARE_LINES = ["missionFlow.prep1", "missionFlow.prep2", "missionFlow.prep3"] as const;

// ── MD9 ──────────────────────────────────────────────────────────────────────────────────
export const MissionPrepare = ({ onDone }: { onDone: () => void }) => {
  const { t } = useTranslation();
  const [i, setI] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    // Reduced motion: the beat is skipped, the sentence comes at once.
    if (prefersReducedMotion()) {
      doneRef.current();
      return;
    }
    const id = window.setTimeout(() => {
      if (i + 1 >= PREPARE_LINES.length) doneRef.current();
      else setI(i + 1);
    }, PREPARE_LINE_MS);
    return () => window.clearTimeout(id);
  }, [i]);

  return (
    <section
      aria-label={t("missionFlow.prep1")}
      data-testid="mission-prepare"
      className="relative z-10 mx-auto flex min-h-[70dvh] w-full max-w-xl flex-col items-center justify-center px-6 text-center"
    >
      <p
        key={i}
        role="status"
        aria-live="polite"
        data-testid="mission-prepare-line"
        className="text-2xl leading-snug sm:text-3xl motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
        style={{ fontFamily: serif, fontWeight: 600, fontStyle: "italic", color: ink, textShadow: halo }}
      >
        {t(PREPARE_LINES[i])}
      </p>
    </section>
  );
};

// ── MD10 + MD11 ──────────────────────────────────────────────────────────────────────────
type SentenceProps = {
  sentence: string;
  /** The one rating, once, with the body place (null when the row was skipped). */
  onLand: (rating: number, body: BodyPlace | null) => void;
};

export const MissionSentence = ({ sentence, onLand }: SentenceProps) => {
  const { t } = useTranslation();
  const [ready, setReady] = useState(false);
  const [place, setPlace] = useState<BodyPlace | null>(null);
  const landed = useRef(false);

  // The pause: nothing to press for 3 seconds. Time, not motion, so reduced motion keeps it.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), SENTENCE_HOLD_MS);
    return () => window.clearTimeout(id);
  }, []);

  const land = (value: number) => {
    if (landed.current || !ready) return;
    landed.current = true;
    onLand(value, place);
  };

  return (
    <section
      aria-label={t("missionFlow.landQuestion")}
      data-testid="mission-sentence-stage"
      className="relative z-10 mx-auto flex min-h-[85dvh] w-full max-w-2xl flex-col items-center px-5 pt-[10dvh] pb-10 text-center"
    >
      <p
        data-testid="mission-sentence"
        className="text-2xl italic leading-snug sm:text-4xl motion-safe:animate-in motion-safe:fade-in motion-safe:[animation-duration:2500ms]"
        style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
      >
        {sentence}
      </p>

      {/* The space is kept so the sentence does not jump when the question arrives.
          `invisible` takes the controls out of the tab order and the reading order. */}
      <div
        data-testid="mission-land"
        className={`mt-12 w-full ${ready ? "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700" : "invisible"}`}
      >
        <fieldset className="space-y-5">
          <legend className="mx-auto text-xl sm:text-2xl" style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}>
            {t("missionFlow.landQuestion")}
          </legend>

          <div role="group" aria-label={t("missionFlow.bodyQuestion")} className="space-y-2">
            <p className="text-sm" style={{ fontFamily: bodyFont, color: muted }}>
              {t("missionFlow.bodyQuestion")}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {BODY_PLACES.map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-pressed={place === p}
                  onClick={() => setPlace(place === p ? null : p)}
                  className="min-h-11 rounded-full px-4 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{
                    fontFamily: bodyFont,
                    color: ink,
                    background: place === p ? "rgba(212,175,55,0.30)" : "var(--skin-input-fill, rgba(255,255,255,0.55))",
                    border: `1px solid ${place === p ? "rgba(160,109,8,0.7)" : "var(--skin-hairline, rgba(26,30,58,0.25))"}`,
                  }}
                >
                  {t(`missionFlow.body${p[0].toUpperCase()}${p.slice(1)}`)}
                </button>
              ))}
            </div>
          </div>

          <div
            role="group"
            aria-label={t("missionFlow.landScaleLabel")}
            className="mx-auto grid max-w-md grid-cols-5 gap-2 sm:max-w-none sm:grid-cols-10"
          >
            {RATINGS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => land(n)}
                aria-label={`${n}`}
                className="h-12 min-w-11 rounded-xl text-base font-semibold transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ fontFamily: bodyFont, color: ink, background: "var(--skin-input-fill, rgba(255,255,255,0.7))", border: "1px solid var(--skin-hairline, rgba(26,30,58,0.3))" }}
              >
                {n}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </section>
  );
};

// ── MD12 + MD13 ──────────────────────────────────────────────────────────────────────────
type WordsProps = {
  /** The AI's sentence; null when none could be read from the paste. */
  sentence: string | null;
  /** The rating given at MD11; null when there was no sentence to rate. */
  rating: number | null;
  /** The player's three answers (blank = skipped). */
  answers: readonly string[];
  saving: boolean;
  /** Save the final words: the AI's sentence kept as it is, or the player's own. */
  onSave: (text: string, source: "ai" | "own") => void;
};

export const MissionWords = ({ sentence, rating, answers, saving, onSave }: WordsProps) => {
  const { t } = useTranslation();
  const [draft, setDraft] = useState("");
  const stageRef = useRef<HTMLElement>(null);

  const miss = rating !== null && isMiss(rating);
  const noSentence = sentence === null;
  // Own words come first on the miss path and when there is no sentence; the AI's words are offered otherwise.
  const ownFirst = miss || noSentence;
  const said = answers.map((text, i) => ({ text: text.trim(), q: QUESTION_STAGES[i] })).filter((a) => a.text);

  useEffect(() => {
    stageRef.current?.scrollIntoView({ block: "start" });
    if (ownFirst) document.getElementById("mission-own-words-field")?.focus({ preventScroll: true });
    else stageRef.current?.focus({ preventScroll: true });
  }, [ownFirst]);

  const submitOwn = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || saving) return;
    onSave(draft.trim(), "own");
  };

  const lead = ownFirst ? (
    <p
      data-testid={noSentence ? "mission-no-sentence" : "mission-miss"}
      className="mx-auto max-w-lg text-center text-xl leading-snug sm:text-2xl"
      style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 600, color: ink, textShadow: halo }}
    >
      {noSentence ? t("missionFlow.noSentenceLine") : t("missionFlow.missLine")}
    </p>
  ) : null;

  const aiCard =
    !ownFirst && sentence ? (
      <div className="rounded-2xl p-5 text-left" style={card} data-testid="mission-ai-words">
        <h2 className="mb-2 text-xs uppercase tracking-[0.22em]" style={{ fontFamily: serif, fontWeight: 700, color: muted }}>
          {t("missionFlow.aiWords")}
        </h2>
        <p className="text-xl leading-snug" style={{ fontFamily: serif, fontWeight: 600, color: ink }}>
          {sentence}
        </p>
        <button
          type="button"
          disabled={saving}
          onClick={() => onSave(sentence, "ai")}
          data-testid="mission-keep"
          className="mt-4 min-h-12 rounded-full px-6 text-base font-semibold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
          style={pill}
        >
          {saving ? t("missionFlow.saving") : t("missionFlow.keepWords")}
        </button>
      </div>
    ) : null;

  const answersCard =
    said.length > 0 ? (
      <div className="rounded-2xl p-5 text-left" style={card} data-testid="mission-answers">
        <h2 className="mb-3 text-xs uppercase tracking-[0.22em]" style={{ fontFamily: serif, fontWeight: 700, color: muted }}>
          {t("missionFlow.yourAnswers")}
        </h2>
        <dl className="space-y-3">
          {said.map((a) => (
            <div key={a.q}>
              <dt className="text-sm" style={{ fontFamily: bodyFont, color: muted }}>
                {t(`missionFlow.${a.q}`)}
              </dt>
              <dd className="text-base" style={{ fontFamily: bodyFont, color: ink, overflowWrap: "anywhere" }}>
                {a.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    ) : null;

  const ownWords = (
    <form onSubmit={submitOwn} className="mx-auto w-full max-w-lg space-y-3 text-center" data-testid="mission-own-words">
      <label htmlFor="mission-own-words-field" className="block text-xl" style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}>
        {t("missionFlow.ownWordsLabel")}
      </label>
      <textarea
        id="mission-own-words-field"
        rows={3}
        maxLength={500}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        className="w-full rounded-2xl p-3 text-base outline-none focus:ring-2 focus:ring-[hsla(40,70%,55%,0.55)]"
        style={field}
      />
      <button
        type="submit"
        disabled={!draft.trim() || saving}
        data-testid="mission-save-own"
        className="min-h-12 rounded-full px-6 text-base font-semibold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        style={pill}
      >
        {saving ? t("missionFlow.saving") : t("missionFlow.ownWordsSave")}
      </button>
    </form>
  );

  const normalizing = (
    <p
      data-testid="mission-normalizing"
      className="mx-auto max-w-lg text-center text-lg italic leading-snug sm:text-xl"
      style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
    >
      {t("missionFlow.normalizing")}
    </p>
  );

  return (
    <section
      ref={stageRef}
      tabIndex={-1}
      aria-label={t("missionFlow.ownWordsLabel")}
      data-testid={ownFirst ? "mission-words-own-first" : "mission-words-landed"}
      className="relative z-10 mx-auto w-full max-w-3xl space-y-8 px-4 pt-6 pb-12 outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
    >
      {lead}
      {ownFirst ? (
        <>
          {ownWords}
          {answersCard}
        </>
      ) : (
        <>
          {/* Side by side from md up; stacked on a phone. */}
          <div className="grid gap-4 md:grid-cols-2">
            {aiCard}
            {answersCard}
          </div>
          {ownWords}
        </>
      )}
      {normalizing}
    </section>
  );
};
