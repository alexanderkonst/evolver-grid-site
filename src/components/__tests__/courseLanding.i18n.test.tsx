// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import i18n from "@/i18n/config";
import CourseSalesPage from "@/components/CourseSalesPage";
import { getCourseSales } from "@/data/courseSales";

vi.mock("@/integrations/supabase/client", () => ({
    supabase: {
        auth: {
            getSession: vi.fn(async () => ({ data: { session: null } })),
            onAuthStateChange: vi.fn(() => ({ data: { subscription: { unsubscribe: vi.fn() } } })),
        },
        functions: { invoke: vi.fn() },
    },
}));

afterEach(async () => {
    cleanup();
    await i18n.changeLanguage("en");
});

const open = (slug: string) =>
    render(
        <HelmetProvider>
            <MemoryRouter><CourseSalesPage course={getCourseSales(slug)!} /></MemoryRouter>
        </HelmetProvider>,
    );

it.each([
    ["ru", "Природа", "С тобой всё в порядке", "Для кого", "Начать мини-тренинг"],
    ["es", "Naturaleza", "Contigo no pasa nada", "Para quién es", "Empezar la miniformación"],
])("shows the Nature landing in %s: H1, sections, episode titles and the start button", async (lng, h1, episode, forWhom, cta) => {
    await i18n.changeLanguage(lng);
    open("nature");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(h1);
    expect(screen.getByText(forWhom)).toBeTruthy();
    expect(screen.getByText(new RegExp(episode))).toBeTruthy();
    expect(screen.queryByText(/Nothing Is Wrong With You/)).toBeNull();
    expect(screen.getAllByRole("link", { name: cta }).length).toBeGreaterThan(0);
});

it("keeps English on the English landing", async () => {
    open("nature");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Nature");
    expect(screen.getByText(/Nothing Is Wrong With You/)).toBeTruthy();
});
