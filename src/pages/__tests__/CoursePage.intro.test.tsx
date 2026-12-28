// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import i18n from "@/i18n/config";
import { NATURE } from "@/data/courses/nature";
import { ACTIVATE_YOUR_DORMANT_POTENTIAL } from "@/data/courses/activateYourDormantPotential";
import { INSPIRITED_LEADERSHIP } from "@/data/courses/inspiritedLeadership";
import { ACTIVATION_OF_INNER_VISION } from "@/data/courses/activationOfInnerVision";
import { CONSCIOUSNESS_MEETS_SCIENCE } from "@/data/courses/consciousnessMeetsScience";
import { courseShiftOf } from "@/data/skillTrees";
import CoursePage from "../CoursePage";

vi.mock("@/integrations/supabase/client", () => ({
    supabase: { auth: {
        getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }),
    } },
}));
vi.mock("@/hooks/useCourseAskContext", () => ({ useCourseAskContext: () => ({}) }));
vi.mock("@/lib/courseOutroAnswers", () => ({ getOutroAnswer: vi.fn(), saveOutroAnswer: vi.fn() }));

Element.prototype.scrollIntoView = vi.fn();

afterEach(async () => {
    cleanup();
    localStorage.clear();
    await i18n.changeLanguage("en");
});

const COURSES = [NATURE, ACTIVATE_YOUR_DORMANT_POTENTIAL, INSPIRITED_LEADERSHIP, ACTIVATION_OF_INNER_VISION, CONSCIOUSNESS_MEETS_SCIENCE];

// A course whose videos are not uploaded yet renders nothing; give every episode a video so the page opens.
const published = (course: typeof NATURE) => ({
    ...course,
    modules: course.modules.map(m => ({ ...m, episodes: m.episodes.map(e => ({ ...e, youtubeId: "abc123" })) })),
});

function open(course: typeof NATURE) {
    return render(<MemoryRouter><CoursePage course={published(course)} /></MemoryRouter>);
}

it.each(COURSES)("shows the Intro (goal, shift, named steps, order) before episode 1 of $slug", async (course) => {
    await i18n.changeLanguage("en");
    open(course);
    const intro = screen.getByTestId("course-intro");
    const text = intro.textContent ?? "";
    expect(text).toContain(courseShiftOf(course.slug)!.shift.en);
    expect(within(intro).getAllByRole("listitem")).toHaveLength(course.modules.length);
    expect(within(intro).getByRole("heading", { name: "The goal" })).toBeTruthy();
    expect(text).toMatch(/order|First|Seeing|They go/i);
    // The Intro comes before the first episode's title in the page.
    const episode = screen.getByRole("heading", { level: 2, name: course.modules[0].episodes[0].title });
    expect(intro.compareDocumentPosition(episode) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
});

it("links the Intro to the skill tree line that holds the shift", () => {
    open(NATURE);
    const link = within(screen.getByTestId("course-intro")).getByRole("link", { name: "See this shift on the skill tree" });
    expect(link.getAttribute("href")).toBe("/game/learn/skill-trees?path=uniqueness");
});

it("shows no Intro on a later episode", () => {
    render(<MemoryRouter initialEntries={["/grow/nature?ep=Y01"]}><CoursePage course={published(NATURE)} /></MemoryRouter>);
    expect(screen.queryByTestId("course-intro")).toBeNull();
});

it.each(["ru", "es"])("localizes the H1, the Intro, the module and episode titles in %s", async (lng) => {
    await i18n.changeLanguage(lng);
    open(NATURE);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toBe(lng === "ru" ? "Природа" : "Naturaleza");
    expect(screen.getByTestId("course-intro").textContent).toContain(courseShiftOf("nature")!.shift[lng as "ru" | "es"]);
    const first = NATURE.modules[0].episodes[0].title;
    expect(screen.queryAllByText(first)).toHaveLength(0);
    expect(screen.getByRole("heading", { level: 2, name: lng === "ru" ? "С тобой всё в порядке" : "Contigo no pasa nada" })).toBeTruthy();
});

it("every episode and module of the five courses has an RU and an ES title", async () => {
    for (const lng of ["ru", "es"]) {
        await i18n.changeLanguage(lng);
        for (const course of COURSES) {
            for (const module of course.modules) {
                expect(i18n.exists(`course.modules.${module.id}`), `${lng} module ${module.id}`).toBe(true);
                for (const episode of module.episodes) {
                    expect(i18n.exists(`course.episodes.${course.slug}.${episode.code}`), `${lng} ${course.slug} ${episode.code}`).toBe(true);
                }
            }
            for (const key of ["goal", "order"]) {
                expect(i18n.exists(`courseIntro.${course.slug}.${key}`), `${lng} intro ${course.slug} ${key}`).toBe(true);
            }
        }
    }
});
