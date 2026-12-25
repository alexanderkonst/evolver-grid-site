// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { Link, MemoryRouter } from "react-router-dom";
import SiteLogo from "@/components/SiteLogo";

vi.mock("@/components/game/MoonMedallion", () => ({ default: () => <Link data-medallion="" to="/village" aria-label="Back to village" /> }));
vi.mock("@/components/BrandLockup", () => ({ default: () => <div><Link data-medallion="" to="/village" aria-label="Back to village" /><Link to="/" aria-label="I: home" /></div> }));

beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function () {
    return this.closest("[hidden]") ? new DOMRect() : new DOMRect(12, 12, 40, 40);
  });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

const open = (path: string, local?: React.ReactNode) => render(<MemoryRouter initialEntries={[path]}><SiteLogo />{local}</MemoryRouter>);

describe("site medallion coverage", () => {
  it.each(["/auth", "/quiz", "/rite/readiness", "/build/equilibrium", "/hero"])("keeps village and home links available on %s without a local header", async (path) => {
    open(path);
    await waitFor(() => expect(screen.getByRole("link", { name: "Back to village" }).getAttribute("href")).toBe("/village"));
    expect(screen.getByRole("link", { name: "I: home" }).getAttribute("href")).toBe("/");
  });

  it("does not duplicate an already visible page medallion", async () => {
    open("/", <Link data-medallion="" to="/village" aria-label="Local village" />);
    await waitFor(() => expect(screen.queryByRole("link", { name: "Back to village" })).toBeNull());
    expect(screen.getByRole("link", { name: "Local village" })).toBeTruthy();
  });

  it("restores the global lockup when the local medallion becomes hidden", async () => {
    const view = open("/", <Link data-medallion="" to="/village" aria-label="Local village" />);
    await waitFor(() => expect(screen.queryByRole("link", { name: "Back to village" })).toBeNull());
    view.rerender(<MemoryRouter initialEntries={["/"]}><SiteLogo /><div hidden><Link data-medallion="" to="/village" aria-label="Local village" /></div></MemoryRouter>);
    await waitFor(() => expect(screen.getByRole("link", { name: "Back to village" }).getAttribute("href")).toBe("/village"));
  });
});
