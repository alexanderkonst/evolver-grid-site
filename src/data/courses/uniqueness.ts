/**
 * Uniqueness — mini-training of Founder Academy, Level 1 (Training 3 of 5).
 * Canon names: EN "Uniqueness", RU «Уникальность», ES «Unicidad» (docs/canon/glossary.md).
 * Renamed by Sasha 2026-12-28 16:15 CST: «zone of genius давай переназовем согласно нашей лингвистике в уникальность».
 * "Zone of Genius" stays only as the title of the source recording and the name of the live tool (not renamed).
 *
 * ONE data file drives the course page (/grow/uniqueness). Not wired yet: the page, route, store entry,
 * skill-tree shift and icon come from build issue #1076 (row-36a) (same pattern as InspiritedLeadership.tsx).
 * Until then the course is unlisted.
 *  - `youtubeId` starting with "TBD" = not uploaded yet; the UI skips it.
 *  - Episode titles stay English in every locale.
 * Source: Sasha's live session "Training 3 // ZONE OF GENIUS // Founder Academy Level 1"
 * (YouTube 3o7TTku2olo). Episode texts, renderings, Ask AI and NotebookLM production:
 * docs/courses/uniqueness/course.md (v1.0 draft, 2026-12-28, unsigned).
 */
import type { CourseConfig, CourseModule } from "./types";

export const UQ_COURSE_SLUG = "uniqueness";
export const UQ_COURSE_PATH = `/grow/${UQ_COURSE_SLUG}`;
export const UQ_COURSE_TITLE = "Uniqueness";

export const UQ_COURSE_MODULES: CourseModule[] = [
    {
        id: "why-uniqueness",
        title: "Why Uniqueness",
        episodes: [
            {
                code: "U01E01",
                title: "Seven Uses",
                youtubeId: "Fop2YAmHfZw",
                askPrompt: "Ask me 2 short questions about my work, then tell me which of these seven uses I would feel first if I could say what I do best: communicate it, faster-growing competences, more output, more flow, monetizing, more excitement, more clarity and direction. Up to 5 lines.",
            },
            {
                code: "U01E02",
                title: "Clear the Mess",
                youtubeId: "83sn8p-FBtM",
                askPrompt: "Ask me to write my purpose and my mission in one sentence each. Then tell me which of these words I mixed up: purpose, mission, gift, passion, strengths, talents. Say it kindly and plainly. Up to 5 lines.",
            },
            {
                code: "U01E03",
                title: "The Path of Least Resistance",
                youtubeId: "vU6kJhfwrNM",
                askPrompt: "Ask me 3 short questions about last week, then name the moment I was closest to my path of least resistance: loving it, natural, of service, best results, flow. Up to 5 lines.",
            },
            {
                code: "U01E04",
                title: "No Magic Pill",
                youtubeId: "AAgvx4OCR8o",
                askPrompt: "Here is one thing I do that feels most natural to me: ____. Ask me 1 question, then name one way to recognize, accept and trust it this week, and one ordinary chore I will still simply do. Up to 5 lines.",
            },
        ],
    },
    {
        id: "the-map",
        title: "The Map",
        episodes: [
            {
                code: "U02E01",
                title: "Five Stages of Uniqueness",
                youtubeId: "JUD5qMxI3Bk",
                askPrompt: "Here are five stages of uniqueness: living without asking what I'm good at; asking; initiation; integrating with the world; authentic, embodied self-expression. Ask me 3 questions, then name the stage I'm likely in and what the next one asks of me. Up to 5 lines.",
            },
            {
                code: "U02E02",
                title: "Purpose and Mission",
                youtubeId: "n20jPVgq_K4",
                askPrompt: "My mission: {mission}. Ask me 1 question, then name 2 roles that would match my purpose and 2 tasks or projects that would match my mission. Keep roles and tasks apart. Up to 5 lines.",
            },
            {
                code: "U02E03",
                title: "I Like to Understand",
                youtubeId: "22tFDFFmyXU",
                askPrompt: "Ask me about one moment when I lost track of time doing something. Then put what I loved in it into one word, then into three words with a verb, the way a first insight gets more precise. Up to 5 lines.",
            },
        ],
    },
    {
        id: "name-it",
        title: "Name It",
        episodes: [
            {
                code: "U03E01",
                title: "Eighty-One Talents, Then Three",
                youtubeId: "QozCugfbcZw",
                askPrompt: "Ask me 5 quick questions, one at a time, each offering 2 activities to choose by excitement, not by reason. Then name the 3 kinds of talent I seem most drawn to. Up to 5 lines.",
            },
            {
                code: "U03E02",
                title: "One Sentence, One Sequence",
                youtubeId: "NEW5nTnOEy4",
                askPrompt: "My top three talents: ____. Ask me 1 question about how I use them, then put them in the order I likely engage them, and write one sentence starting 'I'm in my uniqueness when I'. Up to 5 lines.",
            },
            {
                code: "U03E03",
                title: "Feelings Are the Truth",
                youtubeId: "PVXohcPStzY",
                askPrompt: "I just recalled a moment for one of my talents: ____. The feeling: ____. Ask me 1 question to sharpen the feeling, then give me 3 precise words for it. Up to 5 lines.",
            },
        ],
    },
    {
        id: "live-it",
        title: "Live It",
        episodes: [
            {
                code: "U04E01",
                title: "Self-Understanding Personalizes AI",
                youtubeId: "SPQulBEHodw",
                askPrompt: "My top three talents, in the order I use them: ____. Knowing only this, give me one hyper-personalized recommendation each for career, lifestyle, relationships, creative expression and health. Up to 5 lines.",
            },
            {
                code: "U04E02",
                title: "From Uniqueness to a Dream Job",
                youtubeId: "6BU7TpIDnxs",
                askPrompt: "My top three talents: ____. My interests: ____. Suggest 3 roles that fit, 2 lesser-known companies for each (not household names) with one line on why, and who to ask for a virtual coffee chat. Up to 5 lines.",
            },
            {
                code: "U04E03",
                title: "A Never-Ending Journey",
                youtubeId: "h2SZZJApxlg",
                askPrompt: "My top three talents, in the order I use them: ____. The episode and feeling I found for each: ____. Write my uniqueness in one sentence starting 'I'm in my uniqueness when I', then name one role and one project where I could live it this month, and my first step. Up to 5 lines.",
            },
        ],
    },
];

export const UNIQUENESS: CourseConfig = {
    slug: UQ_COURSE_SLUG,
    title: UQ_COURSE_TITLE,
    version: "1.0",
    updatedAt: "2026-12-28",
    changelog: [
        { version: "1.0", date: "2026-12-28", summary: "First public version" },
    ],
    level: "Fundamental",
    category: "General",
    eyebrowKey: "courseUq.eyebrow",
    taglineKey: "courseUq.tagline",
    leadKey: "courseUq.lead",
    modules: UQ_COURSE_MODULES,
    practices: [],
};
