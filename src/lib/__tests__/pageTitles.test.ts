import { describe, expect, it } from "vitest";
import { getPageTitle } from "@/lib/pageTitles";

describe("getPageTitle", () => {
  it("reads the Shop in the reader's language when given a translator (judge, row 8)", () => {
    const ru = (key: string) => (key === "shop.title" ? "Магазин" : key);
    expect(getPageTitle("/game/marketplace/shop/open", ru)).toBe("Магазин");
    expect(getPageTitle("/game/marketplace/shop")).toBe("Shop");
    expect(getPageTitle("/game/marketplace", ru)).toBe("Market");
  });

  it("returns empty string for root (caller drops the suffix)", () => {
    expect(getPageTitle("/")).toBe("");
  });

  it("returns Top Talent for ZoG routes", () => {
    expect(getPageTitle("/zone-of-genius/entry")).toBe("Top Talent");
  });

  it("returns Library for library subpaths", () => {
    expect(getPageTitle("/library/breathwork")).toBe("Library");
  });

  it("returns Home for the ME space routes (names from villagePlaces.ts, issue #215)", () => {
    expect(getPageTitle("/game/me")).toBe("Home");
  });

  it("uses the village place names for the spaces (issue #215)", () => {
    expect(getPageTitle("/game/journey")).toBe("Quest Board");
    expect(getPageTitle("/game/learn/genius-assessment/step-1")).toBe("Character Creation");
    expect(getPageTitle("/game/learn/qol-results")).toBe("Save Point / Level");
    expect(getPageTitle("/game/learn/today")).toBe("Daily Quests");
    expect(getPageTitle("/game/learn/paths")).toBe("Skill Tree");
    expect(getPageTitle("/game/learn")).toBe("Training");
    expect(getPageTitle("/game/marketplace")).toBe("Market");
    expect(getPageTitle("/game/collaborate/matches")).toBe("Co-working");
    expect(getPageTitle("/game/meet")).toBe("Café");
    expect(getPageTitle("/ubb")).toBe("Collective");
  });

  it("names every Journey place in the tab as the village names it (WP-15)", () => {
    expect(getPageTitle("/game/me/overview")).toBe("Home");
    expect(getPageTitle("/game/your-ai")).toBe("My AI");
    expect(getPageTitle("/build/fmf")).toBe("FMF");
  });

  it("returns Playbook for /playbook", () => {
    expect(getPageTitle("/playbook")).toBe("Playbook");
  });

  it("returns My AI for /ai-os subpaths", () => {
    expect(getPageTitle("/ai-os/benchmark")).toBe("My AI");
  });

  it("returns empty string for unknown routes (caller drops the suffix)", () => {
    expect(getPageTitle("/something-else")).toBe("");
  });
});
