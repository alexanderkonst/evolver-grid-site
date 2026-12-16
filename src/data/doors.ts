/**
 * The six entry doors (issue #699). One door per primary face = the six sectors of
 * docs/core/project-map.md; decision: docs/core/synthesis/roadmap-through-map-2026-12.md §7b (C4).
 *
 * `href` is the one route a quiet link points to. Face 2 spans `/` and `/you`; face 5 spans
 * `/collective` and its business pages; face 6 is `/products` (with `/library` reached from inside it).
 * Labels live in the `otherDoors.*` i18n namespace (en / es / ru); the English below is the fallback.
 */
export type DoorId = "theory" | "game" | "etalon" | "ai" | "business" | "shifts";

export interface DoorDef {
  id: DoorId;
  href: string;
  /** English fallback: the plain name. */
  name: string;
  /** English fallback: one plain line. */
  line: string;
}

export const DOORS: readonly DoorDef[] = [
  { id: "theory", href: "/theory", name: "Theory", line: "A theory of everything built together" },
  { id: "game", href: "/", name: "The game", line: "A game that makes you more yourself" },
  { id: "etalon", href: "/etalon", name: "Meta-Etalon", line: "The infrastructure of the Golden Age" },
  { id: "ai", href: "/ai-os", name: "My AI", line: "An AI switched on by who you are" },
  { id: "business", href: "/collective", name: "Founders", line: "Your unique business, and a collective of sovereign founders" },
  { id: "shifts", href: "/products", name: "Shifts", line: "Etalons, technologies and products" },
];
