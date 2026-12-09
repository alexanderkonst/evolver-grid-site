/**
 * Nature · Aligns You With Natural Rhythms — free mini-training content.
 *
 * ONE data file drives the whole course page (/grow/nature), rendered by
 * src/pages/CoursePage.tsx. Same rules as consciousnessMeetsScience.ts:
 *  - Episode codes and titles stay English in every locale.
 *  - Promise lines are i18n (`courseNature.promise.<code>`, en / ru / es).
 *  - `youtubeId` "" = the video is not uploaded yet: the player shows a calm
 *    "Video coming soon" state, no broken embed (isEpisodeReady in src/lib/coursePlayer.ts).
 *    Hark posts the ids on the PR; fill them here. Videos are Unlisted on YouTube.
 *    All 12 filled (final set, Sasha 2026-11-28). To swap a video, edit that episode's `youtubeId` line.
 *  - The month module is named "Moon" (Sasha, 2026-11-27, changelog 0.4 of the source doc).
 *  - `infographic` = "/infographics/courses/nature/<code>.png", copied from
 *    docs/assets/infographics/book/nature/<code>.png (kit v4, PR #557; course-update.md step 6 default).
 *  - `CourseConfig.infographic` = the whole-course sheet N00 (issue #613), copied from
 *    docs/assets/infographics/book/nature/N00.png to /infographics/courses/nature/N00.png.
 *  - `points` (2-3 bullets) and `practice` (+ `practiceDuration`) per episode come only from the episode's
 *    **Text:** in section 6 of the doc, mirrored there as **Points:** / **Practice:** (v1.1, issue #598). English only, like titles.
 *  - `askPrompt` is the Ask AI prompt of section 6, with tokens the platform fills
 *    (src/lib/courseAskAi.ts). Text signed by Sasha 2026-11-27.
 * Source: docs/08-content/nature_mini_training.md (sections 4, 6, 7).
 * Template followed: docs/templates/course-update.md (steps 6-8), course-landing.md.
 */
import type { CourseConfig, CourseModule } from "./types";

export const NATURE_COURSE_SLUG = "nature";
export const NATURE_COURSE_PATH = `/grow/${NATURE_COURSE_SLUG}`;
export const NATURE_COURSE_TITLE = "Nature";
/** The door at the end of the last episode: Equilibrium, the watch that reads the four rhythms daily. */
export const NATURE_OUTRO_PATH = "/build/equilibrium";
/** /build/equilibrium sits behind sign-in and bounces a guest to the Zone of Genius funnel; /equilibrium is the public clock. */
export const NATURE_OUTRO_GUEST_PATH = "/equilibrium";

