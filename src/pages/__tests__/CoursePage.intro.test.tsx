// @vitest-environment jsdom
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import i18n from "@/i18n/config";
import { NATURE } from "@/data/courses/nature";
import { ACTIVATE_YOUR_DORMANT_POTENTIAL } from "@/data/courses/activateYourDormantPotential";
import { INSPIRITED_LEADERSHIP } from "@/data/courses/inspiritedLeadership";
import { ACTIVATION_OF_INNER_VISION } from "@/data/courses/activationOfInnerVision";
import { CONSCIOUSNESS_MEETS_SCIENCE } from "@/data/courses/consciousnessMeetsScience";
import { courseShiftOf } from "@/data/skillTrees";
import { supabase } from "@/integrations/supabase/client";
import { getOutroAnswer } from "@/lib/courseOutroAnswers";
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
    vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: null } } as never);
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

type Packaging = NonNullable<typeof NATURE["packaging"]>;
const withPackaging = (course: typeof NATURE, packaging?: Packaging) => ({ ...published(course), packaging });

describe("Intro packaging video", () => {
    const introIframe = () => within(screen.getByTestId("course-intro")).queryByTitle(/^Intro: /);

    it.each(COURSES)("puts the Intro video before «The goal» in $slug", (course) => {
        render(<MemoryRouter><CoursePage course={withPackaging(course, { introYoutubeId: "abc123" })} /></MemoryRouter>);
        const intro = screen.getByTestId("course-intro");
        const iframe = introIframe();
        expect(iframe?.tagName).toBe("IFRAME");
        expect(iframe?.getAttribute("src")).toContain("youtube-nocookie.com/embed/abc123");
        expect(within(intro).getAllByTitle(/./).filter(el => el.tagName === "IFRAME")).toHaveLength(1);
        const goal = within(intro).getByRole("heading", { name: "The goal" });
        expect(iframe!.compareDocumentPosition(goal) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it.each([["TBD-intro", { introYoutubeId: "TBD-intro" }], ["empty", { introYoutubeId: "" }], ["no id", {}], ["no field", undefined]])(
        "shows no Intro video when packaging is %s",
        (_name, packaging) => {
            render(<MemoryRouter><CoursePage course={withPackaging(NATURE, packaging)} /></MemoryRouter>);
            expect(within(screen.getByTestId("course-intro")).queryByTitle(/./)).toBeNull();
            expect(screen.getByTestId("course-intro").querySelector("iframe")).toBeNull();
        },
    );

    it("names the Intro video in the page language", async () => {
        await i18n.changeLanguage("ru");
        render(<MemoryRouter><CoursePage course={withPackaging(NATURE, { introYoutubeId: "abc123" })} /></MemoryRouter>);
        expect(within(screen.getByTestId("course-intro")).getByTitle("Вступление: Природа")).toBeTruthy();
    });
});

describe("Outro packaging video and shift line", () => {
    const lastEpisode = (course: typeof NATURE) => {
        const episodes = course.modules.flatMap(m => m.episodes);
        return episodes[episodes.length - 1].code;
    };
    const openOutro = async (course: typeof NATURE, packaging?: Packaging) => {
        vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: { user: { id: "u1" } } } } as never);
        vi.mocked(getOutroAnswer).mockResolvedValue(null);
        render(
            <MemoryRouter initialEntries={[`/grow/${course.slug}?ep=${lastEpisode(course)}`]}>
                <CoursePage course={withPackaging(course, packaging)} />
            </MemoryRouter>,
        );
        return waitFor(() => {
            const form = document.querySelector<HTMLFormElement>(`form[name="${course.slug}"]`);
            expect(form).not.toBeNull();
            return form!;
        });
    };

    it.each([INSPIRITED_LEADERSHIP, NATURE])("puts the Outro video above the rating form in $slug", async (course) => {
        const form = await openOutro(course, { outroYoutubeId: "xyz789" });
        const iframe = screen.getByTitle(/^Outro: /);
        expect(iframe.tagName).toBe("IFRAME");
        expect(iframe.getAttribute("src")).toContain("youtube-nocookie.com/embed/xyz789");
        expect(iframe.compareDocumentPosition(form) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });

    it("shows no Outro video while the id is TBD, empty or missing", async () => {
        for (const packaging of [{ outroYoutubeId: "TBD-outro" }, { outroYoutubeId: "" }, undefined]) {
            const form = await openOutro(NATURE, packaging);
            expect(form).toBeTruthy();
            expect(screen.queryByTitle(/^Outro: /)).toBeNull();
            cleanup();
        }
    });

    it.each([INSPIRITED_LEADERSHIP, NATURE])("rates the same shift line the Intro shows in $slug (en, then ru)", async (course) => {
        const form = await openOutro(course);
        expect(within(form).getByText(courseShiftOf(course.slug)!.shift.en)).toBeTruthy();
        cleanup();
        await i18n.changeLanguage("ru");
        const formRu = await openOutro(course);
        expect(within(formRu).getByText(courseShiftOf(course.slug)!.shift.ru)).toBeTruthy();
    });

    it("keeps the video above the saved answer too", async () => {
        vi.mocked(getOutroAnswer).mockResolvedValue({ rating: 8, words: "it moved" } as never);
        vi.mocked(supabase.auth.getSession).mockResolvedValue({ data: { session: { user: { id: "u1" } } } } as never);
        render(
            <MemoryRouter initialEntries={[`/grow/nature?ep=${lastEpisode(NATURE)}`]}>
                <CoursePage course={withPackaging(NATURE, { outroYoutubeId: "xyz789" })} />
            </MemoryRouter>,
        );
        const saved = await screen.findByText("it moved");
        await waitFor(() => expect(screen.getByTitle(/^Outro: /)).toBeTruthy());
        expect(screen.getByTitle(/^Outro: /).compareDocumentPosition(saved) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    });
});

it("has the packaging video title keys in en, ru and es", async () => {
    for (const lng of ["en", "ru", "es"]) {
        await i18n.changeLanguage(lng);
        expect(i18n.exists("courseIntro.videoTitle"), `${lng} courseIntro.videoTitle`).toBe(true);
        expect(i18n.exists("courses.outro.videoTitle"), `${lng} courses.outro.videoTitle`).toBe(true);
    }
});
