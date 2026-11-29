import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import BiologicClock from "@/components/game/BiologicClock";
import MoonFocusLine from "@/components/game/MoonFocusLine";
import { tr } from "@/lib/villageCopy";
import "./MoonDial.css";

/**
 * MoonDial — the Equilibrium watch on the village map (village-as-dashboard step 2; #385, #405). A
 * compact BiologicClock in the top-right corner of the map frame (the Village mounts it inside
 * `vl-frame`): view 1 is the dial alone; views 2–3 drop a card (≤ 340 px) from it over the map. The
 * player's own Moon Focus is under the Moon block of that card, so nothing runs under the place
 * labels. On a phone the open card pushes «Your next move» down (`onPush`) instead of covering it. Do now is gone (PR #380): the clock shows cycles, never actions. The view is remembered
 * for the village separately from the profile.
 */

/** The village switches to its one-column phone layout (map in the flow, «Your next move» below) at this width. */
export const PHONE_QUERY = "(max-width: 767px)";
/** Air between the open card and the block pushed down under it, px. */
const PUSH_GAP = 12;

/**
 * How far the open watch (dial + card) runs past the bottom of the map frame, plus a little air, px; 0 when it
 * fits inside. On the phone the card hangs below the frame, over «Your next move»: the village adds this much
 * space under the frame so the card pushes that block down instead of covering it (v6.3 item 1).
 */
export const clockPush = (watchTop: number, watchHeight: number, frameHeight: number): number => {
  const over = watchTop + watchHeight - frameHeight;
  return over > 0 ? Math.ceil(over + PUSH_GAP) : 0;
};

/**
 * Reports `clockPush` for the watch inside its map frame on a phone (0 elsewhere): measured on mount, whenever
 * the watch or the frame changes size (a view change, a long Moon Focus, a rotation), and when the screen
 * crosses the phone width.
 */
const useClockPush = (onPush?: (px: number) => void) => {
  const ref = useRef<HTMLElement>(null);
  const cb = useRef(onPush);
  cb.current = onPush;
  useEffect(() => {
    const el = ref.current;
    const frame = el?.closest<HTMLElement>(".vl-frame");
    if (!el || !frame || typeof window === "undefined") return;
    const phone = typeof window.matchMedia === "function" ? window.matchMedia(PHONE_QUERY) : null;
    const measure = () => {
      cb.current?.(phone?.matches ? clockPush(el.offsetTop, el.offsetHeight, frame.offsetHeight) : 0);
    };
    measure();
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    ro?.observe(frame);
    phone?.addEventListener?.("change", measure);
    return () => {
      ro?.disconnect();
      phone?.removeEventListener?.("change", measure);
      cb.current?.(0);
    };
  }, []);
  return ref;
};

// ── The open panel must not cover the map's labels (issue #614, item 2) ──
export type Rect = { left: number; top: number; right: number; bottom: number };
const overlapArea = (a: Rect, b: Rect): number =>
  Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
/** A place label counts a thousand times a piece of building art: the labels must never be covered, the art only when there is no other room. */
const LABEL_WEIGHT = 1000;
/** The panel's widths, widest first: it narrows only when no spot is free at the wider one (the text wraps, the panel grows taller). */
export const PANEL_WIDTHS = [340, 300, 270] as const;
/** What a narrower panel costs, per px narrower, in the placement's score (px² of art): it narrows only when that frees real room. */
const NARROW_COST = 100;

/**
 * Where the open text panel goes on the desktop map. It starts under the dial (`panel`, its natural place and width). If that covers no label
 * and no place art it stays; otherwise it takes the spot inside `bounds` that covers the least: labels first, then art, then how much it had
 * to narrow, then distance. `sizes` gives its height at each narrower width (`PANEL_WIDTHS`), right edges aligned with the natural place.
 * It never overlaps the dial (`dial`, with `margin` of air) and keeps `margin` to the edge of `bounds`. Returns the shift in px (from the
 * natural place at the chosen width) and the width to use (null: the natural one).
 */
export const placePanel = ({
  panel, dial, bounds, labels, art = [], sizes = [], margin = 8, step = 12,
}: {
  panel: Rect; dial: Rect; bounds: Rect; labels: Rect[]; art?: Rect[]; sizes?: Array<{ w: number; h: number }>; margin?: number; step?: number;
}): { dx: number; dy: number; width: number | null; labelOverlap: number } => {
  const labelOnly = (r: Rect) => labels.reduce((n, l) => n + overlapArea(r, l), 0);
  const cost = (r: Rect) => labelOnly(r) * LABEL_WEIGHT + art.reduce((n, a) => n + overlapArea(r, a), 0);
  if (cost(panel) === 0) return { dx: 0, dy: 0, width: null, labelOverlap: 0 };
  const w0 = panel.right - panel.left;
  const h0 = panel.bottom - panel.top;
  const clear = { left: dial.left - margin, top: dial.top - margin, right: dial.right + margin, bottom: dial.bottom + margin };
  const options = [{ w: w0, h: h0 }, ...sizes.filter((o) => o.w < w0)];
  let best = { left: panel.left, top: panel.top, w: w0, h: h0, score: cost(panel) + 1e-3 };
  for (const { w, h } of options) {
    const baseLeft = panel.right - w; // the natural place at this width: right edges aligned
    const xMin = bounds.left + margin;
    const xMax = bounds.right - margin - w;
    const yMin = Math.max(bounds.top + margin, dial.top);
    const yMax = bounds.bottom - margin - h;
    if (xMax < xMin || yMax < yMin) continue;
    const consider = (left: number, top: number) => {
      const r: Rect = { left, top, right: left + w, bottom: top + h };
      if (overlapArea(r, clear) > 0) return;
      const score = cost(r) + NARROW_COST * (w0 - w) + 1e-3 * Math.hypot(left - baseLeft, top - panel.top);
      if (score < best.score) best = { left, top, w, h, score };
    };
    for (let top = yMin; top <= yMax + 0.5; top += step) {
      for (let left = xMin; left <= xMax + 0.5; left += step) consider(left, top);
      consider(xMax, top);
    }
    for (let left = xMin; left <= xMax + 0.5; left += step) consider(left, yMax);
  }
  const placed: Rect = { left: best.left, top: best.top, right: best.left + best.w, bottom: best.top + best.h };
  return {
    dx: Math.round(best.left - (panel.right - best.w)),
    dy: Math.round(best.top - panel.top),
    width: best.w === w0 ? null : best.w,
    labelOverlap: labelOnly(placed),
  };
};

