/**
 * Forum boards (issue #714, Phase A). Replaces the outside-messenger map of v1 and `rooms.ts`
 * of v2 of the issue; neither is created. Our own module, no outside chats (Sasha 2026-12-18 22:21).
 *
 * moduleId -> board slug. A module is listed here when its board has opened. For now every
 * module in src/data/etalonFacets.ts has an entry and slug = moduleId; a board with no threads
 * shows «This board opens with its first members». A test keeps the keys equal to the module ids.
 */
export const LEADERSHIP_CIRCLE_BOARD = "leadership-circle";

export const forumBoards: Record<string, string> = {
  // 1 · Theory of Everything
  "universal-ontology": "universal-ontology",
  "mathematical-formalization": "mathematical-formalization",
  "physical-formalization": "physical-formalization",
  "holonic-taxonomy-of-knowledge": "holonic-taxonomy-of-knowledge",
  "modular-applied-theories": "modular-applied-theories",
  "primitives-maps": "primitives-maps",
  "knowledge-graph": "knowledge-graph",
  "research-collaboration": "research-collaboration",
  // 2 · I / the Game
  "the-game": "the-game",
  "heros-path": "heros-path",
  "cult-design": "cult-design",
  "cult-game-parts": "cult-game-parts",
  "game-navigation": "game-navigation",
  "villages-and-spaces": "villages-and-spaces",
  "build-your-own": "build-your-own",
  "real-architecture": "real-architecture",
  "no-xp": "no-xp",
  "skill-tree": "skill-tree",
  "growth-systems": "growth-systems",
  "art-gallery": "art-gallery",
  "yellow-pages": "yellow-pages",
  messenger: "messenger",
  "bulletin-board": "bulletin-board",
  // 3 · Meta-Etalon
  scales: "scales",
  "path-growth-form": "path-growth-form",
  "catalog-and-router": "catalog-and-router",
  "shift-shop": "shift-shop",
  "shift-as-product": "shift-as-product",
  "building-apps": "building-apps",
  "wizard-and-template": "wizard-and-template",
  // 4 · Console
  "ai-trinity": "ai-trinity",
  "console-of-etalons": "console-of-etalons",
  "hyper-personalization": "hyper-personalization",
  "activation-of-potential": "activation-of-potential",
  "golden-age-harness": "golden-age-harness",
  "token-payment": "token-payment",
  // 5 · Uniqueness & collective
  "uniqueness-scanner": "uniqueness-scanner",
  "unique-business-canvas": "unique-business-canvas",
  excalibur: "excalibur",
  "pmf-built": "pmf-built",
  "modular-collaboration": "modular-collaboration",
  "founders-collective": "founders-collective",
  "bounty-system": "bounty-system",
  "economy-of-change": "economy-of-change",
  // 6 · Etalons & technologies
  "phase-shift-library": "phase-shift-library",
  "living-etalons": "living-etalons",
  infographics: "infographics",
  "interface-design": "interface-design",
  "insight-to-button": "insight-to-button",
  equilibrium: "equilibrium",
};

/** Board slug for a module id, or undefined if its board is not listed. */
export function boardForModule(moduleId: string): string | undefined {
  return forumBoards[moduleId];
}
