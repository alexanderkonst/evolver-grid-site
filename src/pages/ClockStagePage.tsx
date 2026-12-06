import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { useTranslation } from "react-i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import BiologicClock, { PLASMA } from "@/components/game/BiologicClock";
import {
  DRIFT_EVERY_MS, STAGE_BGS, STAGE_BG_CSS, STAGE_RESERVE_PX, STAGE_TICK_MS,
  driftOffset, stageSizeRules, loadStageBg, nextStageBg, saveStageBg, type StageBg,
} from "@/lib/clockStage";
import "./ClockStagePage.css";

/**
 * /equilibrium: the iPad clock stage. The same BiologicClock (same engine, dial taps, the «Open Equilibrium →» door under it),
 * full screen on a full-moon-light field. Spec: docs/specs/equilibrium/biologic_clock_rings_spec.md,
 * «iPad clock stage on /equilibrium». The product page stays at /build/equilibrium.
 */

const CONTROLS_FADE_MS = 3000;

type FullscreenDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => Promise<void> | void; webkitFullscreenEnabled?: boolean };
type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
type WakeLockSentinelLike = { release: () => Promise<void>; addEventListener?: (type: "release", cb: () => void) => void };
type WakeLockNav = Navigator & { wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinelLike> } };

const browserStorage = (): Storage | null => {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
};

const fullscreenElement = (): Element | null => {
  const d = document as FullscreenDoc;
  return d.fullscreenElement ?? d.webkitFullscreenElement ?? null;
};

const canFullscreen = (el: HTMLElement | null): boolean => {
  const d = document as FullscreenDoc;
  return !!el && (typeof el.requestFullscreen === "function" || typeof (el as FullscreenEl).webkitRequestFullscreen === "function")
    && (d.fullscreenEnabled !== false) && (d.webkitFullscreenEnabled !== false);
};

/** Screen Wake Lock while the stage is visible: re-acquired when the tab comes back, released on leave. */
const useWakeLock = (): void => {
  useEffect(() => {
    const nav = navigator as WakeLockNav;
    if (!nav.wakeLock) return;
    let sentinel: WakeLockSentinelLike | null = null;
    let cancelled = false;
    const acquire = async () => {
      if (document.visibilityState !== "visible" || sentinel) return;
      try {
        const s = await nav.wakeLock!.request("screen");
        if (cancelled) {
          void s.release();
          return;
        }
        sentinel = s;
        s.addEventListener?.("release", () => { if (sentinel === s) sentinel = null; });
      } catch {
        // refused (low battery, no gesture yet): the page still works, the screen may dim
      }
    };
    const onVisibility = () => { if (document.visibilityState === "visible") void acquire(); };
    void acquire();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisibility);
      void sentinel?.release();
      sentinel = null;
    };
  }, []);
};

/** Screen care: a whole-pixel offset, new every 10 minutes. */
const useDrift = (): { x: number; y: number } => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const id = window.setInterval(() => setOffset(driftOffset()), DRIFT_EVERY_MS);
    return () => window.clearInterval(id);
  }, []);
  return offset;
};

/**
 * The shell puts the stage under its own header (phone, tablet) and inside the pane's top padding.
 * Measure both so the stage ends exactly at the bottom of the screen and covers the padding.
 * Re-measured on resize and rotation. Also the stage's own width and the window's visible height in px (`w`, `vh`): the fallback for a
 * browser with no container units or no `dvh` sizes the dial from them (clockStage.ts, issue #652).
 */
const useStageBox = (ref: { current: HTMLElement | null }): { top: number; pull: number; w: number; vh: number } => {
  const [box, setBox] = useState({ top: 0, pull: 0, w: 0, vh: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const main = el.closest("main");
      const top = Math.max(0, Math.round((main ?? el).getBoundingClientRect().top));
      const pull = main ? Math.max(0, parseFloat(getComputedStyle(main).paddingTop) || 0) : 0;
      const w = Math.round(el.clientWidth);
      const vh = Math.round(window.innerHeight || document.documentElement.clientHeight || 0);
      setBox((b) => (b.top === top && b.pull === pull && b.w === w && b.vh === vh ? b : { top, pull, w, vh }));
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    // the menu folding changes the stage's width without a window resize
    const ro = typeof ResizeObserver === "function" && ref.current ? new ResizeObserver(measure) : null;
    if (ro && ref.current) ro.observe(ref.current);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
      ro?.disconnect();
    };
  }, [ref]);
  return box;
};

/** The rim of the dial's own circle, in viewBox units from its centre: the clay disc (r 100), or in view 3 the outer edge of the Year ring. */
const dialOuterUnits = (view: string | null | undefined): number => (view === "3" ? PLASMA.year + PLASMA.width / 2 + 1 : 100);

/**
 * Is a tap at (x, y) on the dial, its crown, its door or a stage control? The dial's SVG is a square box over the disc: a hit on a drawn part of
 * it (a ring, a label, a word) counts; a hit on the bare SVG counts only inside its circle. Everything else, including the rest of `.bio-clock`'s
 * box, is empty stage space.
 */
export const isOnDial = (target: Element, x: number, y: number): boolean => {
  if (target.closest("[data-stage-control], .bio-clock__crown, .bio-clock__door")) return true;
  const dial = target.closest<SVGSVGElement>(".bio-clock__dial");
  if (!dial) return false;
  if (target !== dial) return true; // a ring, a word or a label: drawn, so on the dial
  const box = dial.getBoundingClientRect();
  if (box.width <= 0) return true; // not laid out: keep the dial's own behaviour
  const view = dial.closest(".bio-clock")?.getAttribute("data-view");
  const units = dial.viewBox?.baseVal?.width || (view === "3" ? 2 * (100 + 38) : 200);
  const radiusPx = (dialOuterUnits(view) / units) * box.width;
  return Math.hypot(x - (box.left + box.width / 2), y - (box.top + box.height / 2)) <= radiusPx;
};

