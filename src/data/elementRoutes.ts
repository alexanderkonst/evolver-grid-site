/**
 * The five short element addresses (roadmap row 8c slice 1; spec
 * docs/02-strategy/five-places-and-villages-2026-12.md Part 1 §1.3–1.4).
 *
 * `/ether` `/air` `/water` `/fire` `/earth` are redirects only: each lands on the element's one main
 * place, and the old route keeps working unchanged. The element sign on the Village map and in the
 * rail links here. The quarter logic (which place stands in which quarter) stays in villagePlaces.ts.
 */

import type { ElementKey } from "@/data/villagePlaces";

export type ElementRoute = {
  /** The short address. */
  path: string;
  /** Where it lands (an existing route; its own guard applies). */
  to: string;
  /** English name of the place it lands on, for the aria-label «<Element>: <Place>». */
  place: string;
  /**
   * Pages where the sign would point at the page you are already on: a link there looks dead, so the
   * sign stays a plain sign (judge, row 8c). Ether lands on Home for a signed-in player and, through
   * Home's own guard, on the Entry Portal for a guest.
   */
  here: readonly string[];
};

export const ELEMENT_ROUTES: Record<ElementKey, ElementRoute> = {
  ether: { path: "/ether", to: "/game/me/overview", place: "Home", here: ["/game/me/overview", "/zone-of-genius/entry"] },
  air: { path: "/air", to: "/game/your-ai", place: "My AI", here: ["/game/your-ai"] },
  water: { path: "/water", to: "/game/collaborate/matches", place: "Matchmaking", here: ["/game/collaborate/matches"] },
  fire: { path: "/fire", to: "/game/learn", place: "Learning", here: ["/game/learn"] },
  earth: { path: "/earth", to: "/collective", place: "Collective", here: ["/collective"] },
};

/** The five routes in the quarters' order (ether, air, water, fire, earth), for the router. */
export const ELEMENT_ROUTE_LIST: readonly (ElementRoute & { key: ElementKey })[] = (
  Object.keys(ELEMENT_ROUTES) as ElementKey[]
).map((key) => ({ key, ...ELEMENT_ROUTES[key] }));
