// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import i18n from "@/i18n/config";
import { courseLinePath, courseShifts } from "@/data/skillTrees";
import SkillTrees from "../SkillTrees";

vi.mock("@/integrations/supabase/client", () => ({
    supabase: { auth: { onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }) } },
}));
vi.mock("@/lib/courseOutroAnswers", () => ({ getOutroAnswer: vi.fn() }));
vi.mock("@/components/Navigation", () => ({ default: () => <nav data-testid="site-nav" /> }));
vi.mock("@/components/Footer", () => ({ default: () => <footer data-testid="site-footer" /> }));

afterEach(async () => {
    cleanup();
    await i18n.changeLanguage("en");
});

const open = (path: string, embedded = true) =>
    render(<MemoryRouter initialEntries={[`/game/learn/skill-trees?path=${path}`]}><SkillTrees embedded={embedded} /></MemoryRouter>);

it("shows the Uniqueness line's course shifts as one line each, with no site chrome inside the shell", () => {
    open("uniqueness");
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(courseShifts.filter(c => c.lineId === "uniqueness").length);
    expect(screen.getByText(/When my day goes badly · Before: .* · Now: /)).toBeTruthy();
    expect(screen.queryByTestId("site-nav")).toBeNull();
    expect(screen.queryByTestId("site-footer")).toBeNull();
    // BoldText splits the words into spans, so compare the text without spaces.
    expect(screen.getAllByRole("button")[0].textContent?.replace(/\s/g, "")).toBe("BACKTOACADEMY");
});

it("shows the Mind line's course shifts for ?path=mind, in Russian too", async () => {
    await i18n.changeLanguage("ru");
    open("mind");
    expect(screen.getAllByRole("listitem")).toHaveLength(courseShifts.filter(c => c.lineId === "learning").length);
    expect(screen.getAllByText(/Когда .* · Было: .* · Стало: /).length).toBeGreaterThan(0);
});

it("every course's Intro link opens the line that holds its shift", () => {
    expect(courseLinePath("uniqueness")).toBe("uniqueness");
    expect(courseLinePath("learning")).toBe("mind");
});
