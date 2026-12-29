/**
 * Inspirited Leadership — mini-training of Integral Mystery School, Level 2 (Training 2).
 *
 * ONE data file drives the course page (/grow/inspirited-leadership), rendered by
 * src/pages/CoursePage.tsx once at least one video is uploaded; until then
 * src/pages/InspiritedLeadership.tsx shows the contents (same pattern as Activation of Inner Vision).
 *  - `youtubeId` starting with "TBD" = not uploaded yet; the UI skips it.
 *  - Episode titles stay English in every locale. No points here yet, so no episode is text-only.
 * Source: Sasha's live session "Integral Mystery School Level 2 // Training 2 // Inspirited Leadership"
 * (YouTube 1MnIPEEO6NA). Episode texts, Ask AI rationale and NotebookLM prompts:
 * docs/08-content/inspirited_leadership_course.md (v1.0, 2026-12-11).
 */
import type { CourseConfig, CourseModule } from "./types";

export const IL_COURSE_SLUG = "inspirited-leadership";
export const IL_COURSE_PATH = `/grow/${IL_COURSE_SLUG}`;
export const IL_COURSE_TITLE = "Inspirited Leadership";

export const IL_COURSE_MODULES: CourseModule[] = [
    {
        id: "one-word",
        title: "One Word",
        episodes: [
            {
                code: "L01E01",
                title: "We All Lead",
                youtubeId: "TAwaPdM8THA",
                askPrompt: "Ask me 2 short questions about the last month, then name 3 moments where I led without calling it leadership. Up to 5 lines.",
            },
            {
                code: "L01E02",
                title: "Dukh and Dux",
                youtubeId: "GjSOvoyuZBM",
                askPrompt: "In 5 lines: what links the words spirit, breath, inspiration and leader in the languages you know? Say where the link is established and where it is only suggested.",
            },
            {
                code: "L01E03",
                title: "Two Imbalances",
                youtubeId: "YV6bHqvq_GA",
                askPrompt: "My mission: {mission}. Ask me 1 question, then tell me honestly which imbalance shows in my work now, spirit without leadership or leadership without spirit, and one move to rebalance. Up to 5 lines.",
            },
        ],
    },
    {
        id: "four-archetypes",
        title: "Four Archetypes",
        episodes: [
            {
                code: "L02E01",
                title: "Four Ways to Lead",
                youtubeId: "S9XQcAVVu24",
                askPrompt: "Describe the four leadership archetypes (directive, relational, visionary, collaborative) in one line each, then ask me 2 questions to guess which one I lean on. Up to 5 lines.",
            },
            {
                code: "L02E02",
                title: "Your Hundred Points",
                youtubeId: "b-oioecFx58",
                askPrompt: "My 100 points: directive __, relational __, visionary __, collaborative __. Name my growth driver, then 2 ways I already use my lowest style without noticing. Up to 5 lines.",
            },
            {
                code: "L02E03",
                title: "Leadership Across a Venture's Life",
                youtubeId: "xq6AKTZFZrw",
                askPrompt: "My main project is: ____. Tell me which of the five venture stages it is in (ignition, MVP, product-market fit, scale-up, optimization) and which leadership style it needs most now. Up to 5 lines.",
            },
            {
                code: "L02E04",
                title: "Inspirited Integral Leadership",
                youtubeId: "xnOTwLzcOH4",
                askPrompt: "Here is a situation I face this week: ____. Tell me which of the four leadership styles it calls for and the first sentence I could say in that style. Up to 5 lines.",
            },
        ],
    },
    {
        id: "on-mission",
        title: "On Mission",
        episodes: [
            {
                code: "L03E01",
                title: "Two Tsunamis",
                youtubeId: "xa_RLdtlew4",
                askPrompt: "My mission: {mission}. In 5 lines: how do the evolution of consciousness and of technology meet in my field, and which kind of people am I most likely not yet connected with?",
            },
            {
                code: "L03E02",
                title: "A Map of What Humanity Is Up To",
                youtubeId: "OAbTXHsoW4M",
                askPrompt: "Here are six pillars of what humanity is up to: environment, infrastructure, governance, economy, culture and consciousness, meta. My mission: {mission}. Ask me 1 question, then name the 2 pillars and 3 focus areas that fit me best. Up to 5 lines.",
            },
            {
                code: "L03E03",
                title: "Missions Dance",
                youtubeId: "OOzPr1ml23M",
                askPrompt: "My mission: {mission}. Ask me 2 questions, then write my missions as 2 to 5 short lines and say which one is on stage now. Up to 5 lines.",
            },
            {
                code: "L03E04",
                title: "Find Others on Your Mission",
                youtubeId: "_1Ffu-64zkA",
                askPrompt: "My mission: {mission}. My pillar and focus area: ____. Find the 3 most aligned projects in this space that are funded and can pay salaries, and 2 people to talk to. Up to 5 lines.",
            },
            {
                code: "L03E05",
                title: "Think Big, Move Light",
                youtubeId: "rwJ-IkO6cLI",
                askPrompt: "Here is something I'm pushing hard on: ____. Ask me 1 question, then name the small, effortless move that would propel it more than effort does. Up to 5 lines.",
            },
        ],
    },
    {
        id: "the-activation",
        title: "The Activation",
        episodes: [
            {
                code: "L04E01",
                title: "What Are You Here to Lead?",
                youtubeId: "u37MUkgaJ6U",
                askPrompt: "My 100 points across the four styles: ____. My mission: {mission}. What I received when I asked 'what am I here to lead': ____. Write my Lead in 4 lines: my blend, my lowest style and how I already use it, my focus area and missions, one aligned project or people to find and my next step. Up to 5 lines.",
            },
        ],
    },
];

export const INSPIRITED_LEADERSHIP: CourseConfig = {
    slug: IL_COURSE_SLUG,
    title: IL_COURSE_TITLE,
    version: "1.0.1",
    updatedAt: "2026-12-28",
    changelog: [
        { version: "1.0", date: "2026-12-11", summary: "First public version" },
        { version: "1.0.1", date: "2026-12-28", summary: "Copy: the course header in Russian and Spanish, and the card's shift line now matches the Intro and the skill tree" },
    ],
    level: "Intermediate",
    category: "General",
    eyebrowKey: "courseIl.eyebrow",
    taglineKey: "courseIl.tagline",
    leadKey: "courseIl.lead",
    modules: IL_COURSE_MODULES,
    practices: [],
};
