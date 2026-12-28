/**
 * CoursePage — free mini-course player in the GROW space, shared by every
 * course under /grow/<slug> (public, no auth).
 *
 * Each course is one data file in src/data/courses/ exporting a CourseConfig.
 * This component has no course- or episode-specific logic: add an episode or
 * an infographic in the data file and it shows up here.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Sparkles, Video } from "lucide-react";
import type { CourseConfig } from "@/data/courses/types";
import { COURSE_LANDING_COPY, courseLandingPath, getCourseSales } from "@/data/courseSales";
import { OutroShiftForm } from "@/components/courses/OutroShiftForm";
import CourseIntro from "@/components/courses/CourseIntro";
import PackagingVideo from "@/components/courses/PackagingVideo";
import { courseShiftOf } from "@/data/skillTrees";
import { Button } from "@/components/ui/button";
import { cardLines } from "@/lib/cardLines";
import { courseName, episodeName, moduleName } from "@/lib/courseText";
import { getOutroAnswer, saveOutroAnswer } from "@/lib/courseOutroAnswers";
import CourseVersionInfo from "@/components/CourseVersionInfo";
import CourseAskAiCard from "@/components/course/CourseAskAiCard";
import InfographicLightbox from "@/components/course/InfographicLightbox";
import CourseVideoList, { episodeAnchorId } from "@/components/course/CourseVideoList";
import { useCourseAskContext } from "@/hooks/useCourseAskContext";
import { supabase } from "@/integrations/supabase/client";
import {
    episodeInfographics,
    flattenEpisodes,
    getPublishedModules,
    isEpisodeReady,
    isTextOnlyEpisode,
    loadGuestWatched,
    loadLastEpisode,
    mergeGuestWatched,
    saveGuestWatched,
    saveLastEpisode,
    saveWatched,
    soundcloudEmbedUrl,
    youtubeEmbedUrl,
} from "@/lib/coursePlayer";
import { GOLD_TEXT_STYLE } from "@/lib/landingDesign";
import { BODY_STYLE, EYEBROW_STYLE, TITLE_STYLE } from "@/pages/Library";
import { cn } from "@/lib/utils";
import "./CoursePage.css";

const ZOG_ENTRY_PATH = "/zone-of-genius/entry";

const CARD_STYLE: React.CSSProperties = {
    boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

function CourseOutroAnswer({ course }: { course: CourseConfig }) {
    const { t, i18n } = useTranslation();
    const language = i18n.resolvedLanguage ?? i18n.language;
    const [answer, setAnswer] = useState<{ rating: number; words: string } | null>();
    const [editing, setEditing] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (failed) return;
        let active = true;
        getOutroAnswer(course.slug).then(
            data => { if (active) setAnswer(data); },
            () => { if (active) setFailed(true); },
        );
        return () => { active = false; };
    }, [course.slug, failed]);

    if (failed) return (
        <div role="alert">
            {t("courses.outro.loadError")}
            <Button variant="link" onClick={() => setFailed(false)}>{t("courses.outro.retry")}</Button>
        </div>
    );
    if (answer === undefined) return <p role="status">…</p>;

    // One shift line, said the same in Intro, Outro and on the skill tree (course-packaging §3 rule 3).
    const locale = language === "ru" || language === "es" ? language : "en";
    const card = getCourseSales(course.slug)?.card;
    const cardShift = card && cardLines(card, `courseCard.${course.slug}`, t).find(line => line.key === "shift");
    const shiftText = courseShiftOf(course.slug)?.shift[locale] ?? cardShift?.text ?? t(course.taglineKey);
    async function submit(rating: number, words: string) {
        await saveOutroAnswer(course.slug, rating, words);
        setAnswer({ rating, words });
        setEditing(false);
    }

    return (
        <section className="space-y-4 rounded-2xl p-6 liquid-glass-strong" style={CARD_STYLE}>
            <PackagingVideo
                youtubeId={course.packaging?.outroYoutubeId}
                title={t("courses.outro.videoTitle", { course: courseName(t, course.slug, course.title) })}
            />
            {answer && (
                <div className="space-y-2">
                    <p role="status">{t("courses.outro.done")}</p>
                    <strong>{answer.rating}/10</strong>
                    <p className="whitespace-pre-wrap break-words">{answer.words}</p>
                    {!editing && <Button variant="outline" onClick={() => setEditing(true)}>{t("courses.outro.edit")}</Button>}
                </div>
            )}
            {(!answer || editing) && (
                <OutroShiftForm courseSlug={course.slug} shiftText={shiftText} onSubmit={submit} />
            )}
        </section>
    );
}

const CoursePage = ({ course }: { course: CourseConfig }) => {
    const { t } = useTranslation();
    const COURSE_SLUG = course.slug;
    const landingPath = courseLandingPath(course.slug);
    const [searchParams, setSearchParams] = useSearchParams();

    const videosOnly = Boolean(course.videosOnly);
    const modules = useMemo(() => getPublishedModules(course.modules), [course.modules]);
    const episodes = useMemo(() => flattenEpisodes(modules), [modules]);

    const requestedCode = searchParams.get("ep");
    const currentIndex = useMemo(() => {
        const byParam = episodes.findIndex((e) => e.code === requestedCode);
        if (byParam >= 0) return byParam;
        const byLast = episodes.findIndex((e) => e.code === loadLastEpisode(COURSE_SLUG));
        return byLast >= 0 ? byLast : 0;
    }, [episodes, requestedCode]);
    const current = episodes[currentIndex];
    // Only read when the course has Ask AI cards; a guest or a failed read gives {} (every token falls back to «ask me»).
    const askContext = useCourseAskContext();
    const outro = course.outro ?? {
        to: ZOG_ENTRY_PATH,
        titleKey: "course.ctaTitle",
        bodyKey: "course.ctaBody",
        buttonKey: "course.ctaButton",
    };

    // A guest's watched episodes live in their own localStorage list; a signed-in user's in the
    // account list. On sign-in the guest list is merged into the account (mergeGuestWatched).
    // Until the session resolves we show the guest list: the one a visitor can have made.
    const [watched, setWatched] = useState<string[]>(() => loadGuestWatched(COURSE_SLUG));
    const signedInRef = useRef(false);
    // Until the session resolves the visitor is a guest: the safe door (a guest never lands behind sign-in).
    const [userId, setUserId] = useState<string | null>();
    const signedIn = Boolean(userId);

    useEffect(() => {
        let mounted = true;
        const apply = (id: string | null) => {
            if (!mounted) return;
            const signedIn = Boolean(id);
            signedInRef.current = signedIn;
            setUserId(id);
            setWatched(signedIn ? mergeGuestWatched(COURSE_SLUG) : loadGuestWatched(COURSE_SLUG));
        };
        const resolve = () =>
            supabase.auth
                .getSession()
                .then(({ data }) => apply(data.session?.user.id ?? null))
                .catch(() => apply(null));
        resolve();
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
            // A null event can be a transient blip during token refresh: re-verify before
            // treating the visitor as a guest (same guard as RequireAuth).
            if (session) apply(session.user.id);
            else resolve();
        });
        return () => {
            mounted = false;
            data.subscription.unsubscribe();
        };
    }, [COURSE_SLUG]);

    useEffect(() => {
        if (current) saveLastEpisode(COURSE_SLUG, current.code);
    }, [current]);

    const goTo = useCallback(
        (index: number) => {
            const target = episodes[index];
            if (!target) return;
            if (videosOnly) {
                // Every episode is on the page: bring this one to the top of the view. The URL stays as it is: a
                // search-param change makes the app-wide ScrollRestoration jump back to the top.
                document.getElementById(episodeAnchorId(target.code))?.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }
            setSearchParams({ ep: target.code }, { replace: true });
            window.scrollTo({ top: 0, behavior: "smooth" });
        },
        [episodes, setSearchParams, videosOnly],
    );

    // A ?ep= deep link on a videos-only page opens at that episode.
    useEffect(() => {
        if (!videosOnly || !requestedCode) return;
        const toEpisode = () => document.getElementById(episodeAnchorId(requestedCode))?.scrollIntoView({ block: "start" });
        toEpisode();
        // ScrollRestoration scrolls to the top after a page opens; once more after it has run.
        window.setTimeout(toEpisode, 300);
        // Once, on arrival: later changes of ?ep= come from goTo, which scrolls itself.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const markWatched = useCallback((code: string, value: boolean) => {
        setWatched((prev) => {
            const has = prev.includes(code);
            if (value === has) return prev;
            const next = value ? [...prev, code] : prev.filter((c) => c !== code);
            if (signedInRef.current) saveWatched(COURSE_SLUG, next);
            else saveGuestWatched(COURSE_SLUG, next);
            return next;
        });
    }, [COURSE_SLUG]);

    if (!current) return null;

    // A guest goes to the outro's public page when its main one is behind sign-in (e.g. Equilibrium).
    const outroTo = signedIn ? outro.to : outro.guestTo ?? outro.to;

    const isLast = currentIndex === episodes.length - 1;
    // No video yet but text to read: points + practice card take the player's place (CourseEpisode.points).
    const textOnly = isTextOnlyEpisode(current);
    const infographics = episodeInfographics(current);
    const courseTitle = courseName(t, course.slug, course.title);
    const episodeTitle = (e: { code: string; title: string }) => episodeName(t, COURSE_SLUG, e.code, e.title);
    const hasPoints = Boolean(current.points?.length);
    const hasDo = Boolean(current.askPrompt || current.practice);
    const isWatched = watched.includes(current.code);
    const watchedCount = episodes.filter((e) => watched.includes(e.code)).length;
    const progressPct = Math.round((watchedCount / episodes.length) * 100);

    const handleNext = () => {
        markWatched(current.code, true);
        goTo(currentIndex + 1);
    };

    return (
        <div className="p-4 pb-24 sm:p-6 lg:p-10 lg:pb-12 max-w-6xl mx-auto">
            <header className="mb-6">
                <div className="inline-flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4" style={{ color: "rgba(160, 109, 8, 0.85)" }} />
                    <span className="text-[10.5px]" style={EYEBROW_STYLE}>
                        {t(course.eyebrowKey ?? "course.eyebrow")}
                    </span>
                </div>
                <h1
                    className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] mb-2"
                    style={TITLE_STYLE}
                >
                    <span className="bg-clip-text text-transparent" style={GOLD_TEXT_STYLE}>
                        {courseTitle}
                    </span>
                </h1>
                {!videosOnly && <CourseVersionInfo course={course} />}
                <p className="text-base sm:text-lg italic max-w-2xl" style={BODY_STYLE}>
                    {t(course.taglineKey)}
                </p>
                {course.leadKey && !videosOnly && (
                    <p className="text-sm sm:text-base max-w-2xl mt-3" style={BODY_STYLE}>
                        {t(course.leadKey)}
                    </p>
                )}
                {/* The whole mini-training on one sheet (CourseConfig.infographic, issue #613); no image, no card. */}
                {course.infographic && !videosOnly && (
                    <section aria-label={t("course.wholeInfographic")} className="mt-4 max-w-2xl">
                        <InfographicLightbox
                            src={course.infographic}
                            title={courseTitle}
                            subtitle={t(course.taglineKey)}
                            heading={t("course.wholeInfographic")}
                            testId="course-infographic-card"
                        />
                    </section>
                )}
                {/* Back to the course's landing (/academy/<slug>, docs/templates/course-landing.md links checklist). */}
                {landingPath && (
                    <p className="mt-3 text-sm">
                        <Link
                            to={landingPath}
                            className="underline underline-offset-4 hover:opacity-80"
                            style={{ ...BODY_STYLE, textDecorationColor: "rgba(26,30,58,0.3)" }}
                        >
                            {t("course.aboutTraining", COURSE_LANDING_COPY.about)}
                        </Link>
                    </p>
                )}
            </header>

            {/* The layout shell takes about half of an iPad's width in landscape (rail and menu pane), so on a videos-only
                page the contents sit beside the episodes only where there is room for both (2xl), not from lg. */}
            <div
                className={cn(
                    "grid grid-cols-1 gap-6 lg:gap-8",
                    videosOnly ? "2xl:grid-cols-[minmax(0,1fr)_320px]" : "lg:grid-cols-[minmax(0,1fr)_320px]",
                )}
            >
                {/* Main column: episode header, 1 See (infographic), 2 Understand (video, points), 3 Do (Ask AI, practice), prev/next, CTA, practices */}
                <main className="min-w-0 space-y-6">
                    {/* The Intro comes before the first episode, on a videos-only page too (course-packaging etalon). */}
                    {currentIndex === 0 && <CourseIntro slug={COURSE_SLUG} modules={course.modules} title={course.title} packaging={course.packaging} />}
                    {videosOnly ? (
                        <CourseVideoList episodes={episodes} watched={watched} onToggleWatched={markWatched} titleOf={episodeTitle} />
                    ) : (
                    <>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                            <div className="text-[10.5px] mb-1" style={EYEBROW_STYLE}>
                                {`${current.code} · ${t("course.episodeOf", { current: currentIndex + 1, total: episodes.length })}`}
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-semibold leading-tight" style={TITLE_STYLE}>
                                {episodeTitle(current)}
                            </h2>
                            {current.promiseKey && (
                                <p className="mt-1 text-sm sm:text-base leading-snug" style={BODY_STYLE}>
                                    {t(current.promiseKey)}
                                </p>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => markWatched(current.code, !isWatched)}
                            aria-pressed={isWatched}
                            className={cn(
                                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors",
                                isWatched
                                    ? "bg-[rgba(212,175,55,0.18)] ring-1 ring-[rgba(212,175,55,0.6)]"
                                    : "bg-[rgba(212,175,55,0.06)] ring-1 ring-[rgba(212,175,55,0.22)] hover:bg-[rgba(212,175,55,0.12)]",
                            )}
                            style={{ ...EYEBROW_STYLE, color: "var(--skin-text-primary, #0a1628)", letterSpacing: "0.1em" }}
                        >
                            <Check className="w-3.5 h-3.5" />
                            {isWatched ? t("course.watched") : t("course.markWatched")}
                        </button>
                    </div>

                    {infographics.length > 0 && (
                        <section aria-labelledby="course-step-see" className="space-y-3" data-testid="step-see">
                            <h3 id="course-step-see" className="text-xl font-semibold" style={TITLE_STYLE}>
                                {t("course.stepNumbered", { n: 1, label: t("course.step.see") })}
                            </h3>
                            {infographics.map((src, index) => (
                                <InfographicLightbox
                                    key={`${current.code}:${src}`}
                                    src={src}
                                    title={episodeTitle(current)}
                                    subtitle={current.promiseKey ? t(current.promiseKey) : undefined}
                                    position={{ index, total: infographics.length }}
                                />
                            ))}
                        </section>
                    )}

                    <section aria-labelledby="course-step-understand" className="space-y-4" data-testid="step-understand">
                        <h3 id="course-step-understand" className="text-xl font-semibold" style={TITLE_STYLE}>
                            {t("course.stepNumbered", { n: 2, label: t("course.step.understand") })}
                        </h3>
                        {!textOnly && (
                            <div
                                className="relative w-full overflow-hidden rounded-2xl bg-black"
                                style={{ aspectRatio: "16 / 9", ...CARD_STYLE }}
                            >
                                {isEpisodeReady(current) ? (
                                    <iframe
                                        key={current.code}
                                        className="absolute inset-0 h-full w-full"
                                        src={youtubeEmbedUrl(current.youtubeId)}
                                        title={t("course.videoTitle", { title: episodeTitle(current) })}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                                        allowFullScreen
                                        referrerPolicy="strict-origin-when-cross-origin"
                                    />
                                ) : (
                                    <div
                                        className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center"
                                        role="status"
                                        data-testid="video-coming-soon"
                                        style={{ background: "linear-gradient(160deg, #0a1628 0%, #14243d 100%)", color: "rgba(255,255,255,0.85)" }}
                                    >
                                        <Video className="w-8 h-8 opacity-70" aria-hidden="true" />
                                        <p className="text-base sm:text-lg font-medium">{t("course.videoSoon")}</p>
                                        <p className="text-xs sm:text-sm opacity-70">{t("course.videoSoonHint")}</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {hasPoints && (
                            <section
                                className="rounded-2xl p-5 sm:p-7 liquid-glass-strong"
                                style={CARD_STYLE}
                                data-testid="episode-text"
                            >
                                <ul className="space-y-3 list-disc pl-5 text-base sm:text-lg leading-snug" style={BODY_STYLE}>
                                    {current.points?.map((point) => (
                                        <li key={point}>{point}</li>
                                    ))}
                                </ul>
                            </section>
                        )}
                    </section>

                    {hasDo && (
                        <section aria-labelledby="course-step-do" className="space-y-4" data-testid="step-do">
                            <h3 id="course-step-do" className="text-xl font-semibold" style={TITLE_STYLE}>
                                {t("course.stepNumbered", { n: 3, label: t("course.step.do") })}
                            </h3>
                            {current.askPrompt && (
                                <CourseAskAiCard
                                    key={current.code}
                                    code={current.code}
                                    prompt={current.askPrompt}
                                    context={askContext}
                                />
                            )}

                            {current.practice && (
                                <div
                                    className="rounded-xl p-4 ring-1 ring-[rgba(212,175,55,0.35)] bg-[rgba(212,175,55,0.08)]"
                                    data-testid="episode-practice"
                                >
                                    <div className="text-[10.5px] mb-1" style={EYEBROW_STYLE}>
                                        {t("course.practiceLabel")}
                                        {current.practiceDuration ? ` · ${current.practiceDuration}` : ""}
                                    </div>
                                    <p className="text-base leading-snug" style={BODY_STYLE}>
                                        {current.practice}
                                    </p>
                                </div>
                            )}
                        </section>
                    )}

                    <div className="flex items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => goTo(currentIndex - 1)}
                            disabled={currentIndex === 0}
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-opacity disabled:opacity-40 disabled:cursor-not-allowed ring-1 ring-[rgba(212,175,55,0.35)] hover:bg-[rgba(212,175,55,0.1)]"
                            style={{ color: "var(--skin-text-primary, #0a1628)" }}
                        >
                            <ChevronLeft className="w-4 h-4" />
                            {t("course.prev")}
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            disabled={isLast}
                            className="course-cta inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-sm font-semibold"
                        >
                            {t("course.next")}
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                    </>
                    )}

                    {(videosOnly || isLast) && userId !== undefined && (
                        userId
                            ? <CourseOutroAnswer key={JSON.stringify([COURSE_SLUG, userId])} course={course} />
                            : <p>{t("courses.outro.guest")}</p>
                    )}

                    {(videosOnly || isLast) && (
                        <section
                            className="rounded-2xl p-6 sm:p-8 text-center liquid-glass-strong"
                            style={CARD_STYLE}
                        >
                            <h3 className="text-2xl font-semibold mb-2" style={TITLE_STYLE}>
                                {t(outro.titleKey)}
                            </h3>
                            <p className="mb-5 italic" style={BODY_STYLE}>
                                {t(outro.bodyKey)}
                            </p>
                            <Link
                                to={outroTo}
                                className="course-cta inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                            >
                                {t(outro.buttonKey)}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </section>
                    )}

                    {course.practices.length > 0 && (
                    <section aria-labelledby="course-practices">
                        <h3 id="course-practices" className="text-xl font-semibold mb-1" style={TITLE_STYLE}>
                            {t("course.practices")}
                        </h3>
                        <p className="text-sm italic mb-3" style={BODY_STYLE}>
                            {t("course.practicesHint")}
                        </p>
                        <div className="space-y-4">
                            {course.practices.map((practice) => (
                                <div key={practice.id}>
                                    <div className="text-sm font-semibold mb-1.5" style={{ ...BODY_STYLE, fontWeight: 600 }}>
                                        {practice.duration} · {practice.title}
                                    </div>
                                    <iframe
                                        title={`${practice.duration} · ${practice.title}`}
                                        className="w-full rounded-xl"
                                        height={120}
                                        scrolling="no"
                                        allow="autoplay"
                                        loading="lazy"
                                        src={soundcloudEmbedUrl(practice.soundcloudUrl)}
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                    )}
                </main>

                {/* Sidebar: progress and episode list. The outro door shows once, after the last episode. */}
                <aside className={cn("space-y-4", videosOnly ? "2xl:sticky 2xl:top-6 2xl:self-start" : "lg:sticky lg:top-6 lg:self-start")}>
                    <div className="rounded-2xl p-4 liquid-glass-strong" style={CARD_STYLE}>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10.5px]" style={EYEBROW_STYLE}>
                                {t("course.contents")}
                            </span>{" "}
                            <span className="text-xs tabular-nums" style={BODY_STYLE}>
                                {t("course.progress", { done: watchedCount, total: episodes.length })}
                            </span>
                        </div>
                        <div
                            className="h-1.5 w-full rounded-full overflow-hidden mb-4"
                            style={{ background: "rgba(212, 175, 55, 0.16)" }}
                            role="progressbar"
                            aria-label={t("course.progress", { done: watchedCount, total: episodes.length })}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={progressPct}
                        >
                            <div
                                className="course-progress-fill h-full rounded-full transition-[width] duration-300"
                                style={{ width: `${progressPct}%` }}
                            />
                        </div>

                        <nav className="space-y-4 max-h-[60vh] overflow-y-auto pr-1" aria-label={t("course.contents")}>
                            {modules.map((module) => (
                                <div key={module.id}>
                                    <div className="text-[10.5px] mb-1.5" style={EYEBROW_STYLE}>
                                        {moduleName(t, module.id, module.title)}
                                    </div>
                                    <ul className="space-y-0.5">
                                        {module.episodes.map((episode) => {
                                            // Every episode is on a videos-only page: none is "the current one".
                                            const isCurrent = !videosOnly && episode.code === current.code;
                                            const done = watched.includes(episode.code);
                                            return (
                                                <li key={episode.code}>
                                                    <button
                                                        type="button"
                                                        onClick={() => goTo(episodes.indexOf(episode))}
                                                        aria-current={isCurrent ? "true" : undefined}
                                                        className={cn(
                                                            "w-full flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                                                            isCurrent
                                                                ? "bg-[rgba(212,175,55,0.18)] ring-1 ring-[rgba(212,175,55,0.55)]"
                                                                : "hover:bg-[rgba(212,175,55,0.08)]",
                                                        )}
                                                        style={{ color: "var(--skin-text-primary, #0a1628)" }}
                                                    >
                                                        <span
                                                            className={cn(
                                                                "mt-0.5 inline-flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full",
                                                                done && "course-dot-done",
                                                            )}
                                                            style={
                                                                done ? undefined : { boxShadow: "inset 0 0 0 1px rgba(212, 175, 55, 0.5)" }
                                                            }
                                                        >
                                                            {done && <Check className="w-2.5 h-2.5" />}
                                                        </span>
                                                        <span className="min-w-0 flex-1">
                                                            <span className="block text-[10px] tracking-wide opacity-60 tabular-nums">
                                                                {episode.code}
                                                            </span>{" "}
                                                            <span className={cn("block leading-snug", isCurrent && "font-semibold")}>
                                                                {episodeTitle(episode)}
                                                            </span>
                                                        </span>
                                                    </button>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            ))}
                        </nav>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default CoursePage;
