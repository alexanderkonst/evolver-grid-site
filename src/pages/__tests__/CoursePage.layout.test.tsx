// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { ACTIVATE_YOUR_DORMANT_POTENTIAL } from "@/data/courses/activateYourDormantPotential";
import type { CourseConfig } from "@/data/courses/types";
import en from "@/locales/en/common.json";
import CoursePage from "../CoursePage";

vi.mock("@/integrations/supabase/client", () => ({
    supabase: {
        auth: {
            getSession: vi.fn().mockResolvedValue({ data: { session: null } }),
            onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
        },
    },
}));
vi.mock("@/hooks/useCourseAskContext", () => ({ useCourseAskContext: () => ({}) }));
vi.mock("react-i18next", async (importOriginal) => ({
    ...(await importOriginal<typeof import("react-i18next")>()),
    useTranslation: () => ({
        i18n: { resolvedLanguage: "en" },
        t: (key: string, opts?: Record<string, string | number>) => {
            const raw = key.split(".").reduce<unknown>((v, part) => (v as Record<string, unknown> | undefined)?.[part], en);
            const text = typeof raw === "string" ? raw : typeof opts?.defaultValue === "string" ? opts.defaultValue : key;
            return text.replace(/\{\{(\w+)\}\}/g, (_m, name: string) => String(opts?.[name] ?? ""));
        },
    }),
}));

afterEach(() => {
    cleanup();
    window.localStorage.clear();
    document.body.style.overflow = "";
});

// "course.episodeOf" is a real key with a real promise line we can reuse as the subtitle.
const PROMISE_KEY = "course.videoSoonHint";
const PROMISE = "It's on its way.";

const course: CourseConfig = {
    ...ACTIVATE_YOUR_DORMANT_POTENTIAL,
    slug: "test-course",
    practices: [],
    modules: [
        {
            id: "m",
            title: "M",
            episodes: [
                {
                    code: "A1",
                    title: "Full episode",
                    youtubeId: "abc123",
                    infographic: "/img/a1.png",
                    promiseKey: PROMISE_KEY,
                    points: ["A key point."],
                    practice: "Breathe.",
                    practiceDuration: "60 s",
                    askPrompt: "Tell me about {birthday}",
                },
                { code: "A2", title: "Two images", youtubeId: "def456", infographic: ["/img/1.png", "/img/2.png"], promiseKey: PROMISE_KEY },
                { code: "A3", title: "No image", youtubeId: "ghi789", askPrompt: "Hello" },
                { code: "A4", title: "No promise", youtubeId: "jkl012", infographic: "/img/a4.png" },
            ],
        },
    ],
};

const open = (code: string) =>
    render(
        <MemoryRouter initialEntries={[`/grow/test-course?ep=${code}`]}>
            <CoursePage course={course} />
        </MemoryRouter>,
    );

const headings = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

