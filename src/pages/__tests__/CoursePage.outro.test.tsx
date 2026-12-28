// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import "@/i18n/config";
import { ACTIVATE_YOUR_DORMANT_POTENTIAL as course } from "@/data/courses/activateYourDormantPotential";
import { getOutroAnswer, saveOutroAnswer } from "@/lib/courseOutroAnswers";
import CoursePage from "../CoursePage";

const { session } = vi.hoisted(() => ({ session: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({
    supabase: { auth: {
        getSession: session,
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }),
    } },
}));
vi.mock("@/hooks/useCourseAskContext", () => ({ useCourseAskContext: () => ({}) }));
vi.mock("@/lib/courseOutroAnswers", () => ({ getOutroAnswer: vi.fn(), saveOutroAnswer: vi.fn() }));

afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.resetAllMocks();
});

function openCourse(signedIn: boolean, videosOnly = false) {
    session.mockResolvedValue({ data: { session: signedIn ? { user: { id: "player" } } : null } });
    const modules = [{ id: "m", title: "Module", episodes: [{ code: "A1", title: "Outro", youtubeId: "abc123" }] }];
    render(<MemoryRouter><CoursePage course={{ ...course, modules, videosOnly }} /></MemoryRouter>);
}

it("shows guests a sign-in hint without loading answers", async () => {
    openCourse(false);
    expect(await screen.findByText("Sign in to save your answer.")).toBeTruthy();
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(getOutroAnswer).not.toHaveBeenCalled();
});

it("saves a signed-in player's rating and words once for this course", async () => {
    vi.mocked(getOutroAnswer).mockResolvedValue(null);
    openCourse(true);
    fireEvent.click(await screen.findByRole("button", { name: "8" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "I can plan" } });
    fireEvent.click(screen.getByText("Save"));
    expect(await screen.findByText("I can plan")).toBeTruthy();
    expect(saveOutroAnswer).toHaveBeenCalledTimes(1);
    expect(saveOutroAnswer).toHaveBeenCalledWith(course.slug, 8, "I can plan");
});

it("shows the saved answer below the video list and lets the player revise it", async () => {
    vi.mocked(getOutroAnswer).mockResolvedValue({
        rating: 7, words: "My shift", user_id: "player", course_slug: course.slug,
        created_at: "", id: "answer",
    });
    openCourse(true, true);
    expect(await screen.findByText("My shift")).toBeTruthy();
    expect(getOutroAnswer).toHaveBeenCalledWith(course.slug);
    expect(screen.getByText("7/10")).toBeTruthy();
    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(screen.getByText("Edit"));
    expect(screen.getByRole("textbox")).toBeTruthy();
});
