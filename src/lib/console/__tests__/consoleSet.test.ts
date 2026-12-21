// Console visual design, slice 6 (authorship and My set): docs/specs/console/visual-design-v0.md §6f.
import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn() } } }));

import { CONSOLE_BUTTONS, BUTTON_IDS } from "../phoenixChain";
import { authorName, mySet } from "../consoleSet";

describe("authorName", () => {
  it("shows the author of the five Phoenix buttons as Evolver", () => {
    expect(authorName("evolver")).toBe("Evolver");
  });

  it("an author not in the registry shows as written, never blank and never throws", () => {
    expect(authorName("marina")).toBe("marina");
    expect(authorName("")).toBe("");
  });
});

describe("mySet", () => {
  it("lists the modules in the player's Console: today the Phoenix chain, all five steps", () => {
    const set = mySet();
    expect(set).toHaveLength(1);
    expect(set[0].id).toBe("phoenix");
    expect(set[0].steps).toEqual([...BUTTON_IDS]);
  });

  it("takes author and tier from the button records, so a button by another author shows up with no rewrite", () => {
    const [first] = CONSOLE_BUTTONS;
    expect(mySet()[0].author).toBe(first.author);
    expect(mySet()[0].tier).toBe("free");
    const paid = CONSOLE_BUTTONS.map((b, i) => (i === 2 ? { ...b, tier: "paid" as const } : b));
    expect(mySet(paid)[0].tier).toBe("paid");
    const guest = CONSOLE_BUTTONS.map((b) => ({ ...b, author: "marina" }));
    expect(mySet(guest)[0].author).toBe("marina");
  });
});
