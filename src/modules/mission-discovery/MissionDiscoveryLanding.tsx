/**
 * Mission Discovery — radically streamlined (Day 66 wave M, Sasha 2026-05-16).
 *
 * Single-screen flow. Three states:
 *
 *   1. PROMPT — show the prompt for Your AI and accept its response
 *      or a one-sentence mission.
 *
 *   2. CONFIRM — extracted one-sentence synthesis pre-filled in an
 *      editable textarea. User can edit before saving. One button:
 *      "Save my mission".
 *
 *   3. SAVED — confirmation that the mission lives on the profile.
 *      JOURNEY pane 2 is auto-opened + active space switched to
 *      JOURNEY so the user can SEE item #8 freshly struck through
 *      (with the draw-in animation in SectionsPanel) plus continue
 *      to the next available step.
 *
 * Removed in this rewrite (was in the prior ~550-line version):
 *   - "Suggest from my Excalibur" entry path
 *   - "Yes, I have clarity" → has-AI → paste/type-manually paths
 *   - "I need to discover it" → Wizard (4-column selector)
 *   - 4-step CommitFlow ceremony (celebration / connect / notifications / submissions)
 *   - Matching against the static 583-mission MISSIONS array
 *   - Multiple-missions / holonic-structure output
 *
 * Persistence: writes `mission_statement` (the sentence) and
 * `mission_discovered_at` (timestamp) to `game_profiles`. Both via
 * `withRetry` so transient network blips don't surface as failure.
 *
 * Post-save side effects: dispatches three custom events so the
 * shell + sections panel react without prop drilling:
 *   - fytt:refresh-journey-progress  → useJourneyProgress refetches
 *   - fytt:open-sections-panel       → GameShellV2 opens pane 2
 *   - fytt:set-active-space          → GameShellV2 switches to JOURNEY
 *
 * The strikethrough animation on JOURNEY item #8 is driven from
 * SectionsPanel itself — it watches for completion state transitions
 * (false → true) and animates the draw-in.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { formatDate } from "@/i18n/format";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Clipboard, Check, ChevronRight, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
// Day 67 (Sasha 2026-05-16): page-wide editorial CTA migration. Buttons
// previously used shadcn-ui + emerald-bg + gold-ring; now they sing in
// one editorial family with the landing CTA via the shared component.
import { EditorialCta } from "@/components/ui/editorial-cta";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { buildMissionDiscoveryPrompt } from "@/prompts";
// Funnel v2 (Day 77, Sasha 2026-05-20): match-path conditional "Map your
// assets →" CTA on the saved state. Returns null for build-path users.
import MatchFlowCta from "@/components/landing/MatchFlowCta";
import { useEntryPath } from "@/contexts/EntryPathContext";
import { getOrCreateGameProfileId } from "@/lib/gameProfile";
import { fetchTopTalentSnapshot } from "@/lib/topTalentSnapshot";
import { useFocusMode } from "@/lib/focusMode";
import { useJourneyVictory } from "@/hooks/useJourneyVictory";
import GameShellV2 from "@/components/game/GameShellV2";
import FocusBack from "@/modules/zone-of-genius/FocusBack";
import { withRetry } from "@/lib/withRetry";
import { useToast } from "@/hooks/use-toast";
import { SaveErrorToastBody } from "@/components/ui/save-error-toast";
import ModuleIntro from "@/components/game/ModuleIntro";
import ModuleOutro from "@/components/game/ModuleOutro";
import { getJourneyModule } from "@/data/journeyModules";
import { resolveMissionSentence } from "./missionSynthesis";
import {
    EMPTY_DRAFT,
    QUESTION_STAGES,
    clearDraft,
    loadDraft,
    saveDraft,
    stepOneFromReveal,
    type MissionStage,
    type StepOne,
} from "./missionFlow";
import MissionQuestion from "./MissionQuestion";
import { MissionPrepare, MissionSentence, MissionWords } from "./MissionReveal";
import { pill as pillStyle } from "./missionStyle";

// WP-5: this module in the module form (Intro → one button → the flow → Outro).
const MISSION_MODULE = getJourneyModule("discover-mission")!;

// ─── Editorial-register tokens (per docs/03-playbooks/ui_playbook.md) ──
// Mirror ZoneOfGeniusOverview / QoL Results. Dark ink on light glass,
// Cormorant for hero, Source Serif for body.
// Day 80 (Sasha 2026-05-23): INK_BODY + INK_MUTED bumped from 0.78/0.55
// to playbook Strong (1.5×) alphas per Part VIII "Color alphas at Strong"
// (--skin-text-body: 0.97, --skin-text-muted: 0.93). The match-path Mux
// video sits behind this surface; sub-0.92 alphas were dropping out
// of the 8-10:1 contrast band on bright bg patches. HALO_SOFT replaced
// with halo-deep token for the same reason — soft halo doesn't bridge
// variable-luminance pixel ranges.
// Day 91 (Sasha 2026-06-09): tokenized for Aurum — ink reads the skin text
// tokens (cream under dark skins) with the original literals as fallbacks.
const INK = "var(--skin-text-primary, #0a1628)";
const INK_BODY = "var(--skin-text-body, rgba(11,42,90,0.97))";
const INK_MUTED = "var(--skin-text-muted, rgba(11,42,90,0.93))";
const HALO_SOFT =
    "var(--skin-text-halo-deep, 0 0 28px rgba(255,255,255,0.85), 0 1px 2px rgba(255,255,255,0.95), 0 0 1px rgba(11,42,90,0.65), 0 1px 0 rgba(11,42,90,0.45))";

// ─── One-sentence-synthesis extraction ─────────────────────────────────
//
// The parsing rules (JSON-first → legacy "1 sentence synthesis:" marker →
// Issue #48 bare-single-sentence fallback) live in `missionSynthesis.ts`
// so they're unit-testable without rendering this component. See that
// module for the rationale on each layer.

// MissionStage (missionFlow.ts) + the edit path's own "confirm" state (?edit=1 from /game/me/mission).
type Stage = MissionStage | "confirm";

const MissionDiscoveryLanding = () => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const returnPath = searchParams.get("return") || "/";
    const { toast } = useToast();
    const { path: entryPath } = useEntryPath();

    // #640: the rite as stages (missionFlow.ts): intro → three questions → prompt (copy + paste) →
    // prepare → sentence → words → saved. A returning player (saved mission) starts at "saved".
    const [stage, setStage] = useState<Stage>("intro");
    // Set once the mount check has run, `checked`. The Intro shows only for a player with no saved
    // mission yet; a returning player, an edit (?edit=1) and a start-over never see it.
    const [checked, setChecked] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);
    // True right after a save in this visit: the Outro (a stable screen) takes the place of
    // the saved card. A later visit shows the saved card as before.
    const [justSaved, setJustSaved] = useState(false);
    // MD5: the three answers, never pre-filled. MD7/MD8: the pasted AI answer. Both survive a reload.
    const [answers, setAnswers] = useState<[string, string, string]>(EMPTY_DRAFT.answers);
    const [aiResponse, setAiResponse] = useState("");
    // MD6: the player's saved top talent + shadow (step 1), read once for the prompt.
    const [stepOne, setStepOne] = useState<StepOne>({ topTalent: null, shadow: null });
    // MD10–MD13: the AI's sentence (null when none could be read), the rating, the final sentence.
    const [aiSentence, setAiSentence] = useState<string | null>(null);
    const [rating, setRating] = useState<number | null>(null);
    const [sentence, setSentence] = useState("");
    const [copied, setCopied] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const victory = useJourneyVictory("discover-mission");
    // Day 66 wave M+1 (Sasha 2026-05-16): edit-friction state.
    // savedAt holds the original mission_discovered_at timestamp so
    // the confirmation dialog can name the moment ("you saved this on
    // May 16"). editDialogOpen drives the AlertDialog visibility.
    // The friction matters because a mission is meaningful — a daily-
    // edit-flow would dilute it. The dialog is a gentle pause, not
    // a hard block.
    const [savedAt, setSavedAt] = useState<string | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    // Day 77 (Sasha 2026-05-20): "start over" friction state. Distinct
    // from Edit — Edit means "tweak my current sentence" (pre-fills the
    // existing text in the confirm textarea); Start Over means "I want
    // to run the AI prompt again with fresh input" (clears aiResponse,
    // sentence, savedAt, and returns to prompt state). Both ultimately
    // overwrite the saved row on next save, but the user mental models
    // are different. The dialog mirrors the edit-friction dialog —
    // gentle pause, no hard block.
    const [startOverDialogOpen, setStartOverDialogOpen] = useState(false);

    // Day 67 (Sasha 2026-05-16): paste-back textarea ref + just-copied
    // pulse flag — Sasha flagged that "there is no continuation after
    // copying the prompt." The paste-back card was below the fold and
    // the user thought the flow dead-ended. Now Copy → smooth-scroll to
    // step 2 + the textarea pulses briefly in the gold register so the
    // "what's next" question answers itself.
    const pasteSectionRef = useRef<HTMLDivElement>(null);
    const [pulsePasteCard, setPulsePasteCard] = useState(false);

    // Day 79 (Sasha 2026-05-22): force the JOURNEY space active on mount.
    // After the auth-bounce from RequireAuth, the shell was restoring
    // whatever space was last active (often ME), so users landed on
    // /mission-discovery with the ME pane in the foreground. The
    // mission-discovery flow lives in JOURNEY (item #8) — that's where
    // attention should be. Save handler already dispatches the same
    // event on save; this mount-time dispatch makes the foregrounding
    // happen from the moment the page loads.
    useEffect(() => {
        if (typeof window === "undefined") return;
        window.dispatchEvent(
            new CustomEvent("fytt:set-active-space", {
                detail: { spaceId: "journey" },
            }),
        );
    }, []);

    // On mount, check whether a mission_statement already exists on the
    // user's profile — if so, skip straight to the saved state (so a
    // returning user sees their saved mission, not the empty paste form).
    // Otherwise read the unfinished draft (MD5: the answers survive a reload) and the saved
    // top talent + shadow the prompt carries (MD6).
    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const { data: userRes } = await supabase.auth.getUser();
                if (!userRes.user?.id || cancelled) return;
                const uid = userRes.user.id;
                setUserId(uid);
                const { data } = await (supabase as any)
                    .from("game_profiles")
                    .select("id, mission_statement, mission_discovered_at, last_zog_snapshot_id")
                    .eq("user_id", uid)
                    .maybeSingle();
                if (cancelled) return;
                if (data?.mission_statement) {
                    setSentence(data.mission_statement);
                    setSavedAt(data?.mission_discovered_at ?? null);
                    // Issue #45 (Sasha 2026-10-14): "EDIT MISSION" from
                    // /game/me/mission used to land here and get bounced
                    // straight to the read-only saved card — the editor was
                    // unreachable without the extra Edit-dialog hop. When the
                    // caller passes ?edit=1, drop the user directly into the
                    // editable "confirm" state with their saved mission
                    // pre-filled, instead of the "saved" card.
                    setStage(searchParams.get("edit") === "1" ? "confirm" : "saved");
                } else if (searchParams.get("edit") !== "1") {
                    const draft = loadDraft(uid);
                    setAnswers(draft.answers);
                    setAiResponse(draft.pasted);
                    setStage(draft.stage);
                }
                if (data?.id) {
                    // Step 1, for the prompt. A failed read only means the prompt goes without it.
                    fetchTopTalentSnapshot<{ id: string; appleseed_data: unknown }>(
                        data.id,
                        "id, appleseed_data",
                        data.last_zog_snapshot_id ?? null,
                    )
                        .then((snap) => {
                            if (!cancelled && snap) setStepOne(stepOneFromReveal(snap.appleseed_data as Parameters<typeof stepOneFromReveal>[0]));
                        })
                        .catch(() => {});
                }
            } catch {
                // Silent — landing on the Intro is the safe default.
            } finally {
                if (!cancelled) setChecked(true);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    // MD5/MD8: keep the answers and the paste in this browser, so a reload loses nothing.
    // The reveal is never resumed mid-way: a reload there comes back at the prompt screen, paste kept.
    useEffect(() => {
        if (!checked || !userId) return;
        if (stage === "saved" || stage === "confirm") return;
        const resumable = stage === "intro" || stage === "q1" || stage === "q2" || stage === "q3" ? stage : "prompt";
        saveDraft(userId, { answers, pasted: aiResponse, stage: resumable });
    }, [checked, userId, stage, answers, aiResponse]);

    // MD4: from the Intro to the Outro the shell steps aside (nav, sections panel, chat launcher).
    // A returning player's saved card and the edit path keep the shell.
    const editMode = searchParams.get("edit") === "1";
    const focus = !(editMode && !checked) && stage !== "confirm" && (stage !== "saved" || justSaved);
    useFocusMode(focus);
    // The shell returns early when it has no nav, so entering or leaving focus must remount it.
    const shell = (children: ReactNode) => (
        <GameShellV2 key={focus ? "focus" : "shell"} focusMode={focus} hideLogo>
            {children}
        </GameShellV2>
    );

    // MD6: the prompt, built for this player (language = the interface language).
    const buildPrompt = () =>
        buildMissionDiscoveryPrompt({
            topTalent: stepOne.topTalent,
            shadow: stepOne.shadow,
            answers,
            language: i18n.language,
        });

    const handleCopyPrompt = async () => {
        await navigator.clipboard.writeText(buildPrompt());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);

        // Day 67 (Sasha 2026-05-16): scroll the paste-back card into view
        // + briefly pulse it so the next-step path is undeniable. Uses
        // requestAnimationFrame to let React commit the copied state
        // before the scroll fires (smoother visual sequencing).
        requestAnimationFrame(() => {
            pasteSectionRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            setPulsePasteCard(true);
            setTimeout(() => setPulsePasteCard(false), 1400);
        });
    };

    const handleExtract = () => {
        // Issue #48 P1 #5: resolveMissionSentence also accepts a bare
        // single sentence (no JSON, no "1 sentence synthesis:" label) as
        // the mission directly, so pasting just the sentence no longer
        // dead-ends on the "no summary" toast.
        const resolved = resolveMissionSentence(aiResponse);
        setRating(null);
        if (resolved) {
            // MD9 → MD10: the beat, then the sentence alone.
            setAiSentence(resolved);
            setStage("prepare");
        } else {
            // Still nothing usable (e.g. a long multi-paragraph essay with no marker). We do NOT
            // pre-fill the field with the paste. The toast says so and the player goes straight to
            // their own words (MD13), their three answers beside the field.
            setAiSentence(null);
            toast({
                title: t("missionLanding.toastNoSummaryTitle"),
                description: t("missionLanding.toastNoSummaryDesc"),
            });
            setStage("words");
        }
    };

    // MD11: the one rating, written to journey_victories (the Outro no longer asks a second time).
    // Failures are quiet: the table may not exist yet, and the rating never blocks the rite.
    const handleLand = (value: number) => {
        setRating(value);
        victory.rate(value).catch(() => {});
        setStage("words");
    };

    // MD13: the AI's words kept, or the player's own, saved as «your first version».
    const handleWords = (text: string) => {
        setSentence(text);
        handleSave(text);
    };

    const handleSave = async (finalText: string = sentence) => {
        const finalSentence = finalText.trim();
        if (!finalSentence) {
            toast({
                title: t("missionLanding.toastEmptyTitle"),
                description: t("missionLanding.toastEmptyDesc"),
                variant: "destructive",
            });
            return;
        }
        setIsSaving(true);
        try {
            const profileId = await getOrCreateGameProfileId();
            if (!profileId) {
                toast({
                    title: t("missionLanding.toastNoProfileTitle"),
                    description: t("missionLanding.toastNoProfileDesc"),
                    variant: "destructive",
                });
                return;
            }

            // Single update: write the sentence AND stamp the
            // discovered-at timestamp (idempotent — only stamps on
            // first save; subsequent saves only update the text).
            const { error: updateError } = await withRetry(() =>
                (supabase as any)
                    .from("game_profiles")
                    .update({
                        mission_statement: finalSentence,
                        // COALESCE-style: only set if currently null.
                        // We do that by NOT touching it here and running
                        // a second targeted update below that filters
                        // on `is null` for the timestamp.
                        updated_at: new Date().toISOString(),
                    })
                    .eq("id", profileId),
            );
            if (updateError) throw updateError;

            // First-write-wins timestamp for the JOURNEY item #8
            // strikethrough trigger. Subsequent edits to the sentence
            // don't move this date — preserves the "moment of discovery."
            await withRetry(() =>
                (supabase as any)
                    .from("game_profiles")
                    .update({ mission_discovered_at: new Date().toISOString() })
                    .eq("id", profileId)
                    .is("mission_discovered_at", null),
            );

            // Day 66 wave M+1: refresh savedAt so a same-session Edit →
            // Save cycle shows the correct date in the confirmation
            // dialog the NEXT time the user clicks Edit. Re-fetch
            // mission_discovered_at — preserves first-write-wins (i.e.,
            // the original moment, not the latest edit moment).
            try {
                const { data: refreshed } = await (supabase as any)
                    .from("game_profiles")
                    .select("mission_discovered_at")
                    .eq("id", profileId)
                    .maybeSingle();
                if (refreshed?.mission_discovered_at) {
                    setSavedAt(refreshed.mission_discovered_at);
                }
            } catch {
                // Non-fatal — dialog falls back to the generic phrasing.
            }

            // Issue #52 (Sasha 2026-10-15): when the user arrived via the
            // "EDIT MISSION" entry (?edit=1 from /game/me/mission), SAVE MY
            // MISSION gave no confirmation and left them on the discovery
            // page. Show an explicit "Mission saved" toast and return them
            // to the Mission section they came from. Still refresh the
            // JOURNEY progress so item #8 stays in sync.
            if (searchParams.get("edit") === "1") {
                window.dispatchEvent(new CustomEvent("fytt:refresh-journey-progress"));
                toast({ title: t("missionLanding.toastSavedTitle") });
                navigate("/game/me/mission");
                return;
            }

            setStage("saved");
            setJustSaved(true);
            if (userId) clearDraft(userId);

            // ── Post-save side effects ──
            // Tell useJourneyProgress instances to refetch so JOURNEY item #8 picks up the new
            // `mission_discovered_at`. MD4 (#640): the save no longer opens pane 2 or switches
            // the space over the result. The celebration is the Outro (ModuleOutro, WP-5): a
            // stable screen rendered below, not the `fytt:celebrate` modal.
            window.dispatchEvent(new CustomEvent("fytt:refresh-journey-progress"));
        } catch (err) {
            // Day 77 (Sasha 2026-05-20): surface the actual error.
            // Supabase errors are PostgrestError-shaped plain objects
            // (not Error instances), so the previous `err instanceof
            // Error` check fell through to a generic "Please try again."
            // and the real cause (RLS / column-missing / 401 / network)
            // was invisible. Now we extract `.message` / `.code` /
            // `.details` from whichever shape the error has and log the
            // full payload to console for ops visibility.
            //
            // Day 80 (Sasha 2026-05-22): special-case the schema-missing
            // error class (Postgres 42703 = undefined_column / 42P01 =
            // undefined_table). These mean a migration is missing in
            // production — the user can't do anything, but the toast
            // tells them clearly so they don't waste time retrying. Real
            // root cause: 3 users hit "Couldn't save mission" on Day 80
            // because the Day 66 mission_statement column migration was
            // never applied to the live DB. Fixed by running the migration;
            // this toast change makes future missed migrations obvious.
            const e: any = err;
            const errMessage =
                (e && typeof e === "object" && typeof e.message === "string" && e.message) ||
                (typeof e === "string" && e) ||
                t("missionLanding.toastSaveTryAgain");
            const errCode = e && typeof e === "object" && typeof e.code === "string" ? e.code : undefined;
            const errDetails = e && typeof e === "object" && typeof e.details === "string" ? e.details : undefined;
            const errHint = e && typeof e === "object" && typeof e.hint === "string" ? e.hint : undefined;
            console.error("[MissionDiscovery] save failed:", {
                message: errMessage,
                code: errCode,
                details: errDetails,
                hint: errHint,
                raw: err,
            });

            // Issue #50: never surface the raw PostgREST line in the toast
            // body. Friendly line up top (schema-drift gets its own); the raw
            // `[code] message — details` sits behind a <details> disclosure.
            const isSchemaError = errCode === "42703" || errCode === "42P01" || errCode === "PGRST204" || errCode === "PGRST205";
            const detail = [errCode ? `[${errCode}] ${errMessage}` : errMessage, errDetails, errHint && `hint: ${errHint}`]
                .filter(Boolean)
                .join(" — ");
            toast({
                title: isSchemaError
                    ? t("missionLanding.toastSaveSchemaTitle")
                    : t("missionLanding.toastSaveFailedTitle"),
                description: (
                    <SaveErrorToastBody detail={detail} isSchemaDrift={isSchemaError} />
                ),
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

    // Back, one step at a time (the one quiet way out, MD4).
    const backTo: Partial<Record<Stage, Stage>> = {
        q1: "intro",
        q2: "q1",
        q3: "q2",
        prompt: "q3",
        prepare: "prompt",
        sentence: "prompt",
        words: "prompt",
    };
    const goBack = () => {
        const to = backTo[stage];
        if (to === "intro") navigate("/village");
        else if (to) setStage(to);
    };
    const questionIndex = stage === "q1" ? 1 : stage === "q2" ? 2 : stage === "q3" ? 3 : 0;
    // The hint under the dead button (MD8): why it does nothing yet.
    const pasteEmpty = aiResponse.trim().length === 0;

    // WP-5 module form. Before: the Intro (result + one button + the consent line, MD3) until the
    // player starts, unless a mission is already saved. After: the Outro right after a save.
    if (!checked) return shell(<div className="min-h-dvh" />);
    if (stage === "intro") {
        return shell(
            <div className="px-4 py-8 sm:py-10">
                <ModuleIntro
                    module={MISSION_MODULE}
                    consent={t("missionFlow.consent")}
                    onStart={() => setStage("q1")}
                />
            </div>,
        );
    }
    if (questionIndex > 0) {
        const i = questionIndex as 1 | 2 | 3;
        return shell(
            <div className="mx-auto max-w-2xl px-5 py-4 sm:py-6">
                <FocusBack onBack={goBack} />
                <MissionQuestion
                    index={i}
                    value={answers[i - 1]}
                    onChange={(v) => setAnswers((prev) => prev.map((x, n) => (n === i - 1 ? v : x)) as [string, string, string])}
                    onNext={() => setStage(i === 3 ? "prompt" : QUESTION_STAGES[i])}
                />
            </div>,
        );
    }
    if (stage === "prepare" || stage === "sentence" || stage === "words") {
        return shell(
            <div className="mx-auto max-w-3xl px-5 py-4 sm:py-6">
                <FocusBack onBack={goBack} />
                {stage === "prepare" && <MissionPrepare onDone={() => setStage("sentence")} />}
                {stage === "sentence" && aiSentence && <MissionSentence sentence={aiSentence} onLand={handleLand} />}
                {stage === "words" && (
                    <MissionWords
                        sentence={aiSentence}
                        rating={rating}
                        answers={answers}
                        saving={isSaving}
                        onSave={handleWords}
                    />
                )}
            </div>,
        );
    }
    if (stage === "saved" && justSaved) {
        return shell(
            <div className="px-4 py-8 sm:py-10">
                <ModuleOutro
                    module={MISSION_MODULE}
                    result={sentence}
                    hideRating
                    badgeTag={t("missionFlow.firstVersion")}
                    facts={
                        <>
                            <p className="mf__fact" data-testid="outro-dip">
                                {t("missionFlow.dip")}
                            </p>
                            <p className="mf__fact">
                                <Link to="/asset-mapping" data-testid="outro-next-degree">
                                    {t("missionFlow.nextDegree")}
                                </Link>
                            </p>
                        </>
                    }
                />
            </div>,
        );
    }

    return shell(
        <div className="max-w-3xl mx-auto px-4 py-10 sm:py-12">
            {stage === "prompt" && <FocusBack onBack={goBack} className="mb-4" />}
            {/* ── Hero ── */}
            {/* Day 67 (Sasha 2026-05-16): Sparkles glass-pill ornament
                removed — Sasha flagged it as redundant ornamentation
                above the headline. The pane-3 wordmark is also gone
                (set via hideLogo on the route in App.tsx). The h1 stands
                alone now, which is the editorial register the playbook
                calls for. */}
            <section className="text-center mb-10 sm:mb-12">
                <h1
                    className="leading-[1.1] tracking-[-0.01em] mb-3"
                    style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontWeight: 700,
                        fontSize: "clamp(2rem, 5vw, 2.75rem)",
                        color: INK,
                        textShadow: HALO_SOFT,
                    }}
                >
                    {stage === "saved" ? t("missionLanding.heroTitleSaved") : t("missionLanding.heroTitle")}
                </h1>
            </section>

            {/* ── Prompt screen: copy (MD7), then paste (MD8) ──
                MD7: one clear move. The prompt itself is collapsed under «See the prompt»; the
                link to the in-game «My AI» is gone from this step. Copy → smooth-scroll to the
                paste card and a brief gold pulse, so the next step answers itself (Day 67). */}
            {stage === "prompt" && (
                <div className="space-y-6">
                    <div
                        className="liquid-glass rounded-2xl p-5 sm:p-6"
                        style={{ background: "rgba(var(--paper-rgb),0.84)" }}
                    >
                        <div className="flex items-start justify-between mb-3 gap-3">
                            <h2
                                data-testid="mission-copy-title"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 600,
                                    fontSize: "1.18rem",
                                    color: INK,
                                }}
                            >
                                {t("missionFlow.copyTitle")}
                            </h2>
                            <button
                                type="button"
                                onClick={handleCopyPrompt}
                                data-testid="mission-copy"
                                className="shrink-0 inline-flex items-center gap-1.5 rounded-full min-h-11 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif",
                                    fontWeight: 600,
                                    fontSize: "12px",
                                    letterSpacing: "0.14em",
                                    textTransform: "uppercase",
                                    padding: "8px 14px",
                                    color: INK,
                                    background: "linear-gradient(135deg, rgba(var(--accent-bright-rgb),0.22) 0%, rgba(var(--accent-rgb),0.12) 100%)",
                                    border: "0.5px solid rgba(var(--accent-rgb),0.55)",
                                    boxShadow: "0 0 10px -2px rgba(var(--accent-bright-rgb),0.35), inset 0 0 6px -2px rgba(var(--accent-bright-rgb),0.20)",
                                }}
                            >
                                {copied ? <Check className="w-3.5 h-3.5" /> : <Clipboard className="w-3.5 h-3.5" />}
                                {copied ? t("missionFlow.copied") : t("missionFlow.copy")}
                            </button>
                        </div>
                        <details>
                            <summary
                                className="cursor-pointer text-sm underline underline-offset-4 min-h-11 flex items-center"
                                style={{ color: INK_BODY }}
                            >
                                {t("missionFlow.seePrompt")}
                            </summary>
                            <pre
                                className="mt-2 text-xs whitespace-pre-wrap p-3 rounded-lg max-h-40 overflow-y-auto"
                                style={{
                                    fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                                    backgroundColor: "var(--skin-input-fill, rgba(var(--paper-rgb), 0.45))",
                                    color: INK_MUTED,
                                    border: "0.5px solid var(--skin-hairline, rgba(var(--ink-rgb),0.10))",
                                }}
                            >
                                {buildPrompt()}
                            </pre>
                        </details>
                    </div>

                    <div
                        ref={pasteSectionRef}
                        className="liquid-glass rounded-2xl p-5 sm:p-6 transition-shadow duration-700"
                        style={{
                            background: "rgba(var(--paper-rgb),0.84)",
                            boxShadow: pulsePasteCard
                                ? "0 0 0 2px rgba(var(--accent-bright-rgb),0.55), 0 0 32px -4px rgba(var(--accent-bright-rgb),0.45)"
                                : undefined,
                        }}
                    >
                        <label
                            htmlFor="mission-paste"
                            className="block mb-3"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 600,
                                fontSize: "1.18rem",
                                color: INK,
                            }}
                        >
                            {t("missionFlow.pasteTitle")}
                        </label>
                        <Textarea
                            id="mission-paste"
                            value={aiResponse}
                            onChange={(e) => setAiResponse(e.target.value)}
                            placeholder={t("missionFlow.pastePlaceholder")}
                            className="min-h-[220px]"
                            style={{
                                fontFamily: "'Source Serif 4', Georgia, serif",
                                color: INK,
                            }}
                        />
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <button
                            type="button"
                            data-testid="mission-find"
                            disabled={pasteEmpty}
                            aria-describedby={pasteEmpty ? "mission-find-hint" : undefined}
                            onClick={() => {
                                if (!pasteEmpty) handleExtract();
                            }}
                            className="min-h-12 inline-flex items-center gap-2 rounded-full px-8 text-base font-semibold disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                            style={pillStyle}
                        >
                            {t("missionLanding.findMyMission")} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <p
                            id="mission-find-hint"
                            role="status"
                            className="text-sm italic min-h-[1.4em]"
                            style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: INK_MUTED }}
                        >
                            {pasteEmpty ? t("missionFlow.pasteHint") : ""}
                        </p>
                    </div>
                </div>
            )}

            {/* ── Confirm (the edit path, ?edit=1 or Edit on the saved card) ── */}
            {stage === "confirm" && (
                <div className="space-y-6">
                    <div className="liquid-glass-strong rounded-2xl p-6 sm:p-8 text-center"
                         style={{ border: "1px solid rgba(var(--accent-rgb), 0.32)" }}>
                        <p
                            className="text-[10px] uppercase tracking-[0.32em] font-medium mb-4 flex items-center justify-center gap-1.5"
                            style={{ color: "var(--skin-accent-gold, #b8860b)" }}
                        >
                            <Pencil className="w-3 h-3" aria-hidden="true" />
                            {t("missionLanding.confirmEyebrow")}
                        </p>
                        {/* Day 77 (Sasha 2026-05-20): textarea was
                            `border-none bg-transparent focus-visible:ring-0`
                            — visually invisible, so users couldn't tell
                            it was editable (Sasha's screenshot showed
                            "Edit if you want" copy with no edit
                            affordance). Now: subtle gold-rim border + cream
                            background + stronger focus ring so the field
                            reads as an input, not static text. Cursor stays
                            visible whether or not the textarea is focused. */}
                        <Textarea
                            value={sentence}
                            onChange={(e) => setSentence(e.target.value)}
                            placeholder={t("missionLanding.confirmPlaceholder")}
                            className="min-h-[120px] text-center resize-none focus-visible:ring-2 focus-visible:ring-[color:rgba(var(--accent-rgb),0.55)] transition-shadow"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 600,
                                fontSize: "clamp(1.15rem, 2.4vw, 1.5rem)",
                                color: INK,
                                lineHeight: 1.4,
                                background: "var(--skin-input-fill, rgba(var(--paper-warm-rgb), 0.78))",
                                border: "0.5px solid rgba(var(--accent-rgb), 0.45)",
                                boxShadow: "inset 0 1px 2px rgba(var(--shadow-rgb),0.06)",
                                cursor: "text",
                            }}
                        />
                        <p
                            className="mt-3 italic"
                            style={{
                                fontFamily: "'Source Serif 4', Georgia, serif",
                                fontWeight: 300,
                                fontSize: "0.95rem",
                                color: INK_MUTED,
                            }}
                        >
                            {t("missionLanding.confirmHelper")}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 justify-center">
                        {/* Day 67: Back + Save both migrated to EditorialCta.
                            Emerald-bg dropped — the gold register from the
                            landing CTA is the canonical "primary" treatment.
                            isSaving gates handleSave inline. */}
                        <EditorialCta
                            variant="secondary"
                            label={t("missionLanding.back")}
                            onClick={() => {
                                if (!isSaving) setStage("prompt");
                            }}
                            icon={<span aria-hidden="true">←</span>}
                            rightIcon={null}
                        />
                        <EditorialCta
                            variant="primary"
                            label={isSaving ? t("missionLanding.saving") : t("missionLanding.saveMyMission")}
                            onClick={() => {
                                if (!isSaving && sentence.trim()) handleSave();
                            }}
                            icon={<Check className="w-4 h-4" />}
                            rightIcon={null}
                        />
                    </div>
                </div>
            )}

            {/* ── State 3: Saved ── */}
            {stage === "saved" && (
                <div className="space-y-6">
                    <div className="liquid-glass-strong rounded-2xl p-6 sm:p-8 text-center"
                         style={{ border: "1px solid rgba(var(--accent-rgb), 0.32)" }}>
                        <p
                            className="text-[10px] uppercase tracking-[0.32em] font-medium mb-4"
                            style={{ color: "var(--skin-accent-gold, #b8860b)" }}
                        >
                            {t("missionLanding.savedEyebrow")}
                        </p>
                        <p
                            className="mx-auto max-w-[40ch]"
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 600,
                                fontSize: "clamp(1.15rem, 2.4vw, 1.5rem)",
                                color: INK,
                                lineHeight: 1.4,
                                textShadow: HALO_SOFT,
                            }}
                        >
                            {sentence}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 justify-center">
                        {/* Day 77 (Sasha 2026-05-20): saved-state forward
                            CTA is now path-aware.
                              - Match-path: only "Edit" renders here;
                                MatchFlowCta below carries the forward
                                CTA ("Map your assets →"), so we don't
                                want two primary pills competing.
                              - Build-path: "Edit" + "See on profile"
                                (routes to /game/me/mission, the new
                                Mission section in the ME pane —
                                Sasha's natural next step is "show me
                                where this lives" rather than "back to
                                journey").
                            The Edit dialog (AlertDialog below) gates
                            the destructive edit with a soft pause —
                            kept identical to the prior behavior. */}
                        <EditorialCta
                            variant="secondary"
                            label={t("missionLanding.edit")}
                            onClick={() => setEditDialogOpen(true)}
                            icon={<Pencil className="w-4 h-4" />}
                            rightIcon={null}
                        />
                        {/* 2026-06-10 default flip: match funnel is the
                            default, so MatchFlowCta carries the forward
                            CTA for everyone except explicit ?path=build
                            entries. */}
                        {entryPath === "build" && (
                            <EditorialCta
                                variant="primary"
                                label={t("missionLanding.seeOnProfile")}
                                onClick={() => navigate("/game/me/mission")}
                                rightIcon={<ChevronRight className="w-4 h-4" />}
                            />
                        )}
                    </div>

                    {/* Day 77 (Sasha 2026-05-20): tertiary "start over"
                        link. Returning users who want a NEW mission (not
                        a tweak of the current sentence) need a clear path
                        that clears state and routes them back to the
                        paste-the-prompt step. Underlined italic link in
                        the muted register so it doesn't compete with the
                        primary/secondary CTAs above. */}
                    <div className="flex justify-center mt-2">
                        <button
                            type="button"
                            onClick={() => setStartOverDialogOpen(true)}
                            className="italic transition-opacity duration-200 hover:opacity-80"
                            style={{
                                fontFamily: "'Source Serif 4', Georgia, serif",
                                fontSize: "13px",
                                color: INK_MUTED,
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                            }}
                        >
                            {t("missionLanding.startOverLink")} →
                        </button>
                    </div>

                    {/* Funnel v2 (§4.4.2): match-path "Map your assets →"
                        CTA below the existing actions. Build-path users
                        see only the Edit + See-on-profile row above. */}
                    <MatchFlowCta step="mission" />
                </div>
            )}

            {/* Day 66 wave M+1 (Sasha 2026-05-16): edit-friction dialog.
                Mission is a meaningful artifact; clicking Edit shouldn't
                feel like editing a tweet. The pause asks the user to
                acknowledge that the original moment of discovery won't
                be preserved (version history is parked in the roadmap —
                until that lands, every save overwrites the previous
                sentence). Phrasing avoids guilt; just clarifies what
                happens. */}
            <AlertDialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 700,
                                color: INK,
                            }}
                        >
                            {t("missionLanding.editDialogTitle")}
                        </AlertDialogTitle>
                        <AlertDialogDescription
                            style={{
                                fontFamily: "'Source Serif 4', Georgia, serif",
                                fontWeight: 300,
                                color: INK_BODY,
                            }}
                        >
                            {savedAt
                                ? t("missionLanding.editDialogDescDated", {
                                      date: formatDate(savedAt, { month: "long", day: "numeric", year: "numeric" }),
                                  })
                                : t("missionLanding.editDialogDesc")}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>{t("missionLanding.editDialogKeep")}</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                setEditDialogOpen(false);
                                setStage("confirm");
                            }}
                        >
                            {t("missionLanding.editDialogConfirm")}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Day 77 (Sasha 2026-05-20): start-over confirmation dialog.
                Distinct from the edit-friction dialog — same gentle-
                pause register, different intent. Clears all in-memory
                mission state (aiResponse, sentence, savedAt) and routes
                back to the prompt step so the user can paste a fresh
                AI response. The DB row isn't deleted; it gets replaced
                on next save. */}
            <AlertDialog open={startOverDialogOpen} onOpenChange={setStartOverDialogOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontWeight: 700,
                                color: INK,
                            }}
                        >
                            {t("missionLanding.startOverDialogTitle")}
                        </AlertDialogTitle>
                        <AlertDialogDescription
                            style={{
                                fontFamily: "'Source Serif 4', Georgia, serif",
                                fontWeight: 300,
                                color: INK_BODY,
                            }}
                        >
                            {savedAt
                                ? t("missionLanding.startOverDialogDescDated", {
                                      date: formatDate(savedAt, { month: "long", day: "numeric", year: "numeric" }),
                                  })
                                : t("missionLanding.startOverDialogDesc")}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>{t("missionLanding.startOverDialogKeep")}</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                setStartOverDialogOpen(false);
                                setAiResponse("");
                                setAnswers(EMPTY_DRAFT.answers);
                                setAiSentence(null);
                                setRating(null);
                                setSentence("");
                                if (userId) clearDraft(userId);
                                setStage("q1");
                            }}
                        >
                            {t("missionLanding.startOverDialogConfirm")}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>,
    );
};

export default MissionDiscoveryLanding;
