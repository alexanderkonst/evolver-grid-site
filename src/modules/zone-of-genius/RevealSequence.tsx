import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import RevelatoryHero from "@/components/game/RevelatoryHero";
import { useSkin } from "@/contexts/SkinContext";
import { flipToFirstPersonReflexive } from "@/lib/zogProfileVoice";
import type { AppleseedData } from "./appleseedGenerator";
import { formatBullseyeLine } from "./bullseye";
import { cardTalents } from "./cardTalents";
import type { BodyPlace } from "./revealProgress";
import { MISS_MAX, SENTENCE_HOLD_MS } from "./revealTiming";

/**
 * RevealSequence (#605 A6, A6b): the Top Talent reveal as an initiation.
 *
 *   1. ONE sentence, alone, large, revealed slowly. No buttons for 3 seconds.
 *   2. «How does this land?» 1–10 (the one rating), with an optional «Where do you feel it?» row.
 *      The two ends of the scale are written on the screen. Picking a number only marks it; one
 *      button («Show me my whole card») takes the rating and goes on (#631 fix 3).
 *   3. Rating 6–10: the rest of the card (name, three talents, shadow), one normalizing line,
 *      then «Say it in your own words» (optional, never pre-filled, saved as v1.1).
 *   3b. Rating 1–5 (the miss path): a thank-you and the own-words field, straight away. The
 *      shadow stays in the card. Nothing on this screen sends the player to another test.
 *      A guest gets the same field; the email gate comes after it, not instead of it (#631 fix 5).
 *
 * The sequence ends with one button that hands over to the Outro (A9), a screen of its own.
 * Copy: src/locales/en/common.json → topTalentReveal (the approved lines word for word).
 */


export type { BodyPlace };

const BODY_PLACES: BodyPlace[] = ["chest", "belly", "throat", "nowhere"];
const RATINGS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

type Props = {
    appleseed: AppleseedData;
    /**
     * A guest who has not saved yet: shown under the card in place of the normalizing line, the
     * own-words field and the way on (the email gate comes after the pause and the landing).
     */
    gate?: ReactNode;
    /** The one rating, once, with the body place (null when the row was skipped). */
    onLand: (rating: number, body: BodyPlace | null) => void;
    /** Saves the player's own words (v1.1); resolves true when saved. */
    onSaveOwnWords: (text: string) => Promise<boolean>;
    /** The way on, to the Outro. */
    onDone: () => void;
    /**
     * A reload mid-reveal: the rating the player already gave. The sequence opens on the landing,
     * and does not report the rating a second time (#631 fix 12).
     */
    resume?: { rating: number; body: BodyPlace | null } | null;
};

const serif = "'Cormorant Garamond', serif";
const body = "'Source Serif 4', Georgia, serif";
const ink = "var(--skin-text-primary, #0a1628)";
const muted = "var(--skin-text-muted, rgba(26,30,58,0.78))";
const halo = "var(--skin-text-halo-deep, 0 0 28px rgba(255,255,255,0.85), 0 1px 2px rgba(255,255,255,0.95))";

const pill: React.CSSProperties = {
    fontFamily: serif,
    color: "var(--skin-cta-text, rgba(245,245,250,0.98))",
    backgroundImage:
        "var(--skin-cta-bg, linear-gradient(135deg, rgba(10,22,40,0.72) 0%, rgba(26,30,58,0.62) 50%, rgba(10,22,40,0.72) 100%))",
    boxShadow: "var(--skin-cta-shadow, 0 0 18px -4px rgba(240,194,127,0.45), 0 10px 24px -10px rgba(10,22,40,0.5))",
};

