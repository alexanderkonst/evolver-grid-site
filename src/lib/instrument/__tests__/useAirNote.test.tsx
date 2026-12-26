// @vitest-environment jsdom
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useAirNote } from "../useAirNote";

/**
 * Row 9, judge 2026-12-25 09:10 MST: the guest «My AI» message could not be dismissed
 * (a second tap and Escape did nothing). The note now closes on a second tap, on Escape,
 * and when the player moves to another place.
 */
describe("useAirNote: the guest «instrument isn't with you yet» message", () => {
  it("opens on the first tap", () => {
    const { result } = renderHook(() => useAirNote());
    expect(result.current.note).toBeNull();
    act(() => result.current.toggle("Not carried yet."));
    expect(result.current.note).toBe("Not carried yet.");
  });

  it("closes on a second tap", () => {
    const { result } = renderHook(() => useAirNote());
    act(() => result.current.toggle("Not carried yet."));
    act(() => result.current.toggle("Not carried yet."));
    expect(result.current.note).toBeNull();
  });

  it("closes on Escape", () => {
    const { result } = renderHook(() => useAirNote());
    act(() => result.current.toggle("Not carried yet."));
    act(() => { window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" })); });
    expect(result.current.note).toBeNull();
  });

  it("closes when asked to clear (the player moved to another place)", () => {
    const { result } = renderHook(() => useAirNote());
    act(() => result.current.toggle("Not carried yet."));
    act(() => result.current.clear());
    expect(result.current.note).toBeNull();
  });

  it("ignores other keys", () => {
    const { result } = renderHook(() => useAirNote());
    act(() => result.current.toggle("Not carried yet."));
    act(() => { window.dispatchEvent(new KeyboardEvent("keydown", { key: "a" })); });
    expect(result.current.note).toBe("Not carried yet.");
  });
});
