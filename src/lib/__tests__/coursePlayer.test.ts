// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import {
    COURSE_MODULES,
    COURSE_PATH,
    COURSE_SLUG,
} from "@/data/courses/activateYourDormantPotential";
import {
    episodeInfographics,
    flattenEpisodes,
    getPublishedModules,
    isEpisodePublished,
    isEpisodeReady,
    isTextOnlyEpisode,
    loadGuestWatched,
    loadLastEpisode,
    loadWatched,
    mergeGuestWatched,
    saveGuestWatched,
    saveLastEpisode,
    saveWatched,
    soundcloudEmbedUrl,
    youtubeEmbedUrl,
} from "@/lib/coursePlayer";
import { pathUsesLayoutShell } from "@/lib/shellRoutes";

describe("course data", () => {
    it("has unique episode codes", () => {
        const codes = flattenEpisodes(COURSE_MODULES).map((e) => e.code);
        expect(new Set(codes).size).toBe(codes.length);
    });

    it("lives at the public GROW route inside the shell", () => {
        expect(COURSE_PATH).toBe("/grow/activate-your-dormant-potential");
        expect(pathUsesLayoutShell(COURSE_PATH)).toBe(true);
    });
});

describe("getPublishedModules", () => {
    it("skips TBD episodes and drops modules left empty", () => {
        // Synthetic modules: the ADP data no longer carries TBD placeholders (every episode has a video or text).
        const modules = [
            { id: "welcome", title: "W", episodes: [{ code: "W", title: "W", youtubeId: "TBD-W" }] },
            {
                id: "main",
                title: "M",
                episodes: [
                    { code: "A", title: "A", youtubeId: "abc" },
                    { code: "B", title: "B", youtubeId: "TBD-B" },
                ],
            },
        ];
        const published = getPublishedModules(modules);
        expect(published.map((m) => m.id)).toEqual(["main"]);
        expect(flattenEpisodes(published).map((e) => e.code)).toEqual(["A"]);
    });

    it("publishes every episode of the ADP course data", () => {
        const all = flattenEpisodes(COURSE_MODULES);
        expect(flattenEpisodes(getPublishedModules(COURSE_MODULES)).map((e) => e.code)).toEqual(all.map((e) => e.code));
    });

    it("shows an episode as soon as its TBD id is replaced", () => {
        const modules = [
            { id: "m", title: "M", episodes: [{ code: "A", title: "A", youtubeId: "TBD-A" }] },
        ];
        expect(getPublishedModules(modules)).toEqual([]);
        modules[0].episodes[0].youtubeId = "abc123";
        expect(flattenEpisodes(getPublishedModules(modules)).map((e) => e.code)).toEqual(["A"]);
        expect(isEpisodePublished(modules[0].episodes[0])).toBe(true);
    });
});

describe("text-only episodes (points, no video)", () => {
    const base = { code: "T", title: "T" };

    it("hides an episode only when it has no video AND no points", () => {
        expect(isEpisodePublished({ ...base, youtubeId: "TBD-T" })).toBe(false);
        expect(isEpisodePublished({ ...base, youtubeId: "TBD-T", points: [] })).toBe(false);
        expect(isEpisodePublished({ ...base, youtubeId: "TBD-T", points: ["One idea."] })).toBe(true);
        expect(isEpisodePublished({ ...base, youtubeId: "", points: ["One idea."] })).toBe(true);
    });

    it("keeps the empty-video 'coming soon' state for episodes without points", () => {
        const soon = { ...base, youtubeId: "" };
        expect(isEpisodePublished(soon)).toBe(true);
        expect(isTextOnlyEpisode(soon)).toBe(false);
    });

    it("is text-only when the video is missing (empty or TBD) and points exist", () => {
        expect(isTextOnlyEpisode({ ...base, youtubeId: "", points: ["a"] })).toBe(true);
        expect(isTextOnlyEpisode({ ...base, youtubeId: "TBD-T", points: ["a"] })).toBe(true);
        expect(isEpisodeReady({ ...base, youtubeId: "TBD-T", points: ["a"] })).toBe(false);
    });

    it("plays the video when there is one, even with points", () => {
        expect(isTextOnlyEpisode({ ...base, youtubeId: "abc", points: ["a"] })).toBe(false);
        expect(isEpisodeReady({ ...base, youtubeId: "abc", points: ["a"] })).toBe(true);
    });

    it("lists one or several infographics as an array", () => {
        expect(episodeInfographics({ ...base, youtubeId: "x" })).toEqual([]);
        expect(episodeInfographics({ ...base, youtubeId: "x", infographic: "/a.png" })).toEqual(["/a.png"]);
        expect(episodeInfographics({ ...base, youtubeId: "x", infographic: ["/a.png", "/b.png"] })).toEqual([
            "/a.png",
            "/b.png",
        ]);
    });
});

