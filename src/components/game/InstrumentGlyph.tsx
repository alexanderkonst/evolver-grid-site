/**
 * InstrumentGlyph — the closed instrument (docs/specs/navigation-instrument/architecture.md §4):
 * the air octahedron inscribed in a transparent glass sphere, with today's moon on the sphere's rim.
 * No element icons inside: a glint on any element shows as one small dot at the right vertex.
 *
 * The SVG holds the glass, the octahedron and the moon. CSS animates the haze. The button also
 * opens on Enter or a swipe up.
 */
import { forwardRef, useCallback, useEffect, useId, useRef, useState } from "react";
import type { ElementKey } from "@/data/villagePlaces";
import { getVillageSky } from "@/lib/villageSky";
import { SWIPE_OPEN_PX } from "@/lib/yourAiInstrument";
import { FACE_ALPHA, GLYPH_SEAM_ALPHA, GLYPH_SEAM_WIDTH, SKY_DEEP, SKY_LIGHT, SKY_MID } from "@/lib/airOctahedron";
import { GLINT_DOT, GLYPH_PX, MOON_RADIUS, OCTAHEDRON as O, SPHERE_CENTER, SPHERE_RADIUS, liftAbove, moonCenter, moonLitPolygon } from "@/lib/instrument/glyph";
import type { Glints } from "@/lib/instrument/glint";
import "./InstrumentGlyph.css";

const MOON_REFRESH_MS = 15 * 60 * 1000;
const pt = ([x, y]: readonly [number, number]) => `${x},${y}`;
/** The four visible faces carry the look (Sasha's etalon): sky tones, upper left lightest, lower right deepest. */
const FACES = [
  { points: [O.top, O.left, O.front].map(pt).join(" "), ...SKY_LIGHT },
  { points: [O.top, O.front, O.right].map(pt).join(" "), ...SKY_MID },
  { points: [O.left, O.front, O.bottom].map(pt).join(" "), ...SKY_MID },
  { points: [O.front, O.right, O.bottom].map(pt).join(" "), ...SKY_DEEP },
];
const OUTLINE = `M${O.top.join(" ")} ${O.right.join(" ")} ${O.bottom.join(" ")} ${O.left.join(" ")}Z`;
const SPOKES = `M${O.top.join(" ")} ${O.front.join(" ")} ${O.bottom.join(" ")} M${O.left.join(" ")} ${O.front.join(" ")} ${O.right.join(" ")}`;
/** The specular highlight: upper left, tangent to the rim, inside the sphere (0.35R × 0.14R). */
const HIGHLIGHT = {
  cx: SPHERE_CENTER.x - SPHERE_RADIUS * 0.55 * Math.SQRT1_2,
  cy: SPHERE_CENTER.y - SPHERE_RADIUS * 0.55 * Math.SQRT1_2,
  rx: SPHERE_RADIUS * 0.35,
  ry: SPHERE_RADIUS * 0.14,
};
const MOON = moonCenter();

type Props = {
  /** `litQuarters` for this player. The closed glyph no longer draws the lit bodies; callers still pass it. */
  lit?: Record<ElementKey, boolean>;
  /** Bodies whose face changed since the player was here (WP6): one quiet dot on the glyph when any has a glint, no per-element marker. */
  glints?: Glints;
  /** The crystal is in the glyph (false while it is raised in the open instrument). */
  carried: boolean;
  open: boolean;
  reduced?: boolean;
  label: string;
  /** CSS selector of elements the glyph must never cover (the next-move card): it lifts above them. */
  avoid?: string;
  onToggle: () => void;
  onSwipeUp: () => void;
};

const NO_GLINTS: Glints = {};

/** The «Chat with us» pill (ChatLauncher): the glyph never covers it, at any width or text size (WP8 polish). */
const CHAT_SELECTOR = "[data-chat-launcher]";
/** Everything the glyph keeps clear of: the screen's own `avoid` plus the chat pill. */
const avoidSelector = (avoid?: string): string => (avoid ? `${avoid}, ${CHAT_SELECTOR}` : CHAT_SELECTOR);

