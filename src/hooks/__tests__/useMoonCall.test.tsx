// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CharacterSheetData } from "@/hooks/useCharacterSheet";
import type { CallRow } from "@/lib/moonCall";

/**
 * Roadmap 4.3 on a guest's device: one call per moon, the same record edited by a second answer,
 * no second call in the same moon, and an unanswered call carries across moons.
 */

const invoke = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
import { phrase } from "@/hooks/useOneNextThing";
import { callItemFor } from "@/lib/moonCall";
vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (k: string) => k, i18n: { resolvedLanguage: "ru" } }),
}));

import { GUEST_KEY, useMoonCall } from "@/hooks/useMoonCall";

const guest = {
  userId: null,
  profileId: null,
  topTalent: null,
  missionTitle: null,
  qol: null,
  assets: { count: 0, top: [] },
  offerSaved: false,
  uniquenessPhrase: null,
  tagline: null,
  victories: [],
  isLoading: false,
} as unknown as CharacterSheetData & { isLoading: boolean };

const stored = (): CallRow[] => JSON.parse(window.localStorage.getItem(GUEST_KEY) ?? "[]");

const mount = async () => {
  const hook = renderHook(() => useMoonCall(guest, true));
  await waitFor(() => expect(hook.result.current.state.status).toBe("ready"));
  return hook;
};

beforeEach(() => window.localStorage.clear());
afterEach(cleanup);

describe("useMoonCall (guest)", () => {
  it("navigation previews the board pick without minting a row or calling the model for a guest", async () => {
    invoke.mockClear();
    const preview = renderHook(() => useMoonCall(guest, true, true));
    await waitFor(() => expect(preview.result.current.state.status).toBe("ready"));
    const state = preview.result.current.state;
    expect(stored()).toEqual([]);
    const board = (await mount()).result.current.state;
    if (state.status !== "ready" || board.status !== "ready") throw new Error("no call");
    expect(state.call.item).toEqual(board.call.item);
    expect(invoke).not.toHaveBeenCalled();
  });

  it("keeps a mounted navigation preview in sync with both board answers", async () => {
    const preview = renderHook(() => useMoonCall(guest, true, true));
    await waitFor(() => expect(preview.result.current.state).toMatchObject({ call: { answer: null, rowId: "" } }));
    const board = await mount();

    for (const answer of ["later", "taken"] as const) {
      await act(async () => board.result.current.answer(answer));
      preview.rerender();
      expect(preview.result.current.state).toMatchObject({ status: "ready", call: { answer } });
      expect(preview.result.current.state).toEqual(board.result.current.state);
    }
    expect(stored()).toHaveLength(1);
  });

  it("a new player gets one call: name the gift, with the «why now» in their language", async () => {
    const { result } = await mount();
    const s = result.current.state;
    if (s.status !== "ready") throw new Error("no call");
    expect(s.call.item.id).toBe("button-top-talent");
    expect(s.call.step.id).toBe("reveal");
    expect(s.call.step.now).toMatch(/назвать свой дар/);
    expect(s.call.answer).toBeNull();
    expect(s.call.nextMoon).toBeGreaterThan(Date.now());
    expect(stored()).toHaveLength(1);
  });

  it("a second visit in the same moon shows the same call and mints nothing", async () => {
    const first = await mount();
    const id = first.result.current.state.status === "ready" ? first.result.current.state.call.rowId : "";
    first.unmount();
    const second = await mount();
    const s = second.result.current.state;
    expect(s.status === "ready" && s.call.rowId).toBe(id);
    expect(stored()).toHaveLength(1);
  });

  it("answers edit the same record; the answer holds on the next visit; no second call", async () => {
    const first = await mount();
    await act(async () => first.result.current.answer("later"));
    expect(stored()).toHaveLength(1);
    expect(stored()[0].status).toBe("later");
    await act(async () => first.result.current.answer("taken"));
    expect(stored()).toHaveLength(1);
    expect(stored()[0].status).toBe("taken");
    first.unmount();

    const second = await mount();
    const s = second.result.current.state;
    expect(s.status === "ready" && s.call.answer).toBe("taken");
    expect(stored()).toHaveLength(1);
  });

  it("keeps the hanging card across moons until Take or Later", async () => {
    const forty = new Date(Date.now() - 40 * 86_400_000).toISOString();
    window.localStorage.setItem(
      GUEST_KEY,
      JSON.stringify([
        { id: "old", item_id: "button-top-talent", kind: "button", node: "T1", status: "open", offered_at: forty, resolved_at: null },
      ]),
    );
    const { result } = await mount();
    const s = result.current.state;
    if (s.status !== "ready") throw new Error("no call");
    expect(s.call.rowId).toBe("old");
    const rows = stored();
    expect(rows).toHaveLength(1);
    expect(rows.find((r) => r.id === "old")?.status).toBe("open");
  });

  it("disabled (saving first, or the save unread): no call, the board keeps its menu", () => {
    const { result } = renderHook(() => useMoonCall(guest, false));
    expect(result.current.state.status).toBe("none");
    expect(stored()).toHaveLength(0);
  });
});

describe("why now", () => {
  const item = callItemFor("line-mission")!;
  const shift = { when: "When ready", was: "", now: "Name a mission" };

  it("requests only the chosen item and accepts a single sentence", async () => {
    invoke.mockResolvedValueOnce({ data: { why: "Tu don señala una misión." } });
    expect(await phrase(item, shift, "es")).toBe("Tu don señala una misión.");
    expect(invoke).toHaveBeenLastCalledWith("suggest-next-quest", { body: {
      mode: "one-next-thing-why", item: { title: item.title.es, kind: item.kind }, shift, target_language: "es",
    } });
    invoke.mockResolvedValueOnce({ data: { why: "First. Second." } });
    expect(await phrase(item, shift, "en")).toBe("");
    invoke.mockRejectedValueOnce(new Error("offline"));
    expect(await phrase(item, shift, "ru")).toBe("");
  });

  it("keeps the fallback after three seconds", async () => {
    vi.useFakeTimers();
    try {
      invoke.mockReturnValueOnce(new Promise(() => {}));
      const pending = phrase(item, shift, "ru");
      await vi.advanceTimersByTimeAsync(3000);
      expect(await pending).toBe("");
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });
});