describe("ADP Body module", () => {
    const body = COURSE_MODULES.find((m) => m.id === "body")!;

    it("ends with the two new episodes, after the existing Body episodes", () => {
        expect(body.episodes.map((e) => e.code)).toEqual(["B00", "B01E01", "B01E02", "B01E03", "B02E01", "B02E02"]);
        const [excitement, energy] = body.episodes.slice(-2);
        expect(excitement.title).toBe("Excitement as a body signal");
        expect(energy.title).toBe("Energy is received");
        expect(excitement.points).toHaveLength(3);
        expect(energy.points).toHaveLength(4);
    });

    it("embeds the two unlisted videos (issue #635), so the player replaces the text view", () => {
        const [excitement, energy] = body.episodes.slice(-2);
        expect(excitement.youtubeId).toBe("UaioNWyXiWU");
        expect(energy.youtubeId).toBe("ZCM-F9oUs-U");
        expect(isEpisodeReady(excitement) && isEpisodeReady(energy)).toBe(true);
        expect(isTextOnlyEpisode(excitement) || isTextOnlyEpisode(energy)).toBe(false);
        expect(youtubeEmbedUrl(excitement.youtubeId)).toBe(
            "https://www.youtube-nocookie.com/embed/UaioNWyXiWU?rel=0&modestbranding=1",
        );
    });

    it("shows both new episodes in the published list, in order", () => {
        const codes = flattenEpisodes(getPublishedModules(COURSE_MODULES)).map((e) => e.code);
        expect(codes.indexOf("B02E01")).toBe(codes.indexOf("B01E03") + 1);
        expect(codes.indexOf("B02E02")).toBe(codes.indexOf("B02E01") + 1);
    });
});

describe("embed urls", () => {
    it("uses youtube-nocookie with rel=0 and modestbranding=1", () => {
        expect(youtubeEmbedUrl("cb5ANfGAtJo")).toBe(
            "https://www.youtube-nocookie.com/embed/cb5ANfGAtJo?rel=0&modestbranding=1",
        );
    });

    it("wraps a SoundCloud track in the w.soundcloud.com player", () => {
        const url = soundcloudEmbedUrl("https://soundcloud.com/a/b");
        expect(url.startsWith("https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Fa%2Fb")).toBe(true);
    });
});

describe("progress storage", () => {
    beforeEach(() => window.localStorage.clear());

    it("persists watched episodes across loads", () => {
        expect(loadWatched(COURSE_SLUG)).toEqual([]);
        saveWatched(COURSE_SLUG, ["F01E01", "F01E02"]);
        expect(loadWatched(COURSE_SLUG)).toEqual(["F01E01", "F01E02"]);
    });

    it("ignores corrupt storage", () => {
        window.localStorage.setItem(`course-progress:${COURSE_SLUG}`, "{not json");
        expect(loadWatched(COURSE_SLUG)).toEqual([]);
        window.localStorage.setItem(`course-progress:${COURSE_SLUG}`, JSON.stringify({ a: 1 }));
        expect(loadWatched(COURSE_SLUG)).toEqual([]);
    });

    it("keeps a guest's watched episodes across a reload, apart from the account's", () => {
        saveGuestWatched(COURSE_SLUG, ["F01E01"]);
        expect(loadGuestWatched(COURSE_SLUG)).toEqual(["F01E01"]);
        expect(loadWatched(COURSE_SLUG)).toEqual([]);
    });

    it("merges the guest's episodes into the account on sign-in, without duplicates", () => {
        saveWatched(COURSE_SLUG, ["F01E02", "F01E01"]);
        saveGuestWatched(COURSE_SLUG, ["F01E01", "F01E03"]);
        expect(mergeGuestWatched(COURSE_SLUG)).toEqual(["F01E02", "F01E01", "F01E03"]);
        expect(loadWatched(COURSE_SLUG)).toEqual(["F01E02", "F01E01", "F01E03"]);
        expect(loadGuestWatched(COURSE_SLUG)).toEqual([]);
    });

    it("merge with no guest list leaves the account list as it is", () => {
        saveWatched(COURSE_SLUG, ["F01E01"]);
        expect(mergeGuestWatched(COURSE_SLUG)).toEqual(["F01E01"]);
    });

    it("remembers the last episode", () => {
        expect(loadLastEpisode(COURSE_SLUG)).toBeNull();
        saveLastEpisode(COURSE_SLUG, "S01E03");
        expect(loadLastEpisode(COURSE_SLUG)).toBe("S01E03");
    });
});
