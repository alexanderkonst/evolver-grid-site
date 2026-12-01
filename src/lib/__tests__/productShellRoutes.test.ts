import { describe, expect, it } from "vitest";
import { isProductLandingRoute, pathHidesLogo, pathUsesLayoutShell } from "../shellRoutes";

describe("public product shell routes", () => {
  it.each(["/products", "/products/crossing", "/products/vector", "/products/pmf"])("supplies the persistent shell without duplicate branding on %s", path => {
    expect(isProductLandingRoute(path)).toBe(true);
    expect(pathUsesLayoutShell(path)).toBe(true);
    expect(pathHidesLogo(path)).toBe(true);
  });

  it.each(["/products/evolution-portal", "/products/founder-read", "/products/build", "/products/crossing/other"])("keeps other product routes outside this change: %s", path => {
    expect(isProductLandingRoute(path)).toBe(false);
    expect(pathUsesLayoutShell(path)).toBe(false);
    expect(pathHidesLogo(path)).toBe(false);
  });

  it("preserves Ignite and the quiz holdout", () => {
    expect(pathUsesLayoutShell("/ignite")).toBe(true);
    expect(pathUsesLayoutShell("/quiz")).toBe(false);
  });
});

// Issue #443 (A9): the Holo Map is inside the game shell.
describe("holomap shell (issue #443)", () => {
  it("gets the layout shell and hides the logo tile", async () => {
    const { pathUsesLayoutShell, pathHidesLogo } = await import("../shellRoutes");
    expect(pathUsesLayoutShell("/holomap")).toBe(true);
    expect(pathHidesLogo("/holomap")).toBe(true);
  });
});

// Issue #575: /equilibrium is the iPad clock stage; the page mounts its own shell so the nav starts folded.
describe("clock stage shell (issue #575)", () => {
  it("is a holdout: the page owns its shell, the layout adds none", () => {
    expect(pathUsesLayoutShell("/equilibrium")).toBe(false);
  });

  it("leaves the product page in the layout shell", () => {
    expect(pathUsesLayoutShell("/build/equilibrium")).toBe(true);
    expect(pathHidesLogo("/build/equilibrium")).toBe(true);
  });
});