export const ClockStage = () => {
  const { t } = useTranslation();
  const rootRef = useRef<HTMLDivElement>(null);
  const [bg, setBg] = useState<StageBg>(() => loadStageBg(browserStorage()));
  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFull, setIsFull] = useState(false);
  const [tip, setTip] = useState(false);
  const [fullscreenOk, setFullscreenOk] = useState(true);
  const drift = useDrift();
  const box = useStageBox(rootRef);
  useWakeLock();

  // The full-screen button fades after 3 s without touch and returns on touch.
  const fadeTimer = useRef<number | undefined>(undefined);
  const wake = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(fadeTimer.current);
    fadeTimer.current = window.setTimeout(() => setControlsVisible(false), CONTROLS_FADE_MS);
  }, []);
  useEffect(() => {
    wake();
    const events = ["pointerdown", "pointermove", "touchstart", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, wake));
      window.clearTimeout(fadeTimer.current);
    };
  }, [wake]);

  // No element fullscreen (iPhone Safari): no button, only the Add to Home Screen line.
  useEffect(() => {
    if (!canFullscreen(rootRef.current)) {
      setFullscreenOk(false);
      setTip(true);
    }
    const onChange = () => setIsFull(!!fullscreenElement());
    document.addEventListener("fullscreenchange", onChange);
    document.addEventListener("webkitfullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      document.removeEventListener("webkitfullscreenchange", onChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    const el = rootRef.current as FullscreenEl | null;
    if (!el) return;
    try {
      if (fullscreenElement()) {
        const d = document as FullscreenDoc;
        await (d.exitFullscreen?.() ?? d.webkitExitFullscreen?.());
      } else {
        await (el.requestFullscreen?.() ?? el.webkitRequestFullscreen?.());
      }
    } catch {
      setTip(true); // refused: still a working stage; point to Add to Home Screen
    }
  };

  // A tap on empty stage space cycles the background A → B → C → A. «On the dial» is only the dial's own disc and rings (in the expanded view
  // also the Year and Day rings and their labels), the crown, the door and the controls: `.bio-clock` itself is as wide as the stage (issue #661),
  // so «inside .bio-clock» says nothing. Taps on the dial toggle dial ↔ dial + Year and Day. A portalled dialog is not inside the stage in the
  // DOM, so a click in the birthday prompt never reaches here as a stage tap.
  // Capture phase: a tap in the dial's transparent square outside its circle (the SVG's own box) must not also toggle the view.
  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as Element;
    if (!e.currentTarget.contains(target)) return;
    if (isOnDial(target, e.clientX, e.clientY)) return;
    if (target.closest(".bio-clock")) e.stopPropagation();
    setBg((cur) => {
      const next = nextStageBg(cur);
      saveStageBg(browserStorage(), next);
      return next;
    });
  };

  const style = {
    "--stage-top": `${box.top}px`, "--stage-pull": `${box.pull}px`, "--drift-x": `${drift.x}px`, "--drift-y": `${drift.y}px`,
    "--stage-reserve": `${STAGE_RESERVE_PX}px`,
    // not measured yet (first paint, tests): the CSS fallbacks 100vw / 100vh apply
    ...(box.w > 0 ? { "--stage-w": `${box.w}px` } : {}),
    ...(box.vh > 0 ? { "--stage-vh": `${box.vh}px` } : {}),
  } as CSSProperties;

  return (
    <div ref={rootRef} className="clock-stage" data-bg={bg} style={style} onClickCapture={onStageClick} role="presentation">
      {STAGE_BGS.map((b) => (
        <div key={b} className="clock-stage__bg" data-bg-layer={b} data-on={b === bg ? "true" : "false"} aria-hidden="true" style={{ background: STAGE_BG_CSS[b] }} />
      ))}

      {/* The dial's size: rules on the clock with a fallback that always draws, the container-unit fit inside @supports (clockStage.ts) */}
      <style>{stageSizeRules()}</style>

      <div className="clock-stage__square" role="region" aria-label={t("clockStage.aria", "Biologic clock")}>
        <BiologicClock place="village" placement="card" tickMs={STAGE_TICK_MS} />
      </div>

      {fullscreenOk && (
        <button
          type="button"
          className="clock-stage__control clock-stage__control--full"
          data-stage-control
          data-visible={controlsVisible ? "true" : "false"}
          onClick={() => void toggleFullscreen()}
        >
          {isFull ? t("clockStage.exitFullscreen", "Exit full screen") : t("clockStage.fullscreen", "Full screen")}
        </button>
      )}

      {tip && <p className="clock-stage__tip" data-stage-control>{t("clockStage.addToHome", "For a view without browser bars: Share, then Add to Home Screen.")}</p>}
    </div>
  );
};

/**
 * The page: the stage inside the shell with the rail folded, logo hidden, and no pane 2 at all (issue #626: the stage has no
 * rows for it, so an opened pane was an empty dark column). The rail's own seam folds and unfolds the menu.
 */
const ClockStagePage = () => (
  <GameShellV2 hideLogo defaultRailMinimized defaultSectionsPanelClosed hideSectionsPane>
    <ClockStage />
  </GameShellV2>
);

export default ClockStagePage;
