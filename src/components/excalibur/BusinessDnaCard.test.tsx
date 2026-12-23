// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { dnaCopy } from "@/data/businessDnaCopy";
import { deliveryState } from "../../../supabase/functions/_shared/businessDna";
import BusinessDnaCard from "./BusinessDnaCard";

const invoke = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));

it("offers another send when the lease expires and stops polling", async () => {
  vi.useFakeTimers();
  const lease = new Date(Date.now() + 30_000).toISOString();
  invoke.mockImplementation(async () => ({
    data: { state: deliveryState("sending", lease, Date.now()) },
  }));
  const card = render(<BusinessDnaCard lang="en" cycle="2026-12-23" answered={false} />);
  const advance = (ms: number) => act(async () => { await vi.advanceTimersByTimeAsync(ms); });
  try {
    await advance(0);
    expect(screen.getByText(dnaCopy.en.waiting)).toBeTruthy();
    await advance(15_000);
    expect(invoke).toHaveBeenCalledTimes(2);
    expect(screen.queryByRole("button")).toBeNull();
    await advance(15_000);
    expect(screen.getByRole("button", { name: dnaCopy.en.send }).hasAttribute("disabled")).toBe(false);
    await advance(30_000);
    expect(invoke).toHaveBeenCalledTimes(3);
  } finally {
    card.unmount();
    vi.useRealTimers();
  }
});

it.each([true, false])("revalidates an edited page only with a saved upload (saved=%s)", async (saved) => {
  vi.useFakeTimers();
  const status = {
    state: "allowed", linkedin: "", page: "https://example.org/",
    ...(saved && { filename: "resume.pdf", revision: "old" }),
  };
  const page = "https://example.org/about";
  invoke.mockReset()
    .mockResolvedValueOnce({ data: status })
    .mockResolvedValueOnce({ data: { ...status, page, revision: "new" } });
  const card = render(<BusinessDnaCard lang="en" answered={false} />);
  try {
    await act(async () => { await vi.advanceTimersByTimeAsync(0); });
    const build = screen.getByRole("button", { name: dnaCopy.en.build });
    fireEvent.change(screen.getByLabelText(dnaCopy.en.page), { target: { value: page } });
    expect(build.hasAttribute("disabled")).toBe(true);
    await act(async () => { await vi.advanceTimersByTimeAsync(600); });
    if (saved) {
      expect(invoke).toHaveBeenLastCalledWith("generate-business-dna", {
        body: expect.objectContaining({ action: "validate", revision: "old", page }),
      });
    } else {
      expect(invoke).toHaveBeenCalledTimes(1);
    }
    expect(build.hasAttribute("disabled")).toBe(!saved);
  } finally {
    card.unmount();
    vi.useRealTimers();
  }
});
