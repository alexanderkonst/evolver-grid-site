/**
 * Course sales pages (/academy/<slug>) — one entry per Academy course, rendered
 * by ONE template: src/components/CourseSalesPage.tsx (Sasha, 2026-10-30:
 * «давай каждому курсу сделаем продающую страницу!»).
 *
 * Voice: gift-first and clean. No urgency, no scarcity, no fear, no claims,
 * testimonials or numbers that are not in the course's own source. English only.
 *
 * Sources per course:
 *  - Consciousness Meets Science: src/data/courses/consciousnessMeetsScience.ts,
 *    docs/08-content/consciousness_meets_science_course.md.
 *  - Activate Your Dormant Potential: src/data/courses/activateYourDormantPotential.ts,
 *    docs/08-content/activate_your_dormant_potential_transcripts.md.
 *  - Founder Academy / Integral Mystery School: the recorded Cohort 1 sessions on
 *    YouTube @IntegralEvolution (5 + 5, ~2 h each), as distilled in the knowledgegraph
 *    vault (10 Notes/Integral Mystery School/FA L1 S1–S5, IMS L2 S1–S5).
 *    Price and format: Sasha, 2026-10-30 ($111 · recorded each).
 *  - Advanced micro-course (/27): src/data/courses/activationOfInnerVision.ts,
 *    docs/08-content/activation_of_inner_vision_course.md. Price $27 (Sasha, 2026-10-30 22:37), display only.
 *  - Inspirited Leadership (mini-training of Integral Mystery School L2, Training 2):
 *    src/data/courses/inspiritedLeadership.ts, docs/08-content/inspirited_leadership_course.md. No price (Sasha's).
 *  - Uniqueness (mini-training of Founder Academy L1, Training 3): src/data/courses/uniqueness.ts,
 *    docs/courses/uniqueness/course.md. No price (Sasha's); waitlist while the videos are in production (row 36a, 2026-12-28).
 *  - Live group: Sasha, 2026-10-30 ("Live group · 1 month · $333 — live version of
 *    Founder Academy + Integral Mystery School · Join the waitlist").
 *
 * No Stripe here: paid courses have no checkout link in the code yet, so their CTA
 * is a Telegram message to Aleksandr; the live group uses the existing waitlist
 * (WaitlistModal → send-waitlist-email).
 */
import type { CourseConfig, CourseModule } from "@/data/courses/types";
import { CONSCIOUSNESS_MEETS_SCIENCE, CMS_COURSE_PATH } from "@/data/courses/consciousnessMeetsScience";
import { ACTIVATE_YOUR_DORMANT_POTENTIAL, COURSE_PATH as ADP_COURSE_PATH } from "@/data/courses/activateYourDormantPotential";
import { NATURE, NATURE_COURSE_PATH } from "@/data/courses/nature";
import { ACTIVATION_OF_INNER_VISION, AIV_COURSE_PATH } from "@/data/courses/activationOfInnerVision";
import { INSPIRITED_LEADERSHIP, IL_COURSE_PATH } from "@/data/courses/inspiritedLeadership";
import { UNIQUENESS } from "@/data/courses/uniqueness";
import { getRegistryModule } from "@/data/modules";
import type { Module } from "@/types/module";
import type { CardCopy } from "@/lib/cardLines";

/**
 * Slug, title, price, promise and SEO text of every course come from the module registry
 * (src/data/modules.ts, Module 2 · L2); this file keeps the sales copy only.
 * Exception: Integral Mystery School. Its registry entry is the landing-page tile (status
 * "Coming Soon", no price, its own tagline), and the tile must not change, so its sales
 * fields stay local here.
 */
const registered = (slug: string): Module => {
    const m = getRegistryModule(slug);
    if (!m) throw new Error(`courseSales: "${slug}" is not in the module registry`);
    return m;
};
const plainText = (html: string) => html.replace(/<[^>]+>/g, "");
const fromRegistry = (slug: string) => {
    const m = registered(slug);
    return { slug: m.slug, title: m.title, promise: m.tagline, price: m.price, seoDescription: plainText(m.description) };
};

