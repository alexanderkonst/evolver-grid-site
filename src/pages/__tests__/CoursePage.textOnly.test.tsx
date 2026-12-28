// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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
        t: (key: string, opts?: Record<string, string>) => {
            const raw = key.split(".").reduce<unknown>((v, part) => (v as Record<string, unknown> | undefined)?.[part], en);
            const text = typeof raw === "string" ? raw : typeof opts?.defaultValue === "string" ? opts.defaultValue : key;
            return text.replace(/\{\{(\w+)\}\}/g, (_m, name: string) => opts?.[name] ?? "");
        },
    }),
}));

afterEach(() => {
    cleanup();
    window.localStorage.clear();
});

const course: CourseConfig = {
    ...ACTIVATE_YOUR_DORMANT_POTENTIAL,
    slug: "test-course",
    practices: [],
    modules: [
        {
            id: "m",
            title: "M",
            episodes: [
                { code: "V1", title: "Video one", youtubeId: "abc123" },
                {
                    code: "T1",
                    title: "Text only",
                    youtubeId: "",
                    points: ["First point.", "Second point."],
                    practice: "Do the small thing.",
                    practiceDuration: "60 s",
                    infographic: ["/img/one.png", "/img/two.png"],
                },
                { code: "S1", title: "Soon", youtubeId: "" },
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

it("renders points, practice card and a card per infographic in place of the iframe", () => {
    const { container } = open("T1");
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.queryByTestId("video-coming-soon")).toBeNull();
    expect(screen.getByTestId("episode-text")).toBeTruthy();
    expect(screen.getByText("First point.")).toBeTruthy();
    expect(screen.getByText("Second point.")).toBeTruthy();
    expect(screen.getByTestId("episode-practice").textContent).toContain("Do the small thing.");
    expect(screen.getByTestId("episode-practice").textContent).toContain("60 s");
    // Infographics are cards that open the image, never inline images.
    expect(container.querySelectorAll("img")).toHaveLength(0);
    expect(screen.getAllByTestId("infographic-card")).toHaveLength(2);
});

it("keeps the video player for an episode with a video", () => {
    const { container } = open("V1");
    expect(container.querySelector("iframe")?.getAttribute("src")).toContain("abc123");
    expect(screen.queryByTestId("episode-text")).toBeNull();
});

it("keeps 'Video coming soon' for an episode with neither video nor points", () => {
    open("S1");
    expect(screen.getByTestId("video-coming-soon")).toBeTruthy();
    expect(screen.queryByTestId("episode-text")).toBeNull();
});

it("lists the text-only episode in the sidebar and opens it from there", () => {
    open("V1");
    fireEvent.click(screen.getByRole("button", { name: /Text only/ }));
    expect(screen.getByTestId("episode-text")).toBeTruthy();
});
