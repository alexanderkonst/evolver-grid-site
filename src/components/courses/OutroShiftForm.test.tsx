// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@/i18n/config";
import { OutroShiftForm } from "./OutroShiftForm";

afterEach(cleanup);

function setup(onSubmit = vi.fn()) {
  render(<OutroShiftForm courseSlug="nature" shiftText="My course shift" onSubmit={onSubmit} />);
  return screen.getByRole<HTMLButtonElement>("button", { name: "Save" });
}

describe("OutroShiftForm", () => {
  it("requires a rating and offers ten 44px tap targets", () => {
    const save = setup();
    expect(screen.getByText("My course shift")).toBeTruthy();
    expect(screen.getByText("1 = not at all, 10 = fully")).toBeTruthy();
    expect(save.disabled).toBe(true);
    const ratings = screen.getAllByRole("button", { name: /^\d+$/ });
    expect(ratings).toHaveLength(10);
    ratings.forEach((button, i) => {
      expect(button.getAttribute("aria-label")).toBe(String(i + 1));
      expect(button.classList.contains("h-[44px]")).toBe(true);
      expect(button.classList.contains("w-[44px]")).toBe(true);
    });
    fireEvent.click(ratings[9]);
    expect(save.disabled).toBe(false);
  });

  it("disables save while pending and replaces the form on success", async () => {
    let finish!: () => void;
    const pending = new Promise<void>(resolve => { finish = resolve; });
    const submit = vi.fn(() => pending);
    const save = setup(submit);
    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(save);
    expect(submit).toHaveBeenCalledWith(1, "");
    expect(save.disabled).toBe(true);
    expect(save.textContent).toBe("…");
    finish();
    expect(await screen.findByText("Saved. Thank you.")).toBeTruthy();
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("preserves both answers after a failure and retries", async () => {
    const submit = vi.fn().mockRejectedValueOnce(new Error("offline"));
    const save = setup(submit);
    const rating = screen.getByRole("button", { name: "7" });
    const words = screen.getByLabelText<HTMLTextAreaElement>("In your words: how did the shift happen?");
    fireEvent.click(rating);
    fireEvent.change(words, { target: { value: "I slowed down." } });
    fireEvent.click(save);
    expect((await screen.findByRole("alert")).textContent).toBe("Could not save. Try again.");
    expect(rating.getAttribute("aria-pressed")).toBe("true");
    expect(words.value).toBe("I slowed down.");
    fireEvent.click(save);
    expect(submit).toHaveBeenNthCalledWith(2, 7, "I slowed down.");
    expect(await screen.findByText("Saved. Thank you.")).toBeTruthy();
  });
});
