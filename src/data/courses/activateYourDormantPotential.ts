/**
 * Activate Your Dormant Potential — free mini-course content.
 *
 * ONE data file drives the whole course page (/grow/activate-your-dormant-potential).
 * Adding, replacing or reordering an episode is a one-line change here; adding
 * an infographic is one `infographic` field. No component edits.
 *
 *  - `youtubeId` starting with "TBD" = video not uploaded yet. The UI skips
 *    those episodes; replace the id with the real one and it appears.
 *  - `infographic` (optional) = image URL or /public path (or a list of them) shown under the player.
 *  - `points` / `practice` (optional) = an episode's text. With no video and at least one point, the
 *    episode shows its text in place of the player and is not hidden (hidden = no video AND no points).
 *  - Videos are Unlisted on YouTube; embedded via youtube-nocookie.com.
 *  - Episode titles stay English in every locale.
 */

import type { CourseConfig, CourseModule, CoursePractice } from "./types";

export type { CourseEpisode, CourseModule, CoursePractice } from "./types";

export const COURSE_SLUG = "activate-your-dormant-potential";
export const COURSE_PATH = `/grow/${COURSE_SLUG}`;
// Renamed from «Activate Your Dormant Potential» (Sasha, 2026-11-24). Slug and path stay, so saves and links keep working.
export const COURSE_TITLE = "Your Unfolding Potential";

export const COURSE_MODULES: CourseModule[] = [
    {
        id: "welcome",
        title: "Welcome",
        episodes: [{ code: "00", title: "Welcome", youtubeId: "S9WVr-8CkwE" }],
    },
    {
        id: "foundations",
        title: "Foundations",
        episodes: [
            { code: "F00", title: "Foundations: Introduction", youtubeId: "eVQvfsD36lA" },
            { code: "F01E01", title: "The Obvious Secrets of Growth", youtubeId: "cb5ANfGAtJo" },
            { code: "F01E02", title: "Dormant Potential", youtubeId: "3UUwOXDKMUw" },
            { code: "F01E03", title: "Growth Acceleration Cycle", youtubeId: "4BqbNTKfrXc" },
            { code: "F01E04", title: "The Five Paths of Growth", youtubeId: "j4ucFWx_rZ8" },
            { code: "F01E05", title: "The Body Path: Vitality", youtubeId: "RN3_qNKE2EI" },
            { code: "F01E06", title: "The Path to Emotional Mastery", youtubeId: "Dfn35sEs8eQ" },
            { code: "F01E07", title: "Mind Path: Guide to Clarity", youtubeId: "9UOu6tWXHSA" },
            { code: "F01E08", title: "The Genius Path", youtubeId: "LW7MT427bls" },
            { code: "F01E09", title: "Architecture of Spirit", youtubeId: "ZjzigAPA-LM" },
            { code: "F01E10", title: "Balanced Growth", youtubeId: "zLihfsE9M18" },
        ],
    },
    {
        id: "spirit",
        title: "Spirit",
        episodes: [
            { code: "S00", title: "Spirit: Introduction", youtubeId: "b3G9SFXzC3s" },
            { code: "S01E01", title: "The Meta-Abilities of Spirit", youtubeId: "DXO3qGGFEvk" },
            { code: "S01E02", title: "The Foundation of Presence", youtubeId: "jYRS2d6W0Gs" },
            { code: "S01E03", title: "Perceiving Quality", youtubeId: "SeypsSrhzqY" },
            { code: "S01E04", title: "The Master Practice", youtubeId: "TB-eIK2dgt8" },
            { code: "S01E05", title: "Heart Opening Protocol", youtubeId: "sLBNr2R1x88" },
            { code: "S01E06", title: "Meta-Awareness", youtubeId: "1S1Fwhewqbk" },
            { code: "S01E07", title: "Deciding by Feeling", youtubeId: "kYJYYgVBmZg" },
            { code: "S01E08", title: "Hearing Your Inner Wisdom", youtubeId: "UMAd9cFRQyw" },
            { code: "S01E09", title: "What Is Meditation, Really?", youtubeId: "yQqnlkkYScc" },
            { code: "S01E10", title: "Your Inner Map", youtubeId: "mJsziJmW4tY" },
        ],
    },
    {
        id: "mind",
        title: "Mind",
        episodes: [
            { code: "M00", title: "Mind: Introduction", youtubeId: "cu_6K9gK9NM" },
            { code: "M01E01", title: "What is Mind?", youtubeId: "6sK_LBoONZw" },
            { code: "M01E02", title: "Lenses of Perception", youtubeId: "f2j2iEjSNCo" },
            { code: "M01E03", title: "Recognizing Your Stage", youtubeId: "RCZ2Iw1l22Q" },
            { code: "M01E04", title: "Intentional Growth", youtubeId: "6z5znGbjn_Y" },
            { code: "M01E05", title: "Our Brain's Glitches", youtubeId: "xdgvjks7tQw" },
        ],
    },
    {
        id: "emotions",
        title: "Emotions",
        episodes: [
            { code: "E00", title: "Emotions: Introduction", youtubeId: "Hxp4T2DNHNY" },
            { code: "E01E01", title: "The Emotional Slider", youtubeId: "dnpYK7zQgak" },
            { code: "E01E02", title: "Recognizing Your Patterns", youtubeId: "Ms2cKJgZnoQ" },
            { code: "E01E03", title: "Processing Your Emotions", youtubeId: "6kUyXRDfip0" },
            { code: "E01E04", title: "Mastering the Storm", youtubeId: "wSAcVg3oF6o" },
        ],
    },
    {
        id: "body",
        title: "Body",
        episodes: [
            { code: "B00", title: "Body: Introduction", youtubeId: "PKlgvZMAx-c" },
            { code: "B01E01", title: "Body Path: Your Foundation", youtubeId: "A3en7avoljE" },
            { code: "B01E02", title: "Physical Mastery Foundations", youtubeId: "-XzXV9TR9z4" },
            { code: "B01E03", title: "Listening to Your Body", youtubeId: "Pr5E3a1oz5U" },
            // Text signed by Sasha 2026-11-26 11:47, verbatim (issue #540). Codes B02E01/B02E02: proposed, for Sasha to confirm.
            // Videos (NotebookLM micro-modules, YouTube unlisted) set in issue #635; the player replaces the text view,
            // and points / practice / cards stay in the data (CourseEpisode.points).
            {
                code: "B02E01",
                title: "Excitement as a body signal",
                youtubeId: "UaioNWyXiWU",
                infographic: "/infographics/courses/activate-your-dormant-potential/B01.png", // card B01 v3.4 (#569, #591), EN; ES and RU copies sit beside it as B01.es.png, B01.ru.png (not wired: one field, no locale switch yet)
                points: [
                    "Excitement is a body signal: the felt sense of passion points to your next step.",
                    "Follow it until it fades on its own, not until fear dampens it.",
                    "Borrowed beliefs feel heavy; your own weigh nothing.",
                ],
                practice:
                    "Notice which option in front of you makes your body light up; take the smallest step on it today.",
                practiceDuration: "60 s",
            },
            {
                code: "B02E02",
                title: "Energy is received",
                youtubeId: "ZCM-F9oUs-U",
                infographic: [
                    "/infographics/courses/activate-your-dormant-potential/B02.png", // card B02 v3 (#569), EN
                    "/infographics/courses/activate-your-dormant-potential/B03.png", // card B03 v1 (#569), EN
                ],
                points: [
                    "Your body is a river, not a battery: it receives energy and releases it.",
                    "Tiredness is blockage, not lack of fuel: remove before you add.",
                    "Breathe into the belly: heaven and earth meet in the hara.",
                    "Eat simple, local, seasonal; notice what leaves you heavy.",
                ],
                practice:
                    "Ten slow breaths into the belly; name one thing to remove this week (food, thought, held emotion).",
                practiceDuration: "60 s",
            },
        ],
    },
    {
        id: "genius",
        title: "Genius",
        episodes: [
            { code: "G00", title: "Genius: Introduction", youtubeId: "Cz8kX6vzzmY" },
            { code: "G01E01", title: "The Architecture of Genius", youtubeId: "RVJqfZ7Z2Vk" },
            { code: "G01E02", title: "Finding Your Zone of Genius", youtubeId: "4p-9HA_6Weg" },
            { code: "G01E03", title: "Forging Your Genius Offer", youtubeId: "Ja710hx_46A" },
            { code: "G01E04", title: "Unmasking Your Genius", youtubeId: "Nq68Ltr3Fyc" },
            { code: "G01E05", title: "Living Your Genius", youtubeId: "_SI1nwk_ZTs" },
            { code: "G01E06", title: "The Blueprint of Genius", youtubeId: "XDWNnouwsBU" },
        ],
    },
    {
        id: "closing",
        title: "Closing",
        episodes: [
            { code: "Z01", title: "Continue? Yes or No", youtubeId: "my9SDKCbKPk" },
            { code: "Z02", title: "How to Integrate This Knowledge", youtubeId: "4h89Z7yshtc" },
        ],
    },
];