const RevealSequence = ({ appleseed, gate, onLand, onSaveOwnWords, onDone, resume }: Props) => {
    const { t } = useTranslation();
    const { skin } = useSkin();
    const dark = skin === "navy-gold" || skin === "aurum" || skin === "lunar";

    const [ready, setReady] = useState(false);
    // `picked` is the number the player has marked; `rating` is the one they gave (the landing has begun).
    const [picked, setPicked] = useState<number | null>(null);
    const [rating, setRating] = useState<number | null>(resume?.rating ?? null);
    const [place, setPlace] = useState<BodyPlace | null>(resume?.body ?? null);
    const [draft, setDraft] = useState("");
    const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
    const stageRef = useRef<HTMLDivElement>(null);

    // The pause: nothing to press for 3 seconds. Time, not motion, so reduced motion keeps it.
    useEffect(() => {
        const id = window.setTimeout(() => setReady(true), SENTENCE_HOLD_MS);
        return () => window.clearTimeout(id);
    }, []);

    // After the landing, the new stage starts at its top and takes focus.
    useEffect(() => {
        if (rating === null) return;
        stageRef.current?.scrollIntoView({ block: "start" });
        // The miss path goes straight to the own-words field (A6b); the landing takes focus on its stage.
        const field = rating <= MISS_MAX ? document.getElementById("reveal-own-words-field") : null;
        (field ?? stageRef.current)?.focus({ preventScroll: true });
    }, [rating]);

    const sentence = appleseed.bullseyeSentence
        ? formatBullseyeLine(appleseed.bullseyeSentence, t("revelatoryHero.bullseyePrefix"))
        : appleseed.vibrationalKey.name.replace(/[✦✧◆◇❖✱★☆]/g, "").trim();

    const land = () => {
        if (rating !== null || picked === null) return;
        setRating(picked);
        onLand(picked, place);
    };

    const saveWords = async (e: FormEvent) => {
        e.preventDefault();
        if (!draft.trim() || saveState === "saving") return;
        setSaveState("saving");
        const ok = await onSaveOwnWords(draft.trim());
        setSaveState(ok ? "saved" : "error");
    };

    // ── Stage 1: one sentence, alone ────────────────────────────────────────────────────
    if (rating === null) {
        return (
            <section
                aria-label={t("topTalentReveal.landQuestion")}
                data-testid="reveal-sentence-stage"
                className="relative z-10 mx-auto flex min-h-[85dvh] w-full max-w-2xl flex-col items-center px-5 pt-[12dvh] pb-10 text-center"
            >
                <p
                    data-testid="reveal-sentence"
                    className="font-display text-3xl italic leading-snug sm:text-4xl motion-safe:animate-in motion-safe:fade-in motion-safe:[animation-duration:2500ms]"
                    style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
                >
                    {sentence}
                </p>

                {/* The space is kept, so the sentence does not jump when the question arrives.
                    `invisible` takes the controls out of the tab order and the reading order. */}
                <div
                    data-testid="reveal-land"
                    className={`mt-12 w-full ${ready ? "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700" : "invisible"}`}
                >
                    <fieldset className="space-y-5">
                        <legend
                            className="mx-auto text-xl sm:text-2xl"
                            style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
                        >
                            {t("topTalentReveal.landQuestion")}
                        </legend>

                        <div role="group" aria-label={t("topTalentReveal.bodyQuestion")} className="space-y-2">
                            <p className="text-sm" style={{ fontFamily: body, color: muted }}>
                                {t("topTalentReveal.bodyQuestion")}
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
                                            fontFamily: body,
                                            color: ink,
                                            background: place === p ? "rgba(212,175,55,0.30)" : "var(--skin-input-fill, rgba(255,255,255,0.55))",
                                            border: `1px solid ${place === p ? "rgba(160,109,8,0.7)" : "var(--skin-hairline, rgba(26,30,58,0.25))"}`,
                                        }}
                                    >
                                        {t(`topTalentReveal.body${p[0].toUpperCase()}${p.slice(1)}`)}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div
                                role="group"
                                aria-label={t("topTalentReveal.landScaleLabel")}
                                className="mx-auto grid max-w-md grid-cols-5 gap-2 sm:max-w-none sm:grid-cols-10"
                            >
                                {RATINGS.map((n) => (
                                    <button
                                        key={n}
                                        type="button"
                                        onClick={() => setPicked(n)}
                                        aria-pressed={picked === n}
                                        aria-label={`${n}`}
                                        data-testid={`reveal-rate-${n}`}
                                        className="h-12 min-w-11 rounded-xl text-base font-semibold transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                        style={{
                                            fontFamily: body,
                                            color: ink,
                                            background: picked === n ? "rgba(212,175,55,0.30)" : "var(--skin-input-fill, rgba(255,255,255,0.7))",
                                            border: `1px solid ${picked === n ? "rgba(160,109,8,0.7)" : "var(--skin-hairline, rgba(26,30,58,0.3))"}`,
                                        }}
                                    >
                                        {n}
                                    </button>
                                ))}
                            </div>
                            {/* The two ends of the scale, on the screen where the number is chosen (#631 fix 3). */}
                            <div
                                data-testid="reveal-scale-ends"
                                className="mx-auto flex max-w-md flex-col gap-1 text-sm leading-snug sm:max-w-2xl sm:flex-row sm:justify-between sm:gap-6"
                                style={{ fontFamily: body, color: muted }}
                            >
                                <p data-testid="reveal-scale-low" className="sm:text-left">{t("topTalentReveal.scaleLow")}</p>
                                <p data-testid="reveal-scale-high" className="sm:text-right">{t("topTalentReveal.scaleHigh")}</p>
                            </div>
                        </div>

                        <div className="flex justify-center pt-2">
                            <button
                                type="button"
                                onClick={land}
                                disabled={picked === null}
                                data-testid="reveal-land-confirm"
                                className="min-h-12 rounded-full px-8 text-base font-semibold disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                style={pill}
                            >
                                {t("topTalentReveal.landConfirm")}
                            </button>
                        </div>
                    </fieldset>
                </div>
            </section>
        );
    }

    // ── Stage 2: the landing ────────────────────────────────────────────────────────────
    const miss = rating <= MISS_MAX;

    const card = (
        <div
            data-testid="reveal-card"
            className="rounded-[24px]"
            style={{ boxShadow: "0 0 50px rgba(240, 194, 127, 0.32), 0 0 100px rgba(212, 175, 55, 0.16)" }}
        >
            <RevelatoryHero
                type="appleseed"
                title={appleseed.vibrationalKey.name}
                tagline={t("appleseed.heroTagline")}
                actionStatement={appleseed.bullseyeSentence}
                topThreeTalents={cardTalents(appleseed.topTalentProfile)}
                topShadow={flipToFirstPersonReflexive(appleseed.topTalentProfile?.top_shadow_one_sentence)}
                darkMode={dark}
                withActions={false}
            />
        </div>
    );

    const ownWords = (
        <form onSubmit={saveWords} className="mx-auto w-full max-w-lg space-y-3 text-center" data-testid="reveal-own-words">
            <label
                htmlFor="reveal-own-words-field"
                className="block text-xl"
                style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
            >
                {t("topTalentReveal.ownWordsLabel")}
            </label>
            <textarea
                id="reveal-own-words-field"
                rows={3}
                maxLength={500}
                value={draft}
                onChange={(e) => {
                    setDraft(e.target.value);
                    if (saveState !== "saving") setSaveState("idle");
                }}
                className="w-full rounded-2xl p-3 text-base outline-none focus:ring-2 focus:ring-[hsla(40,70%,55%,0.55)]"
                style={{
                    fontFamily: body,
                    color: ink,
                    background: "var(--skin-input-fill, rgba(255,255,255,0.7))",
                    border: "1px solid var(--skin-hairline, rgba(26,30,58,0.3))",
                }}
            />
            <div className="flex items-center justify-center gap-3">
                <button
                    type="submit"
                    disabled={!draft.trim() || saveState === "saving" || saveState === "saved"}
                    className="min-h-11 rounded-full px-5 text-sm font-semibold disabled:opacity-60"
                    style={pill}
                >
                    {t("topTalentReveal.ownWordsSave")}
                </button>
                <span role="status" className="text-sm" style={{ fontFamily: body, color: ink }}>
                    {saveState === "saved"
                        ? t("topTalentReveal.ownWordsSaved")
                        : saveState === "error"
                          ? t("topTalentReveal.ownWordsError")
                          : ""}
                </span>
            </div>
        </form>
    );

    const next = (
        <div className="flex justify-center">
            <button
                type="button"
                onClick={onDone}
                data-testid="reveal-continue"
                className="min-h-12 rounded-full px-8 text-base font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={pill}
            >
                {t("topTalentReveal.continue")}
            </button>
        </div>
    );

    const missLine = (
        <p
            data-testid="reveal-miss"
            className="mx-auto max-w-lg text-center text-xl leading-snug sm:text-2xl"
            style={{ fontFamily: serif, fontStyle: "italic", fontWeight: 600, color: ink, textShadow: halo }}
        >
            {t("topTalentReveal.missLine")}
        </p>
    );

    const normalizing = (
        <p
            data-testid="reveal-normalizing"
            className="mx-auto max-w-lg text-center text-lg italic leading-snug sm:text-xl"
            style={{ fontFamily: serif, fontWeight: 600, color: ink, textShadow: halo }}
        >
            {t("topTalentReveal.normalizing")}
        </p>
    );

    return (
        <section
            ref={stageRef}
            tabIndex={-1}
            aria-label={t("appleseed.heroTagline")}
            data-testid={miss ? "reveal-stage-miss" : "reveal-stage-landed"}
            className="relative z-10 mx-auto w-full max-w-2xl space-y-8 px-4 pt-6 pb-12 outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700"
        >
            {gate ? (
                // A guest: the card, then the email gate. On the miss path the own-words field comes
                // first, so the gate follows it and never replaces it (#631 fix 5).
                miss ? (
                    <>
                        {missLine}
                        {ownWords}
                        {card}
                        {gate}
                    </>
                ) : (
                    <>
                        {card}
                        {gate}
                    </>
                )
            ) : miss ? (
                <>
                    {missLine}
                    {ownWords}
                    {card}
                    {next}
                </>
            ) : (
                <>
                    {card}
                    {normalizing}
                    {ownWords}
                    {next}
                </>
            )}
        </section>
    );
};

export default RevealSequence;