const rectOf = (el: Element): Rect => {
  const r = el.getBoundingClientRect();
  return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
};
const inflate = (r: Rect, by: number): Rect => ({ left: r.left - by, top: r.top - by, right: r.right + by, bottom: r.bottom + by });
/** What the open panel keeps clear of: the place labels, and the village's own title, cards and lines. */
const KEEP_CLEAR = ".vl-pin__link > :not(.vl-dot), .vl-move__card, .vl-move__changed, .vl-foot .vl-hint, .vl-head, .vl-corner";
/** A place's art: the pin's dot with this much of the building around it, px. */
const ART_REACH = 44;

/**
 * Keeps the open panel off the village's place labels on the desktop map (a phone shows the labels in a list, under the map, so nothing
 * there is covered). The panel is shifted with `--bc-panel-dx / dy` (a CSS `transform`) and may narrow with `--bc-panel-w`; measured on
 * mount, on resize and when the panel opens, closes or grows. A shift never changes the layout; a narrower width settles in one pass.
 */
const usePanelAvoid = () => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const frame = el?.closest<HTMLElement>(".vl-frame");
    if (!el || !frame || typeof window === "undefined") return;
    const phone = typeof window.matchMedia === "function" ? window.matchMedia(PHONE_QUERY) : null;
    let shift = { dx: 0, dy: 0 };
    const apply = (dx: number, dy: number, width: number | null) => {
      shift = { dx, dy };
      el.style.setProperty("--bc-panel-dx", `${dx}px`);
      el.style.setProperty("--bc-panel-dy", `${dy}px`);
      if (width === null) el.style.removeProperty("--bc-panel-w");
      else el.style.setProperty("--bc-panel-w", `${width}px`);
      el.setAttribute("data-panel-shifted", dx !== 0 || dy !== 0 || width !== null ? "true" : "false");
    };
    const measure = () => {
      const panelEl = el.querySelector<HTMLElement>(".bio-clock__readout");
      const stageEl = el.querySelector(".bio-clock__stage");
      if (!panelEl || !stageEl || phone?.matches) return apply(0, 0, null);
      el.style.removeProperty("--bc-panel-w"); // measure from the natural width
      const now = rectOf(panelEl);
      const natural: Rect = { left: now.left - shift.dx, top: now.top - shift.dy, right: now.right - shift.dx, bottom: now.bottom - shift.dy };
      // the height at each narrower width (the text wraps)
      const sizes = PANEL_WIDTHS.filter((w) => w < natural.right - natural.left).map((w) => {
        el.style.setProperty("--bc-panel-w", `${w}px`);
        return { w, h: panelEl.getBoundingClientRect().height };
      });
      el.style.removeProperty("--bc-panel-w");
      const f = rectOf(frame);
      const bounds: Rect = { left: Math.max(0, f.left), top: Math.max(0, f.top), right: Math.min(window.innerWidth, f.right), bottom: Math.min(window.innerHeight, f.bottom) };
      const root = el.closest("main") ?? document;
      const labels = Array.from(root.querySelectorAll(KEEP_CLEAR)).map(rectOf).map((r) => inflate(r, 4));
      const art = Array.from(frame.querySelectorAll(".vl-pin .vl-dot")).map((d) => inflate(rectOf(d), ART_REACH));
      const { dx, dy, width } = placePanel({ panel: natural, dial: rectOf(stageEl), bounds, labels, art, sizes });
      apply(dx, dy, width);
    };
    measure();
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    ro?.observe(frame);
    window.addEventListener("resize", measure);
    phone?.addEventListener?.("change", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
      phone?.removeEventListener?.("change", measure);
    };
  }, []);
  return ref;
};

export const MoonDial = ({ className, onPush, size }: { className?: string; onPush?: (px: number) => void; size?: number }) => {
  const { t } = useTranslation();
  const pushRef = useClockPush(onPush);
  const avoidRef = usePanelAvoid();
  const ref = useCallback((node: HTMLElement | null) => {
    (pushRef as { current: HTMLElement | null }).current = node;
    (avoidRef as { current: HTMLElement | null }).current = node;
  }, [pushRef, avoidRef]);
  return (
    <aside ref={ref} className={`moon-dial${className ? ` ${className}` : ""}`} aria-label={tr(t, "village.dial.aria", "Moon dial: tonight in Equilibrium")}>
      <BiologicClock className="moon-dial__clock" placement="card" place="village" size={size}>
        <MoonFocusLine redirect="/village" />
      </BiologicClock>
    </aside>
  );
};

export default MoonDial;