export const NATURE_COURSE_MODULES: CourseModule[] = [
    {
        id: "intro",
        title: "Intro",
        episodes: [
            {
                code: "N01",
                title: "Nothing Is Wrong With You",
                youtubeId: "RicCzZRxxdY",
                promiseKey: "courseNature.promise.N01",
                infographic: "/infographics/courses/nature/N01.png",
                points: [
                    "Some days flow and some don't; usually nothing is wrong with you.",
                    "You feel the rhythms of the day, the week, the moon and your year.",
                    "Three degrees: unconscious, conscious, collaboration. Recognition alone dissolves the shame.",
                ],
                practice: "Next time a day feels off, say: 'oh, today is the New Moon, I'm supposed to feel like this.'",
                practiceDuration: "1 min",
                askPrompt:
                    "Recall a week when I felt 'wrong' for no clear reason. Ask me 2 short questions to see if it matched a natural low (time of day, the moon, the season, the end of my personal year). Up to 5 lines.",
            },
        ],
    },
    {
        id: "year",
        title: "Year",
        episodes: [
            {
                code: "Y01",
                title: "Your Year Starts on Your Birthday",
                youtubeId: "8IlTh1PDwCg",
                promiseKey: "courseNature.promise.Y01",
                infographic: "/infographics/courses/nature/Y01.png",
                points: [
                    "Your year starts on your birthday and has five phases.",
                    "Fresh start, big push, steady stretch, harvest time, wind down.",
                    "Knowing your phase tells you what kind of effort is native now.",
                ],
                practice: "Find which phase of your year you are in, using days since your birthday, and match today's effort to it.",
                practiceDuration: "2 min",
                askPrompt:
                    "My birthday is {birthday}. Today is {today}. Which phase of my personal year am I in (fresh start, big push, steady stretch, harvest time, wind down), and what one kind of effort belongs to it? Up to 5 lines.",
            },
            {
                code: "Y02",
                title: "Two Years Turn at Once",
                youtubeId: "d3sPfT2ZzYA",
                promiseKey: "courseNature.promise.Y02",
                infographic: "/infographics/courses/nature/Y02.png",
                points: [
                    "Two years turn at once: your own, and the Earth's seasons.",
                    "Your personal year is the main one for work; the seasons are weather.",
                    "If your big push lands in winter, push, and rest more.",
                ],
                practice: "Name your personal-year phase and the current season, say whether they agree or pull apart, and let the inner year lead.",
                practiceDuration: "2 min",
                askPrompt:
                    "I live in {location}. My birthday is {birthday}. How do my personal-year phase and the current season meet right now, and what does that suggest for this month? Up to 5 lines.",
            },
        ],
    },
    {
        id: "moon",
        title: "Moon",
        episodes: [
            {
                code: "M01",
                title: "The Moon Has Four Seasons",
                youtubeId: "SeHdxBilEAw",
                promiseKey: "courseNature.promise.M01",
                infographic: "/infographics/courses/nature/M01.png",
                points: [
                    "The moon's 29-and-a-half-day cycle is a small year with four seasons.",
                    "Fire is will, Water emanation, Earth digestion, Air enrichment; two phases each.",
                    "The moon gives windows, not deadlines: see the days left in your phase.",
                ],
                practice: "Find today's moon phase and count how many days are left in it.",
                practiceDuration: "1 min",
                askPrompt:
                    "Today is {today}. Which moon phase are we in, which of the four lunar seasons (fire, water, earth, air) holds it, and how many days are left? Then one line on what it's for. Up to 5 lines.",
            },
            {
                code: "M02",
                title: "The Seed Half",
                youtubeId: "i1CptJI9kFU",
                promiseKey: "courseNature.promise.M02",
                infographic: "/infographics/courses/nature/M02.png",
                points: [
                    "The seed half has one rule: the how is none of your business yet.",
                    "Planning, Planting, Clearing, Gathering: you notice, release and receive.",
                    "Crying releases fear; complaining locks it in.",
                ],
                practice: "Name what is rising as your next intention in one to three words, and leave the how for later.",
                practiceDuration: "1 min",
                askPrompt:
                    "We're in the {phase} phase. Ask me one question that helps me notice what this phase is bringing me (an intention, a direction, a fear to release, or what has arrived). Up to 5 lines.",
            },
            {
                code: "M03",
                title: "The Harvest Half",
                youtubeId: "Ogboj-Wv2oE",
                promiseKey: "courseNature.promise.M03",
                infographic: "/infographics/courses/nature/M03.png",
                points: [
                    "Each phase has one job. Do it, and the next phase gets easier.",
                    "Write and lock the strategy first; write workstreams and tasks only after.",
                    "At the full moon, ship and close; don't start anything new.",
                ],
                practice: "Find today's moon phase and its one job, then do that job.",
                practiceDuration: "2 min",
                askPrompt:
                    "Here's what I'm working on: {mission}. If I lived the next harvest half of the moon by its four jobs, what would each phase ask of me? One line each. Up to 5 lines.",
            },
            {
                code: "M04",
                title: "The Cycle Starts After You Celebrate",
                youtubeId: "I2z6hYYOa3Y",
                promiseKey: "courseNature.promise.M04",
                infographic: "/infographics/courses/nature/M04.png",
                points: [
                    "A new cycle begins after the full moon, once the harvest is celebrated.",
                    "Ship what's ripe, announce it, thank what made it possible, feel the gratitude.",
                    "Don't skip Celebrating: gratitude is what the next intention grows from.",
                ],
                practice: "Announce one win, thank what made it possible, feel the gratitude, then let the quiet come.",
                practiceDuration: "2 min",
                askPrompt:
                    "What did I harvest in the last few weeks? Ask me, then help me name one win to say out loud and one person or thing to thank. Up to 5 lines.",
            },
        ],
    },
    {
        id: "week",
        title: "Week",
        episodes: [
            {
                code: "W01",
                title: "Seven Lights Named Your Week",
                youtubeId: "FcPJXzTuIZ0",
                promiseKey: "courseNature.promise.W01",
                infographic: "/infographics/courses/nature/W01.png",
                points: [
                    "The seven classical planets are the Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn.",
                    "Each hour went to one planet; the first hour's planet named the day.",
                    "Sunday is the Sun's day, Monday the Moon's, Saturday Saturn's.",
                ],
                practice: "Say today's weekday and name the planet it is named after.",
                practiceDuration: "1 min",
                askPrompt:
                    "Show me, in up to 5 lines, how my language's weekday names trace back to the seven planets, and which planet rules today.",
            },
            {
                code: "W02",
                title: "Don't Run the Week in One Mode",
                youtubeId: "zjdS0UFPSm8",
                promiseKey: "courseNature.promise.W02",
                infographic: "/infographics/courses/nature/W02.png",
                points: [
                    "Each day has a traditional mode, from Sunday's illumination to Saturday's structure.",
                    "It's a lens, not lab science: test it on yourself.",
                    "Don't run the whole week as one mode.",
                ],
                practice: "Honour today's mode a little: a call on Wednesday, a walk with someone on Friday, or a tidy desk on Saturday.",
                practiceDuration: "5 min",
                askPrompt:
                    "Today is {weekday}. What's its traditional mode, and what's one small thing in my day that would honour it? Up to 5 lines.",
            },
        ],
    },
    {
        id: "day",
        title: "Day",
        episodes: [
            {
                code: "D01",
                title: "One Turn of the Earth",
                youtubeId: "OJpPZ3VD38M",
                promiseKey: "courseNature.promise.D01",
                infographic: "/infographics/courses/nature/D01.png",
                points: [
                    "The day is one turn of the Earth, and your body runs on it.",
                    "Four quarters: morning creates, afternoon polishes, evening closes, night ripens.",
                    "Don't give your best morning hours to email, the smallest job.",
                ],
                practice: "Give tomorrow's first morning hours to the work that needs your freshest mind, and move email to the afternoon.",
                practiceDuration: "2 min",
                askPrompt:
                    "Here's how my day usually goes: ask me in one question. Then tell me which part of my day I'm spending against the four quarters, and one swap. Up to 5 lines.",
            },
            {
                code: "D02",
                title: "Waves Inside the Day",
                youtubeId: "mMLGPNZhlPE",
                promiseKey: "courseNature.promise.D02",
                infographic: "/infographics/courses/nature/D02.png",
                points: [
                    "Attention runs in waves of roughly 90 minutes, through the day and sleep.",
                    "Work in sprints of about 90 minutes, then take a real break.",
                    "The dip at the end of a wave isn't laziness; it's the wave finishing.",
                ],
                practice: "When the dip comes, stand up, look far away, and breathe slowly until the next wave arrives.",
                practiceDuration: "1 min",
                askPrompt:
                    "Help me place 3 deep work sprints of about 90 minutes into my day tomorrow, with breaks, given the four quarters of the day. Up to 5 lines.",
            },
        ],
    },
    {
        id: "outro",
        title: "Outro",
        episodes: [
            {
                code: "O01",
                title: "Read Your Now",
                youtubeId: "rwAXisJNvQ4",
                promiseKey: "courseNature.promise.O01",
                infographic: "/infographics/courses/nature/O01.png",
                points: [
                    "Read your Now in four answers: year, moon, planet, part of the day.",
                    "Then add one action that goes with all four.",
                    "Recognition comes first and already changes how the day feels.",
                ],
                practice: "Answer the four questions in under a minute, then pick one action that goes with them.",
                practiceDuration: "1 min",
                askPrompt:
                    "My birthday is {birthday}, today is {today}, and it's {timeOfDay}. Write my Now in 4 lines (year phase, moon phase and days left, today's planet and mode, part of the day), then 1 line: the one action that goes with all four. Up to 5 lines.",
            },
        ],
    },
];

export const NATURE: CourseConfig = {
    slug: NATURE_COURSE_SLUG,
    title: NATURE_COURSE_TITLE,
    version: "1.1",
    updatedAt: "2026-11-28",
    changelog: [
        { version: "1.0", date: "2026-11-27", summary: "First public version" },
        { version: "1.1", date: "2026-11-28", summary: "Key points and one practice for every episode; a short orientation line on the first screen" },
    ],
    level: "Fundamental",
    category: "General",
    eyebrowKey: "course.eyebrowMiniTraining",
    taglineKey: "courseNature.tagline",
    infographic: "/infographics/courses/nature/N00.png",
    leadKey: "courseNature.lead",
    // Sasha, 2026-12-09 (issue #688): the page shows only the videos. All the data above stays; the page does not draw it.
    videosOnly: true,
    modules: NATURE_COURSE_MODULES,
    practices: [],
    outro: {
        to: NATURE_OUTRO_PATH,
        guestTo: NATURE_OUTRO_GUEST_PATH,
        titleKey: "courseNature.outro.title",
        bodyKey: "courseNature.outro.body",
        buttonKey: "courseNature.outro.button",
    },
};