const InstrumentGlyph = forwardRef<HTMLButtonElement, Props>(({ glints = NO_GLINTS, carried, open, label, avoid, onToggle, onSwipeUp }, ref) => {
  const svgId = useId();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const setButton = useCallback(
    (el: HTMLButtonElement | null) => {
      buttonRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    },
    [ref],
  );
  // The lift is written straight to the element (not through React state), so it lands in the same
  // frame the card appears: no frame where the glyph sits on the card and no render lag.
  const liftRef = useRef(0);
  const openRef = useRef(open);
  openRef.current = open;

  const applyLift = useCallback((px: number) => {
    liftRef.current = px;
    const el = buttonRef.current;
    if (el) el.style.translate = px && !openRef.current ? `0 ${-px}px` : "";
  }, []);

  // Home is the bottom-right corner. Where a screen keeps something there (the next-move card spans the
  // foot of the village on a phone), the glyph rises above it, so it never covers content or controls.
  const avoidAll = avoidSelector(avoid);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = buttonRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // Where it sits now is home plus whatever lift is applied (none while the instrument is open).
      const applied = openRef.current ? 0 : liftRef.current;
      const home = { left: r.left, right: r.right, top: r.top + applied, bottom: r.bottom + applied };
      const rects = Array.from(document.querySelectorAll(avoidAll))
        .map((n) => n.getBoundingClientRect())
        .filter((a) => a.width > 0 && a.height > 0);
      const next = liftAbove(home, rects);
      if (next !== liftRef.current) applyLift(next);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    // The card arrives (the save loads) and grows without a scroll or a resize: watch for it. The
    // observer callback measures at once, before the next paint; the frame is only for scroll and resize.
    const touches = (n: Node) => n instanceof Element && (n.matches(avoidAll) || !!n.querySelector(avoidAll));
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => measure());
    const watched = new Set<Element>();
    const watch = () => {
      document.querySelectorAll(avoidAll).forEach((n) => {
        if (!watched.has(n)) {
          watched.add(n);
          ro?.observe(n);
        }
      });
    };
    const mo = new MutationObserver((records) => {
      if (!records.some((m) => Array.from(m.addedNodes).some(touches) || Array.from(m.removedNodes).some(touches))) return;
      watch();
      measure();
    });
    mo.observe(document.body, { childList: true, subtree: true });
    watch();
    measure();
    window.addEventListener("scroll", schedule, { passive: true, capture: true });
    window.addEventListener("resize", schedule);
    // A slow safety net for anything the observers cannot see (a class change that moves the card).
    const timer = window.setInterval(() => {
      if (!document.hidden) schedule();
    }, 1000);
    return () => {
      mo.disconnect();
      ro?.disconnect();
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      window.clearInterval(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [avoidAll, applyLift]);

  // Open drops the lift (the open instrument keeps the corner for its own panel); closing brings it back.
  useEffect(() => {
    applyLift(liftRef.current);
  }, [open, applyLift]);

  const [moon, setMoon] = useState(() => getVillageSky().cycle);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);

  // The moon moves slowly: look again every quarter of an hour and when the tab comes back.
  useEffect(() => {
    const look = () => setMoon(getVillageSky().cycle);
    const timer = window.setInterval(look, MOON_REFRESH_MS);
    document.addEventListener("visibilitychange", look);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", look);
    };
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    swipeRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    if (start.y - t.clientY >= SWIPE_OPEN_PX && Math.abs(t.clientX - start.x) < start.y - t.clientY) {
      e.preventDefault();
      onSwipeUp();
    }
  };

  return (
    <button
      ref={setButton}
      type="button"
      onClick={onToggle}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-label={label}
      aria-expanded={open}
      aria-haspopup="dialog"
      aria-keyshortcuts="I ."
      data-testid="instrument-glyph"
      data-open={open ? "true" : "false"}
      data-glints={Object.keys(glints).join(",")}
      style={{
        width: GLYPH_PX,
        height: GLYPH_PX,
        touchAction: "manipulation",
      }}
      className="fixed right-2 bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.75rem)] z-[81] isolate grid place-items-center rounded-full outline-none transition-transform duration-300 focus-visible:ring-2 focus-visible:ring-[#bcd7e6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e13] motion-safe:hover:scale-105 motion-safe:active:scale-95 sm:bottom-[5.5rem] sm:right-5"
    >
      {carried && <span aria-hidden="true" className="instrument-glyph-haze" />}
      <svg
        aria-hidden="true"
        data-testid="instrument-glyph-svg"
        width={GLYPH_PX}
        height={GLYPH_PX}
        viewBox={`0 0 ${GLYPH_PX} ${GLYPH_PX}`}
        className="relative block"
      >
        <defs>
          {FACES.map(({ from, to }, i) => (
            <linearGradient key={i} id={`${svgId}-face-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop stopColor={from} />
              <stop offset="1" stopColor={to} />
            </linearGradient>
          ))}
          <radialGradient id={`${svgId}-glass`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="white" stopOpacity=".04" />
            <stop offset="1" stopColor="white" stopOpacity=".14" />
          </radialGradient>
          <clipPath id={`${svgId}-cloud-clip`}><polygon points={FACES[0].points} /></clipPath>
          <filter id={`${svgId}-cloud-blur`} x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="3" /></filter>
          <filter id={`${svgId}-spec-blur`} x="-50%" y="-150%" width="200%" height="400%"><feGaussianBlur stdDeviation="2" /></filter>
        </defs>
        <circle data-testid="instrument-glyph-sphere" cx={SPHERE_CENTER.x} cy={SPHERE_CENTER.y} r={SPHERE_RADIUS}
          fill={`url(#${svgId}-glass)`} stroke="white" strokeOpacity=".35" strokeWidth=".75" />
        {carried && (
          <>
            {FACES.map(({ points }, i) => (
              <polygon key={i} points={points} fill={`url(#${svgId}-face-${i})`} fillOpacity={FACE_ALPHA} />
            ))}
            <g clipPath={`url(#${svgId}-cloud-clip)`}>
              <ellipse cx="43" cy="41" rx="13" ry="4" transform="rotate(18 43 41)" fill="white" opacity=".52"
                filter={`url(#${svgId}-cloud-blur)`} />
            </g>
            <path d={`${OUTLINE} ${SPOKES}`}
              fill="none" stroke="white" strokeWidth={GLYPH_SEAM_WIDTH} strokeOpacity={GLYPH_SEAM_ALPHA} strokeLinejoin="round" />
            {Object.keys(glints).length > 0 && (
              <circle data-testid="instrument-glyph-glint" className="motion-safe:animate-pulse"
                cx={GLINT_DOT.cx} cy={GLINT_DOT.cy} r={GLINT_DOT.r} fill="#f2f6f8" stroke="#0b0e13" />
            )}
          </>
        )}
        <ellipse data-testid="instrument-glyph-highlight" cx={HIGHLIGHT.cx} cy={HIGHLIGHT.cy} rx={HIGHLIGHT.rx} ry={HIGHLIGHT.ry}
          transform={`rotate(-45 ${HIGHLIGHT.cx} ${HIGHLIGHT.cy})`} fill="white" fillOpacity=".35" filter={`url(#${svgId}-spec-blur)`} />
        <g data-testid="instrument-glyph-moon" transform={`translate(${MOON.x} ${MOON.y})`}>
          <circle r={MOON_RADIUS} fill="#0b0e13" stroke="white" strokeOpacity=".5" />
          <polygon points={moonLitPolygon(moon, MOON_RADIUS - 0.5).map((point) => point.join(",")).join(" ")} fill="#f2f6f8" />
        </g>
      </svg>
    </button>
  );
});
InstrumentGlyph.displayName = "InstrumentGlyph";

export default InstrumentGlyph;
