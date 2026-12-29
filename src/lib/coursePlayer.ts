/**
 * coursePlayer.ts — pure helpers for the course page (no React).
 * Content lives in src/data/courses/*; this file only filters and stores.
 */
import type { CourseEpisode, CourseModule } from "@/data/courses/types";

const hasNoVideoId = (episode: CourseEpisode): boolean => {
    const id = episode.youtubeId.trim();
    return id === "" || id.toUpperCase().startsWith("TBD");
};

/** An episode with at least one point of text (see `CourseEpisode.points`). */
const hasPoints = (episode: CourseEpisode): boolean => (episode.points?.length ?? 0) > 0;

/**
 * Episodes whose YouTube id starts with "TBD" are placeholders, hidden in the UI, unless they carry
 * text: hidden only when there is no video AND no points.
 */
export const isEpisodePublished = (episode: CourseEpisode): boolean =>
    !episode.youtubeId.toUpperCase().startsWith("TBD") || hasPoints(episode);

/**
 * An episode with an empty `youtubeId` is listed, but its video is not uploaded yet: the player
 * shows a calm "Video coming soon" state instead of an embed. ("TBD…" ids stay hidden, unless the
 * episode has points.) True only when there is a real video id to embed.
 */
export const isEpisodeReady = (episode: CourseEpisode): boolean => !hasNoVideoId(episode);

/** No video yet but text to read: the page shows points, practice and infographic(s) instead of the player. */
export const isTextOnlyEpisode = (episode: CourseEpisode): boolean => hasNoVideoId(episode) && hasPoints(episode);

/** `infographic` as a list: none, one or several images, in order. */
export const episodeInfographics = (episode: CourseEpisode): string[] =>
    episode.infographic === undefined ? [] : Array.isArray(episode.infographic) ? episode.infographic : [episode.infographic];

/** Modules reduced to published episodes; modules left empty are dropped. */
export const getPublishedModules = (modules: CourseModule[]): CourseModule[] =>
    modules
        .map((m) => ({ ...m, episodes: m.episodes.filter(isEpisodePublished) }))
        .filter((m) => m.episodes.length > 0);

export const flattenEpisodes = (modules: CourseModule[]): CourseEpisode[] =>
    modules.flatMap((m) => m.episodes);

export const youtubeEmbedUrl = (youtubeId: string): string =>
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?rel=0&modestbranding=1`;

/** A packaging video id that is real: not empty, not a "TBD…" placeholder. */
export const isPackagingVideoReady = (youtubeId: string | undefined): youtubeId is string => {
    const id = youtubeId?.trim() ?? "";
    return id !== "" && !id.toUpperCase().startsWith("TBD");
};

export const soundcloudEmbedUrl = (trackUrl: string): string =>
    `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%23d4af37&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false`;

const progressKey = (courseSlug: string) => `course-progress:${courseSlug}`;
/** A guest's watched list lives apart from the account's, so signing in can merge it. */
const guestProgressKey = (courseSlug: string) => `course-progress-guest:${courseSlug}`;
const lastKey = (courseSlug: string) => `course-last:${courseSlug}`;

const readList = (key: string): string[] => {
    try {
        const raw = window.localStorage.getItem(key);
        const parsed: unknown = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed.filter((c): c is string => typeof c === "string") : [];
    } catch {
        return [];
    }
};

const writeList = (key: string, watched: string[]): void => {
    try {
        window.localStorage.setItem(key, JSON.stringify(watched));
    } catch {
        // Private mode / quota — progress is a convenience, never fatal.
    }
};

/** Signed-in users' watched episodes (the key this player has always used). */
export const loadWatched = (courseSlug: string): string[] => readList(progressKey(courseSlug));

export const saveWatched = (courseSlug: string, watched: string[]): void =>
    writeList(progressKey(courseSlug), watched);

/** A signed-out visitor's watched episodes. */
export const loadGuestWatched = (courseSlug: string): string[] => readList(guestProgressKey(courseSlug));

export const saveGuestWatched = (courseSlug: string, watched: string[]): void =>
    writeList(guestProgressKey(courseSlug), watched);

/**
 * On sign-in: fold the guest's watched episodes into the account's list (union, account order
 * first) and drop the guest copy. Returns the account list. Nothing guest-side is lost: if the
 * account write fails, the guest copy stays.
 */
export const mergeGuestWatched = (courseSlug: string): string[] => {
    const account = loadWatched(courseSlug);
    const guest = loadGuestWatched(courseSlug);
    if (guest.length === 0) return account;
    const merged = [...account, ...guest.filter((c) => !account.includes(c))];
    saveWatched(courseSlug, merged);
    if (loadWatched(courseSlug).length === merged.length) {
        try {
            window.localStorage.removeItem(guestProgressKey(courseSlug));
        } catch {
            // see writeList
        }
    }
    return merged;
};

export const loadLastEpisode = (courseSlug: string): string | null => {
    try {
        return window.localStorage.getItem(lastKey(courseSlug));
    } catch {
        return null;
    }
};

export const saveLastEpisode = (courseSlug: string, code: string): void => {
    try {
        window.localStorage.setItem(lastKey(courseSlug), code);
    } catch {
        // see saveWatched
    }
};
