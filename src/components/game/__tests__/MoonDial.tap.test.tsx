// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
vi.mock("@/modules/equilibrium/hooks/useEquilibriumV2", () => ({ useEquilibriumV2: () => ({ birthday: null, loading: false, user: null, refresh: vi.fn() }) }));
vi.mock("@/modules/equilibrium/components/BirthdayPrompt", () => ({ default: () => null }));
vi.mock("react-i18next", () => ({ useTranslation: () => ({ i18n: { language: "en" }, t: (key: string, opts?: Record<string, unknown>) => opts?.defaultValue ?? key }) }));
import MoonDial from "../MoonDial";
afterEach(cleanup);
const Harness = () => {
  const [line, setLine] = useState("Collective copy");
  return <MemoryRouter><MoonDial onTap={() => setLine("Full moon. Harvesting.")} /><p role="status">{line}</p></MemoryRouter>;
};
describe("R4g-1 moon dial tap", () => {
  it.each(["tap", "Enter", " "])("%s reports the dial activation, replacing highlighted place text", (action) => {
    render(<Harness />);
    const dial = screen.getByRole("button", { name: /Harvesting|Prepping|Clearing|Planning|Intending|Clarifying|Celebrating|Resourcing/ });
    expect(screen.getByRole("status").textContent).toBe("Collective copy");
    if (action === "tap") fireEvent.click(dial); else fireEvent.keyDown(dial, { key: action });
    expect(screen.getByRole("status").textContent).toBe("Full moon. Harvesting.");
  });
});
