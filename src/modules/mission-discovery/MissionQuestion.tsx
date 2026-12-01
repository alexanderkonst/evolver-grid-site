import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ANSWER_FIELD_MAX } from "./missionFlow";
import { bodyFont, field, halo, ink, muted, pill, serif } from "./missionStyle";

/**
 * MD5: one question per screen, in the player's words, before the AI writes anything.
 *
 * One field, never pre-filled, «Skip» always visible. The three questions are the questions
 * Sasha asks live (a «myth» session): what do you stand for, why does it matter, what does the
 * world believe that you know isn't true. The field takes focus when the screen arrives.
 */

type Props = {
  /** 1, 2 or 3. */
  index: 1 | 2 | 3;
  value: string;
  onChange: (value: string) => void;
  /** «Next» (or «Skip»): both go on; Skip leaves the answer as it is. */
  onNext: () => void;
};

const MissionQuestion = ({ index, value, onChange, onNext }: Props) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLTextAreaElement>(null);
  const fieldId = `mission-q${index}`;

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [index]);

  return (
    <section
      data-testid={`mission-question-${index}`}
      aria-labelledby={`${fieldId}-label`}
      className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center px-5 pt-6 pb-12 text-center sm:pt-[8dvh]"
    >
      <p className="mb-4 text-xs uppercase tracking-[0.28em]" style={{ fontFamily: serif, fontWeight: 700, color: muted }}>
        {t("missionFlow.progress", { n: index })}
      </p>
      <form
        className="w-full space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        <label
          id={`${fieldId}-label`}
          htmlFor={fieldId}
          className="block text-2xl leading-snug sm:text-4xl"
          style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
        >
          {t(`missionFlow.q${index}`)}
        </label>
        <textarea
          ref={ref}
          id={fieldId}
          rows={4}
          maxLength={ANSWER_FIELD_MAX}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-2xl p-3 text-base outline-none focus:ring-2 focus:ring-[hsla(40,70%,55%,0.55)]"
          style={field}
        />
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onNext}
            data-testid="mission-skip"
            className="min-h-11 rounded-full px-5 text-sm underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ fontFamily: bodyFont, color: ink }}
          >
            {t("missionFlow.skip")}
          </button>
          <button
            type="submit"
            data-testid="mission-next"
            disabled={!value.trim()}
            className="min-h-12 rounded-full px-8 text-base font-semibold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={pill}
          >
            {t("missionFlow.next")} <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </section>
  );
};

export default MissionQuestion;