export const COURSE_SALES_BASE = "/academy";
export const courseSalesPath = (slug: string) => `${COURSE_SALES_BASE}/${slug}`;

export const TELEGRAM_HANDLE = "integralevolution";
export const telegramHref = (message: string) =>
    `https://t.me/${TELEGRAM_HANDLE}?text=${encodeURIComponent(message)}`;

export type CourseSalesCta =
    | { kind: "start"; label: string; to: string }
    | { kind: "telegram"; label: string; message: string }
    | { kind: "waitlist"; label: string; waitlistName: string };

export interface CourseSalesItem {
    title: string;
    note?: string;
}

export interface CourseSalesData {
    slug: string;
    title: string;
    /** Small label above the title. */
    eyebrow: string;
    /** One-line promise, in Sasha's words where available. */
    promise: string;
    /** One or two plain sentences under the promise. */
    lead?: string;
    forWhom: string[];
    /** Either the course's real modules (rendered with episode titles)… */
    modules?: CourseModule[];
    /** …or a plain list of sessions/parts. */
    inside?: CourseSalesItem[];
    insideLabel?: string;
    practice: string[];
    /** e.g. "$111" or "Free". Omitted = no price shown. */
    price?: string;
    /** e.g. "Recorded · 5 sessions, about 2 hours each". */
    format: string;
    /** Where it sits on the path, e.g. "After Founder Academy". */
    order?: string;
    /** Small status line next to the contents, e.g. "Videos in production". */
    status?: string;
    /**
     * The course's series infographic or its teaser card (docs/templates/course-as-app.md steps 3–4).
     * Set it only once the image is published under public/ (Sasha's yes); a card that sits only
     * on the kit (docs/assets/infographics/…) is not published and stays unset here.
     */
    teaser?: { src: string; alt: string };
    /** Version, changelog, level and category from the course data. Omitted for entries with no course data (live/recorded sessions). */
    versioning?: Pick<CourseConfig, "version" | "updatedAt" | "changelog" | "level" | "category">;
    /** The card's three lines (roadmap row 22): For whom, How it works, The shift (rule 11). English source; ru / es under `courseCard.<slug>`. */
    card: CardCopy;
    cta: CourseSalesCta;
    seoDescription: string;
}

/**
 * Copy the landing template itself carries (section labels, the link back from a course page).
 * Kept here so that every word on a landing comes from this file (docs/templates/course-landing.md).
 */
export const COURSE_LANDING_COPY = {
    back: "Academy",
    author: "By Aleksandr Konstantinov",
    forWhom: "Who it's for",
    inside: "What's inside",
    teaser: "The series",
    practice: "The practice",
    related: "Related",
    /** The link in a course page's header (/grow/<slug>) back to its landing. */
    about: "About this mini-training",
} as const;

const versioningOf = ({ version, updatedAt, changelog, level, category }: CourseConfig) => ({
    version, updatedAt, changelog, level, category,
});

const countEpisodes = (modules: CourseModule[], publishedOnly: boolean) =>
    modules.reduce(
        (n, m) => n + m.episodes.filter((e) => !publishedOnly || !e.youtubeId.startsWith("TBD")).length,
        0,
    );

const cmsVideos = countEpisodes(CONSCIOUSNESS_MEETS_SCIENCE.modules, true);
const natureEpisodes = countEpisodes(NATURE.modules, true);
const adpVideos = countEpisodes(ACTIVATE_YOUR_DORMANT_POTENTIAL.modules, true);
const aivVideos = countEpisodes(ACTIVATION_OF_INNER_VISION.modules, false);
const aivPublished = countEpisodes(ACTIVATION_OF_INNER_VISION.modules, true);
const ilEpisodes = countEpisodes(INSPIRITED_LEADERSHIP.modules, false);
const ilPublished = countEpisodes(INSPIRITED_LEADERSHIP.modules, true);
const uqEpisodes = countEpisodes(UNIQUENESS.modules, false);
const uqPublished = countEpisodes(UNIQUENESS.modules, true);

