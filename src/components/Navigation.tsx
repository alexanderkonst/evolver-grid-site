import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { RAIL_PLACES, railState } from "@/lib/railPlaces";
import { usePlaceStates } from "@/hooks/usePlaceStates";
import { closedShortLine, placeLine } from "@/lib/placeState";
import { openDoorLine, openDoorOf, openDoorWord } from "@/lib/placeRooms";
import { cn } from "@/lib/utils";

/**
 * Navigation — the top bar for the few pages that render outside the game shell.
 *
 * WP-4 (game_of_being_you.md §14.1.2, §14.6): there is one menu on the site, the 11
 * places of the village map, and this bar is that menu laid flat. It replaces the old
 * top nav (game of life / tools / library / contact / donate) with the same places, in
 * the same order, under the same names and in the same states as the rail and `/village`
 * (`RAIL_PLACES` + `usePlaceStates`). A closed place stays on the bar, faded, with its
 * «Opens when …» line; it is not a link.
 *
 * Reads WP-1 tokens only (surface, text, lock), so every skin renders it.
 */

/** Routes where the game shell (or a full-bleed screen) already carries the menu. */
const HIDE_ON_ROUTES = ["/game", "/start", "/zone-of-genius", "/quality-of-life-map"];

const Navigation = () => {
  const { pathname } = useLocation();
  const { states, ready } = usePlaceStates();
  // Issue #443 wave 3 (item 4): a closed place is `aria-disabled`, not `disabled` and not a dead span:
  // it keeps focus, and its «Opens when …» line shows on hover, on focus and on tap. The line sits in a
  // row under the bar (the bar scrolls sideways, so a floating card would be clipped).
  const [tip, setTip] = useState<string | null>(null);
  useEffect(() => {
    if (!tip) return;
    const timer = window.setTimeout(() => setTip(null), 4500);
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && setTip(null);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [tip]);

  if (HIDE_ON_ROUTES.some((route) => pathname.startsWith(route))) return null;

  return (
    <nav
      aria-label="Village"
      className="sticky top-0 z-40 border-b"
      style={{
        background: "var(--surface-panel)",
        borderColor: "var(--surface-card-border)",
      }}
    >
      <ul className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-2">
        <li className="shrink-0">
          <Link
            to="/village"
            className="rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] hover:underline"
            style={{ color: "var(--text-primary)" }}
          >
            Village
          </Link>
        </li>
        {RAIL_PLACES.map((place) => {
          // Issue #443 A1: until the save loads the state is unknown. Draw the place neutral
          // (dimmed, not a link, no lock line) and settle once, instead of lit then grey.
          const loading = !ready;
          const state = railState(states, place.key) ?? "open";
          const active = pathname === place.to || pathname.startsWith(`${place.to}/`);
          // A closed place whose door stands open (the Market's Shop) links through that door, as on the map.
          const door = !loading && state === "closed" && !active ? openDoorOf(place) : undefined;
          // The place the player stands in is current, never locked (issue #443 wave 3, item 3).
          const closed = !loading && state === "closed" && !active && !door;
          const line = door ? openDoorLine(place) : closed ? closedShortLine(place) : placeLine(place, state === "closed" ? "open" : state);
          const cls = cn(
            "block rounded-full px-3 py-1.5 text-xs uppercase tracking-[0.14em] whitespace-nowrap",
            active && "font-bold underline underline-offset-4",
          );
          return (
            <li key={place.key} className="shrink-0" data-place={place.key} data-place-state={loading ? "loading" : state}>
              {loading && !active ? (
                <span
                  className={cls}
                  aria-disabled="true"
                  aria-busy="true"
                  style={{ color: "var(--text-muted)", opacity: "var(--lock-dim)" }}
                >
                  {place.name}
                </span>
              ) : closed ? (
                <button
                  type="button"
                  className={cls}
                  aria-disabled="true"
                  title={line}
                  onClick={() => setTip((cur) => (cur === place.key ? null : place.key))}
                  onMouseEnter={() => setTip(place.key)}
                  onMouseLeave={() => setTip((cur) => (cur === place.key ? null : cur))}
                  onFocus={() => setTip(place.key)}
                  onBlur={() => setTip((cur) => (cur === place.key ? null : cur))}
                  style={{ color: "var(--text-muted)", filter: "var(--lock-filter)", opacity: "var(--lock-dim)", cursor: "default" }}
                >
                  {place.name}
                  <span className="sr-only">. {line}</span>
                </button>
              ) : (
                <Link
                  to={door?.to ?? place.to}
                  className={cls}
                  title={line}
                  aria-current={active ? "page" : undefined}
                  style={{ color: "var(--text-body)" }}
                >
                  {place.name}
                  {door && <span className="sr-only">. {openDoorWord(place)}</span>}
                  {state === "next" && <span className="sr-only"> (next)</span>}
                  {state === "live" && <span className="sr-only"> (live now)</span>}
                  {state === "done" && <span className="sr-only"> (done)</span>}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
      {tip && (
        <p
          role="status"
          className="mx-auto max-w-6xl px-3 pb-2 text-xs italic"
          style={{ color: "var(--text-body)" }}
        >
          {closedShortLine(RAIL_PLACES.find((p) => p.key === tip)!)}
        </p>
      )}
    </nav>
  );
};

export default Navigation;
