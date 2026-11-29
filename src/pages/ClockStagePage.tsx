import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import BiologicClock from "@/components/game/BiologicClock";
import {
  DRIFT_EVERY_MS, STAGE_BGS, STAGE_BG_CSS, STAGE_SIZE_CSS, STAGE_TICK_MS,
  driftOffset, loadStageBg, nextStageBg, saveStageBg, type StageBg,
} from "@/lib/clockStage";
import "./ClockStagePage.css";

/**
 * /equilibrium: the iPad clock stage. The same BiologicClock (same engine, dial taps, words card),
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
 * Re-measured on resize and rotation.
 */
const useStageBox = (ref: { current: HTMLElement | null }): { top: number; pull: number } => {
  const [box, setBox] = useState({ top: 0, pull: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const main = el.closest("main");
      const top = Math.max(0, Math.round((main ?? el).getBoundingClientRect().top));
      const pull = main ? Math.max(0, parseFloat(getComputedStyle(main).paddingTop) || 0) : 0;
      setBox((b) => (b.top === top && b.pull === pull ? b : { top, pull }));
    };
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, [ref]);
  return box;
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

  // A tap anywhere outside the dial (and its card and controls) cycles the background A → B → C → A.
  // Taps on the dial keep the dial → words → Year and Day cycle. A portalled dialog is not inside the
  // stage in the DOM, so a click in the birthday prompt never reaches here as a stage tap.
  const onStageClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as Element;
    if (!e.currentTarget.contains(target)) return;
    if (target.closest(".bio-clock, [data-stage-control]")) return;
    setBg((cur) => {
      const next = nextStageBg(cur);
      saveStageBg(browserStorage(), next);
      return next;
    });
  };

  const style = { "--stage-top": `${box.top}px`, "--stage-pull": `${box.pull}px`, "--drift-x": `${drift.x}px`, "--drift-y": `${drift.y}px` } as CSSProperties;

  return (
    <div ref={rootRef} className="clock-stage" data-bg={bg} style={style} onClick={onStageClick} role="presentation">
      {STAGE_BGS.map((b) => (
        <div key={b} className="clock-stage__bg" data-bg-layer={b} data-on={b === bg ? "true" : "false"} aria-hidden="true" style={{ background: STAGE_BG_CSS[b] }} />
      ))}

      <div className="clock-stage__square" role="region" aria-label={t("clockStage.aria", "Biologic clock")}>
        <BiologicClock place="village" placement="card" size={STAGE_SIZE_CSS} tickMs={STAGE_TICK_MS} />
      </div>

      <Link to="/build/equilibrium" className="clock-stage__control clock-stage__control--link" data-stage-control>
        {t("clockStage.equilibrium", "Equilibrium →")}
      </Link>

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
