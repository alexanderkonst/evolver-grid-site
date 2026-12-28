// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { createInstance } from "i18next";
import { I18nextProvider } from "react-i18next";
import en from "@/locales/en/common.json";
import { CourseShifts } from "./SkillTree";

const auth = vi.hoisted(() => ({
    change: (_userId?: string) => {},
    read: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
    supabase: { auth: {
        onAuthStateChange(callback: (event: string, session: { user: { id: string } } | null) => void) {
            auth.change = id => callback("INITIAL_SESSION", id ? { user: { id } } : null);
            auth.change();
            return { data: { subscription: { unsubscribe: vi.fn() } } };
        },
    } },
}));
vi.mock("@/lib/courseOutroAnswers", () => ({ getOutroAnswer: auth.read }));

afterEach(cleanup);

it("shows all five shifts to guests without looking up ratings", async () => {
    const i18n = createInstance();
    await i18n.init({ lng: "en", resources: { en: { translation: en } } });
    render(<I18nextProvider i18n={i18n}>
        <CourseShifts treeId="showing-up" />
        <CourseShifts treeId="growing-up" />
    </I18nextProvider>);
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
    expect(screen.getAllByText(/When .*Before: .*Now:/)).toHaveLength(5);
    expect(screen.queryByText(/my rating/)).toBeNull();
    expect(auth.read).not.toHaveBeenCalled();
});

it("shows only the player's saved rating and hides it on sign-out", async () => {
    const i18n = createInstance();
    await i18n.init({ lng: "en", resources: { en: { translation: en } } });
    auth.read.mockImplementation(async slug => slug === "nature" ? { user_id: "player", rating: 8 } : null);
    render(<I18nextProvider i18n={i18n}><CourseShifts treeId="showing-up" /></I18nextProvider>);
    act(() => auth.change("player"));
    const rating = await screen.findByText("my rating 8/10");
    expect(rating.closest("li")?.textContent).toContain("Nature");
    expect(screen.getAllByText(/my rating/)).toHaveLength(1);
    act(() => auth.change());
    expect(screen.queryByText(/my rating/)).toBeNull();
});