it("orders the steps See, Understand, Do under the episode header, then Prev/Next", () => {
    const { container } = open("A1");
    expect(headings().slice(0, 3)).toEqual(["1 · See", "2 · Understand", "3 · Do"]);

    const order = ["Full episode", "1 · See", "2 · Understand", "3 · Do", "Previous"];
    const html = container.innerHTML;
    const positions = order.map((text) => html.indexOf(text));
    expect(positions.every((p) => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);

    // Understand holds the video then the points; Do holds Ask AI then the practice.
    const understand = screen.getByTestId("step-understand");
    expect(understand.querySelector("iframe")).toBeTruthy();
    expect(within(understand).getByText("A key point.")).toBeTruthy();
    const doStep = screen.getByTestId("step-do");
    expect(within(doStep).getByText("Ask AI")).toBeTruthy();
    expect(within(doStep).getByTestId("episode-practice").textContent).toContain("60 s");
});

it("shows no inline infographic image and no old infographic section", () => {
    const { container } = open("A1");
    expect(container.querySelectorAll("img")).toHaveLength(0);
    expect(screen.queryByRole("region", { name: "Infographic" })).toBeNull();
});

it("the card carries only title and subtitle, with button affordance", () => {
    open("A1");
    const card = screen.getByTestId("infographic-card");
    expect(card.getAttribute("aria-haspopup")).toBe("dialog");
    expect(card.getAttribute("aria-label")).toBe("Open infographic: Full episode");
    expect(card.textContent).toBe(`Full episode${PROMISE}`);
    expect(card.querySelector("svg")).toBeTruthy();
});

it("card is title only when the episode has no promise", () => {
    open("A4");
    expect(screen.getByTestId("infographic-card").textContent).toBe("No promise");
});

it("one card per image, with 'n/m' on the subtitle", () => {
    open("A2");
    const cards = screen.getAllByTestId("infographic-card");
    expect(cards.map((c) => c.textContent)).toEqual([`Two images${PROMISE} · 1/2`, `Two images${PROMISE} · 2/2`]);
});

it("skips step 1 and keeps the other headings as 2 and 3", () => {
    open("A3");
    expect(screen.queryByTestId("infographic-card")).toBeNull();
    expect(headings().slice(0, 2)).toEqual(["2 · Understand", "3 · Do"]);
});

const openLightbox = () => {
    const card = screen.getByTestId("infographic-card");
    card.focus();
    fireEvent.click(card);
    return card;
};

it("opens a full-screen dialog with the image, contained, and locks body scroll", () => {
    open("A1");
    openLightbox();
    const overlay = screen.getByRole("dialog");
    expect(overlay.getAttribute("aria-modal")).toBe("true");
    const img = within(overlay).getByRole("img");
    expect(img.getAttribute("src")).toBe("/img/a1.png");
    expect(img.className).toContain("object-contain");
    expect(document.body.style.overflow).toBe("hidden");
});

const closers: Array<[string, () => void]> = [
    ["click on the backdrop", () => fireEvent.click(screen.getByRole("dialog"))],
    ["click on the image", () => fireEvent.click(screen.getByRole("img", { name: /Infographic for/ }))],
    ["Escape", () => fireEvent.keyDown(document, { key: "Escape" })],
    ["Space", () => fireEvent.keyDown(document, { key: " " })],
    ["Enter", () => fireEvent.keyDown(document, { key: "Enter" })],
    ["ArrowRight", () => fireEvent.keyDown(document, { key: "ArrowRight" })],
    ["wheel", () => fireEvent.wheel(window)],
    ["scroll", () => fireEvent.scroll(window)],
    [
        "swipe",
        () => {
            fireEvent.touchStart(window, { touches: [{ clientX: 100, clientY: 100 }] });
            fireEvent.touchMove(window, { touches: [{ clientX: 100, clientY: 160 }] });
        },
    ],
];

it.each(closers)("closes on %s, returns focus to the card and unlocks scroll", (_name, act_) => {
    open("A1");
    const card = openLightbox();
    expect(screen.queryByRole("dialog")).toBeTruthy();
    act(() => act_());
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(card);
    expect(document.body.style.overflow).toBe("");
});

it("does not close on a lone modifier key, a key repeat or a tiny finger jitter", () => {
    open("A1");
    openLightbox();
    fireEvent.keyDown(document, { key: "Shift" });
    fireEvent.keyDown(document, { key: "Enter", repeat: true });
    fireEvent.touchStart(window, { touches: [{ clientX: 100, clientY: 100 }] });
    fireEvent.touchMove(window, { touches: [{ clientX: 102, clientY: 103 }] });
    expect(screen.queryByRole("dialog")).toBeTruthy();
});

it("a keyboard-only user can open with Enter-activated button and close with a key", () => {
    open("A1");
    const card = screen.getByTestId("infographic-card");
    expect(card.tagName).toBe("BUTTON");
    expect(card.getAttribute("tabindex")).not.toBe("-1");
    fireEvent.click(card); // a button's Enter/Space activation is a click
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(card);
});

// Course-level infographic (issue #613): one card in the header, same lightbox, nothing when unset.
const courseWithInfographic: CourseConfig = { ...course, slug: "activate-your-dormant-potential", infographic: "/img/course.png" };
const openCourse = (c: CourseConfig) =>
    render(
        <MemoryRouter initialEntries={[`/grow/${c.slug}?ep=A1`]}>
            <CoursePage course={c} />
        </MemoryRouter>,
    );

it("shows a course card in the header, above the first episode, with title and tagline", () => {
    const { container } = openCourse(courseWithInfographic);
    const card = screen.getByTestId("course-infographic-card");
    expect(card.tagName).toBe("BUTTON");
    expect(card.textContent).toBe(`Your Unfolding Potential${en.course.tagline}`);
    expect(card.getAttribute("aria-haspopup")).toBe("dialog");
    expect(card.querySelector("svg")).toBeTruthy();
    expect(screen.getByRole("region", { name: "The whole mini-training at a glance" })).toBeTruthy();
    // the episode card is separate and still there
    expect(screen.getAllByTestId("infographic-card")).toHaveLength(1);
    const html = container.innerHTML;
    expect(html.indexOf("course-infographic-card")).toBeLessThan(html.indexOf("Full episode"));
    expect(html.indexOf("course-infographic-card")).toBeGreaterThan(html.indexOf(en.course.tagline));
    // no image until it is opened
    expect(container.querySelectorAll("img")).toHaveLength(0);
});

it("the course card opens the course image full screen and any action closes it", () => {
    openCourse(courseWithInfographic);
    const card = screen.getByTestId("course-infographic-card");
    card.focus();
    fireEvent.click(card);
    const overlay = screen.getByRole("dialog");
    expect(overlay.getAttribute("aria-label")).toBe("The whole mini-training at a glance");
    expect(within(overlay).getByRole("img").getAttribute("src")).toBe("/img/course.png");
    act(() => {
        fireEvent.keyDown(document, { key: "Escape" });
    });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(card);
});

it("renders no course card when the course has no infographic", () => {
    openCourse(course);
    expect(screen.queryByTestId("course-infographic-card")).toBeNull();
    expect(screen.queryByRole("region", { name: "The whole mini-training at a glance" })).toBeNull();
});