export const COURSE_SALES: CourseSalesData[] = [
    {
        ...fromRegistry(CONSCIOUSNESS_MEETS_SCIENCE.slug),
        versioning: versioningOf(CONSCIOUSNESS_MEETS_SCIENCE),
        eyebrow: "Free mini-course",
        lead: `How inner experience and modern science co-reveal the nature of reality. In ${cmsVideos} short videos, see how what you feel inside and what science finds outside tell one story.`,
        forWhom: [
            "You have had moments you couldn't explain, and you also trust science.",
            "You are tired of choosing between your head and your heart.",
            "You want to know what physics and brain research actually say, and what they don't.",
        ],
        modules: CONSCIOUSNESS_MEETS_SCIENCE.modules,
        practice: [
            "Each episode ends with a short practice: a few breaths, one question, a minute of noticing.",
            "Science claims are marked as established or as hypothesis, so you always know which is which.",
        ],
        format: `${cmsVideos} short videos · about 2 minutes each · watch at your own pace`,
        card: {
            forWhom: "You've had moments you can't explain, and you trust science.",
            how: `${cmsVideos} short videos, about 2 minutes each, a practice after each.`,
            howVars: { n: cmsVideos },
            when: "a moment I can't explain",
            before: "only choose head or heart",
            after: "tell fact from hypothesis",
        },
        cta: { kind: "start", label: "Start the course", to: CMS_COURSE_PATH },
    },
    {
        ...fromRegistry(NATURE.slug),
        versioning: versioningOf(NATURE),
        eyebrow: "Free mini-training",
        lead: `Read where you stand in four rhythms in under a minute: your year, the moon, the week, the day. ${natureEpisodes} short episodes, each with one idea and one question to ask your AI.`,
        forWhom: [
            "Some days nothing moves, and you wonder if something is wrong with you.",
            "You want to plan around your energy instead of against it.",
            "You like a plain label on every claim: established, tradition or practice.",
        ],
        modules: NATURE.modules,
        practice: [
            "Each episode ends with one question for your AI, filled in with your birthday, today's date and your mission.",
            "At the end you write your own Now: four lines and one action that goes with them.",
        ],
        format: `${natureEpisodes} short episodes · about 90 seconds each · watch at your own pace`,
        card: {
            forWhom: "Some days nothing moves, and you wonder why.",
            how: `${natureEpisodes} short episodes, 90 seconds each, one question for your AI.`,
            howVars: { n: natureEpisodes },
            when: "a day feels flat",
            before: "only push through",
            after: "read my four rhythms and plan",
        },
        cta: { kind: "start", label: "Start the mini-training", to: NATURE_COURSE_PATH },
    },
    {
        ...fromRegistry(ACTIVATE_YOUR_DORMANT_POTENTIAL.slug),
        versioning: versioningOf(ACTIVATE_YOUR_DORMANT_POTENTIAL),
        eyebrow: "Free mini-training",
        lead: "How to master your spirit, mind, emotions, body and unique genius: the five paths of growth, one short video at a time.",
        forWhom: [
            "You want to grow on purpose, not by accident.",
            "You want one map that holds spirit, mind, emotions, body and your unique genius together.",
            "You like short, clear lessons you can come back to.",
        ],
        modules: ACTIVATE_YOUR_DORMANT_POTENTIAL.modules,
        practice: ACTIVATE_YOUR_DORMANT_POTENTIAL.practices.map((p) => `${p.title} (${p.duration}), a guided audio practice.`),
        format: `${adpVideos} short videos · ${ACTIVATE_YOUR_DORMANT_POTENTIAL.practices.length} audio practices · watch at your own pace`,
        card: {
            forWhom: "You want your growth to be a choice.",
            how: `${adpVideos} short videos, ${ACTIVATE_YOUR_DORMANT_POTENTIAL.practices.length} guided audio practices, at your pace.`,
            howVars: { n: adpVideos, m: ACTIVATE_YOUR_DORMANT_POTENTIAL.practices.length },
            when: "I want to grow on purpose",
            before: "only grow by accident",
            after: "pick my path on one map",
        },
        cta: { kind: "start", label: "Start the mini-training", to: ADP_COURSE_PATH },
    },
    {
        ...fromRegistry("founder-academy"),
        eyebrow: "Recorded course · after the two free courses",
        lead: "Five sessions, recorded live with the first cohort: human development, its acceleration, your Zone of Genius, a conscious entrepreneurship playbook, and AI.",
        forWhom: [
            "You are starting or building something of your own and want to grow as a person while you build.",
            "You want to name what you are uniquely built to do, and turn it into work.",
            "You want a clearer, calmer relationship with AI as a working partner.",
        ],
        insideLabel: "Five sessions",
        inside: [
            { title: "Human Development 101", note: "The map of full human potential: how we grow, and why it matters." },
            { title: "Acceleration of Human Development", note: "Keys to accelerate, balance and sustain growth across consciousness, uniqueness, mind, emotions and body." },
            { title: "Zone of Genius", note: "Articulate it, activate it, and begin to monetize it." },
            { title: "Conscious Entrepreneurship Playbook", note: "A blueprint for a purpose-driven, AI-built startup that starts with zero initial investment and works when it delivers real value." },
            { title: "AI", note: "Clear limiting beliefs about AI and set up your own AI-enabled way of working." },
        ],
        practice: [
            "One master practice, conscious breath and heart-centering, played as a daily game.",
        ],
        format: "Recorded · 5 sessions, about 2 hours each",
        card: {
            forWhom: "You are building your own thing and want to grow with it.",
            how: "Recorded: 5 sessions, about 2 hours each.",
            when: "I start building my own thing",
            before: "only guess what I am built for",
            after: "name it and turn it into work",
        },
        cta: {
            kind: "telegram",
            label: "Ask on Telegram",
            message: "Hi Aleksandr, I'd like to join Founder Academy ($111, recorded).",
        },
    },
    {
        slug: "integral-mystery-school",
        title: "Integral Mystery School",
        eyebrow: "Recorded course · after Founder Academy",
        promise: "Bridging consciousness, technology and business into one.",
        lead: "The second level, recorded live with the first cohort: first principles, spirit in leadership, a compass for your soul, integral mastery, and a closing activation.",
        forWhom: [
            "You finished Founder Academy and want to go deeper.",
            "You want to lead from purpose and mission, with practical frameworks to act on them.",
            "You want one clear compass that gathers everything you know about yourself.",
        ],
        insideLabel: "Five sessions",
        inside: [
            { title: "Universal First Principles", note: "The seven Hermetic principles as a backbone for everything that follows." },
            { title: "Inspirited Leadership", note: "Spirit and leadership together: leading from purpose and mission." },
            { title: "Soul's Compass", note: "One compass that brings all your self-understanding into focus." },
            { title: "Integral Mastery", note: "Deeper into uniqueness and mind: stages of perception, up to integral and holonic thinking." },
            { title: "Activation of Dormant Potential", note: "A review of the whole path and a guided breath activation." },
        ],
        practice: [
            "A breathwork activation on the question “why am I here on Earth”.",
            "A closing guided three-part breath activation.",
        ],
        price: "$111",
        format: "Recorded · 5 sessions, about 2 hours each",
        order: "After Founder Academy",
        card: {
            forWhom: "You finished Founder Academy and want to lead from purpose.",
            how: "Recorded: 5 sessions, about 2 hours each, after Founder Academy.",
            when: "I want to lead from purpose",
            before: "know myself only in pieces",
            after: "act from one compass",
        },
        cta: {
            kind: "telegram",
            label: "Ask on Telegram",
            message: "Hi Aleksandr, I'd like to join Integral Mystery School ($111, recorded).",
        },
        seoDescription:
            "Integral Mystery School by Aleksandr Konstantinov: five recorded sessions on first principles, inspirited leadership, the soul's compass and integral mastery.",
    },
    {
        ...fromRegistry(ACTIVATION_OF_INNER_VISION.slug),
        versioning: versioningOf(ACTIVATION_OF_INNER_VISION),
        eyebrow: "Advanced micro-course · after Integral Mystery School",
        lead: `${aivVideos} short videos on the 27-perspective instrument: two axes, twelve dimensions, the Logos, the octave of seeing the seer, and the 27th, where seeing becomes an act.`,
        forWhom: [
            "You finished Integral Mystery School and want an instrument, not only a map.",
            "You have a real situation in front of you and want to see it from every side.",
        ],
        modules: ACTIVATION_OF_INNER_VISION.modules,
        practice: [
            `Every episode ends in a practice on your own real situation, the same one carried through all ${aivVideos}.`,
        ],
        format: `${aivVideos} short videos · built on the paper “27-Perspective Vision”`,
        order: "After Integral Mystery School",
        status: aivPublished === 0 ? "Videos in production" : undefined,
        card: {
            forWhom: "You face a real situation and want to see all sides.",
            how: `${aivVideos} short videos, each ends in a practice on your situation.`,
            howVars: { n: aivVideos },
            when: "I face a real situation",
            before: "see it from one side",
            after: "see it whole from 27 positions",
        },
        cta: {
            kind: "telegram",
            label: "Ask on Telegram",
            message: "Hi Aleksandr, I'd like to take the advanced micro-course Activation of Inner Vision ($27).",
        },
    },
    {
        ...fromRegistry(INSPIRITED_LEADERSHIP.slug),
        versioning: versioningOf(INSPIRITED_LEADERSHIP),
        eyebrow: "Mini-training · Integral Mystery School, Level 2",
        lead: `${ilEpisodes} short episodes from Aleksandr's Inspirited Leadership training: why spirit, breath and leader were once one word, the four archetypes of integral leadership, the map of what humanity is up to, and an activation on what you are here to lead.`,
        forWhom: [
            "You lead something, or feel called to, and want it to come from spirit, not only from strategy.",
            "You carry a strong inner life and want practical frameworks to act on it.",
            "You hold several missions and wonder how they fit together.",
        ],
        modules: INSPIRITED_LEADERSHIP.modules,
        practice: [
            "Split 100 points across the four leadership styles and find your growth driver, and the style that cannot be zero.",
            "Feel which pillars and focus areas of the map call you, then ask an AI with web search for aligned projects and people.",
            "A three-part breath activation on “why am I here on Earth” and “what am I here to lead”, and four lines you write at the end.",
        ],
        format: `${ilEpisodes} short episodes · about 90 seconds each · one question for your AI after each`,
        order: "Integral Mystery School, Level 2 · Training 2",
        status: ilPublished === 0 ? "Videos in production" : undefined,
        card: {
            forWhom: "You lead or feel called to lead, and want spirit in it.",
            how: `${ilEpisodes} short episodes, 90 seconds each, one question for your AI.`,
            howVars: { n: ilEpisodes },
            // Short form of the course's one shift line (courseShifts in src/data/skillTrees.ts); draft, Evolver, until Sasha signs (row 36a, 2026-12-28).
            when: "choosing a project",
            before: "say what inspired me",
            after: "name my role and first step",
        },
        // Free with a Start button like the first course until Sasha sets a price (Sasha «Да», 2026-12-28 16:13 CST, row 36a).
        cta: { kind: "start", label: "Start the mini-training", to: IL_COURSE_PATH },
    },
    {
        ...fromRegistry(UNIQUENESS.slug),
        versioning: versioningOf(UNIQUENESS),
        eyebrow: "Mini-training · Founder Academy, Level 1",
        // No typed counts or production states here (course-landing §8): the number comes from the data, the state from `status`.
        lead: "Short episodes from Aleksandr's training on uniqueness: why it pays to say what you do best, the five stages of uniqueness, purpose and mission, your top three talents in one sentence, how it feels, and how to use it with your AI and in your work.",
        forWhom: [
            "Someone asks what you do best and you list skills.",
            "You know many words for it (purpose, gift, passion, talents) and want one sentence you can say.",
            "You want your AI to start from what you do best.",
        ],
        modules: UNIQUENESS.modules,
        practice: [
            "Choose your top three talents out of eighty-one and put them in the order you use them.",
            "Write one sentence that starts “I’m in my uniqueness when I…” and find the feeling of each talent in a real episode.",
            "Give the sentence to your AI, then name one role, one project and a first step.",
        ],
        format: `${uqEpisodes} short videos · about 90 seconds each · one question for your AI after each`,
        order: "Founder Academy, Level 1 · Training 3",
        status: uqPublished === 0 ? "Videos in production" : undefined,
        card: {
            forWhom: "You list skills when asked what you do best.",
            how: `${uqEpisodes} short videos, recorded, by Aleksandr.`,
            howVars: { n: uqEpisodes },
            // Short form of the course's one shift line (courseShifts in src/data/skillTrees.ts); draft, Evolver, until Sasha signs (row 36a, 2026-12-28).
            // The shift form already says «When · Was: I could · Now: I can», so the parts start after those words.
            when: "asked what I do best",
            before: "list my skills",
            after: "name my uniqueness",
        },
        // No price (Sasha's). Waitlist while every video is TBD, same capture as the course page (WaitlistModal → send-waitlist-email).
        cta: { kind: "waitlist", label: "Notify me when ready", waitlistName: UNIQUENESS.title },
    },
    {
        ...fromRegistry("live-group"),
        eyebrow: "Live · 1 month",
        lead: "The live version of both courses: you go through them with a group, with Aleksandr, over one month.",
        forWhom: [
            "You'd rather learn live, with people, than alone with recordings.",
            "You want to bring your questions into the room as they come up.",
        ],
        insideLabel: "Both courses, live",
        inside: [
            { title: "Founder Academy", note: "Human development, its acceleration, Zone of Genius, conscious entrepreneurship, AI." },
            { title: "Integral Mystery School", note: "First principles, inspirited leadership, soul's compass, integral mastery, activation." },
        ],
        practice: ["The practices of both courses, done live with the group."],
        format: "Live group · 1 month",
        card: {
            forWhom: "You'd rather learn live, with people, than alone.",
            how: "Live with a group and Aleksandr, one month, both courses.",
            when: "I want to learn with people",
            before: "watch recordings alone",
            after: "ask my questions in the room",
        },
        cta: {
            kind: "waitlist",
            label: "Join the waitlist",
            waitlistName: "Live group: Founder Academy + Integral Mystery School ($333)",
        },
    },
];

export const getCourseSales = (slug: string | undefined) => COURSE_SALES.find((c) => c.slug === slug);

/** The landing of a course, when it has one: the course page's «About this mini-training» link. */
export const courseLandingPath = (slug: string): string | undefined =>
    getCourseSales(slug) ? courseSalesPath(slug) : undefined;

export interface RelatedCourse {
    slug: string;
    title: string;
    promise: string;
    to: string;
}

/**
 * The «Related» row of a landing: every other course with a landing, in the order of COURSE_SALES
 * (title and promise come from the module registry through fromRegistry). A new course appears
 * here by being added to COURSE_SALES, nothing else.
 */
export const relatedCourses = (slug: string): RelatedCourse[] =>
    COURSE_SALES.filter((c) => c.slug !== slug).map((c) => ({
        slug: c.slug,
        title: c.title,
        promise: c.promise,
        to: courseSalesPath(c.slug),
    }));