export const COURSE_PRACTICES: CoursePractice[] = [
    {
        id: "five-breaths",
        duration: "1 min",
        title: "Experience 5 Breaths",
        soundcloudUrl: "https://soundcloud.com/konstantinovaleksandr/quest-4-experience-5-breaths",
    },
    {
        id: "symmetric-breaths",
        duration: "5 min",
        title: "29 Symmetric Breaths",
        soundcloudUrl: "https://soundcloud.com/konstantinovaleksandr/29-symmetric-breaths",
    },
];

export const ACTIVATE_YOUR_DORMANT_POTENTIAL: CourseConfig = {
    slug: COURSE_SLUG,
    title: COURSE_TITLE,
    // «Mini-training» is the word for ADP in UI copy (course-from-source.md §Words; issue #523).
    eyebrowKey: "course.eyebrowMiniTraining",
    version: "1.1",
    updatedAt: "2026-11-29",
    changelog: [
        { version: "1.0", date: "2026-11-25", summary: "First public version" },
        { version: "1.1", date: "2026-11-28", summary: "Body: two new episodes, after Bashar and Michio Kushi" },
        {
            version: "1.1",
            date: "2026-11-29",
            summary: "Body: videos added to B02E01 Excitement as a body signal and B02E02 Energy is received",
        },
    ],
    level: "Fundamental",
    category: "General",
    taglineKey: "course.tagline",
    modules: COURSE_MODULES,
    practices: COURSE_PRACTICES,
};
