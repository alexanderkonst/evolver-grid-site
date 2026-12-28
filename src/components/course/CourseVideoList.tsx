/**
 * CourseVideoList — the "videos only" layout of a course page (CourseConfig.videosOnly, issue #688).
 *
 * Every published episode is one block: its title, one short line (the promise, when the episode has one),
 * its infographic button (opens full screen) and its video. No points, no practice card, no See / Understand / Do
 * headings, no Ask AI card. The content data stays as it is; this layout just does not render those fields.
 *
 * All episodes sit on one page, so the embeds mount one by one as they come near the screen (a page of twelve
 * YouTube players at once is heavy for an iPad). A browser with no IntersectionObserver mounts them at once.
 */
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, Video } from "lucide-react";
import type { CourseEpisode } from "@/data/courses/types";
import InfographicLightbox from "@/components/course/InfographicLightbox";
import { episodeInfographics, isEpisodeReady, youtubeEmbedUrl } from "@/lib/coursePlayer";
import { BODY_STYLE, EYEBROW_STYLE, TITLE_STYLE } from "@/pages/Library";
import { cn } from "@/lib/utils";

const CARD_STYLE: React.CSSProperties = {
    boxShadow: "0 8px 24px -12px rgba(10, 22, 40, 0.18), 0 0 0 1px rgba(212, 175, 55, 0.22)",
};

/** Start loading a player this far (px) before it scrolls into view. */
const PRELOAD_MARGIN = "800px 0px";

export const episodeAnchorId = (code: string) => `ep-${code}`;

const EpisodeVideo = ({ episode, title }: { episode: CourseEpisode; title: string }) => {
    const { t } = useTranslation();
    const frameRef = useRef<HTMLDivElement>(null);
    // No IntersectionObserver (or no window, as in static markup): mount at once.
    const [near, setNear] = useState(() => typeof IntersectionObserver === "undefined");

    useEffect(() => {
        if (near) return;
        const node = frameRef.current;
        if (!node) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setNear(true);
                    observer.disconnect();
                }
            },
            { rootMargin: PRELOAD_MARGIN },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [near]);

    return (
        <div
            ref={frameRef}
            className="relative w-full overflow-hidden rounded-2xl bg-black"
            style={{ aspectRatio: "16 / 9", ...CARD_STYLE }}
            data-testid={`episode-video-${episode.code}`}
        >
            {isEpisodeReady(episode) ? (
                near && (
                    <iframe
                        className="absolute inset-0 h-full w-full"
                        src={youtubeEmbedUrl(episode.youtubeId)}
                        title={t("course.videoTitle", { title })}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                    />
                )
            ) : (
                <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center"
                    role="status"
                    data-testid="video-coming-soon"
                    style={{ background: "linear-gradient(160deg, #0a1628 0%, #14243d 100%)", color: "rgba(255,255,255,0.85)" }}
                >
                    <Video className="w-8 h-8 opacity-70" aria-hidden="true" />
                    <p className="text-base sm:text-lg font-medium">{t("course.videoSoon")}</p>
                </div>
            )}
        </div>
    );
};

interface Props {
    episodes: CourseEpisode[];
    watched: string[];
    onToggleWatched: (code: string, value: boolean) => void;
    /** The episode title in the active language. Omitted = the data's English title. */
    titleOf?: (episode: CourseEpisode) => string;
}

const CourseVideoList = ({ episodes, watched, onToggleWatched, titleOf = (episode) => episode.title }: Props) => {
    const { t } = useTranslation();

    return (
        <div className="space-y-12">
            {episodes.map((episode, index) => {
                const isWatched = watched.includes(episode.code);
                const infographics = episodeInfographics(episode);
                return (
                    <section
                        key={episode.code}
                        id={episodeAnchorId(episode.code)}
                        aria-labelledby={`${episodeAnchorId(episode.code)}-title`}
                        className="scroll-mt-6 space-y-4"
                        data-testid={`episode-${episode.code}`}
                    >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="min-w-0">
                                <div className="text-[10.5px] mb-1" style={EYEBROW_STYLE}>
                                    {`${episode.code} · ${t("course.episodeOf", { current: index + 1, total: episodes.length })}`}
                                </div>
                                <h2
                                    id={`${episodeAnchorId(episode.code)}-title`}
                                    className="text-2xl sm:text-3xl font-semibold leading-tight"
                                    style={TITLE_STYLE}
                                >
                                    {titleOf(episode)}
                                </h2>
                                {episode.promiseKey && (
                                    <p className="mt-1 text-sm sm:text-base leading-snug" style={BODY_STYLE}>
                                        {t(episode.promiseKey)}
                                    </p>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={() => onToggleWatched(episode.code, !isWatched)}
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

                        {infographics.map((src, i) => (
                            <InfographicLightbox
                                key={`${episode.code}:${src}`}
                                src={src}
                                title={titleOf(episode)}
                                cardLabel={t("course.infographic")}
                                position={{ index: i, total: infographics.length }}
                                testId="infographic-card"
                            />
                        ))}

                        <EpisodeVideo episode={episode} title={titleOf(episode)} />
                    </section>
                );
            })}
        </div>
    );
};

export default CourseVideoList;
