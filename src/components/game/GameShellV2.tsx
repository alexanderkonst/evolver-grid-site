import { ReactNode, useState, useEffect, useRef, useCallback, useMemo, createContext, useContext } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate, useNavigationType, Outlet } from "react-router-dom";
import { ArrowLeft, ChevronRight, Menu } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { getOrCreateGameProfileId, ensureGameProfileForSignedInUser } from "@/lib/gameProfile";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
// Top-right corner icon — FYTT glyph, separate from the rail wordmark.
// AI OS routes still swap this for the merkaba below.
// Day 54+ (Sasha 2026-04-28): on AI OS routes, the top-right home icon
// uses the merkaba (matching the AI OS Space rail icon) instead of the
// default torus-dodecahedron logo.jpg. Route-detected inside the
// component so callers don't need to pass a prop.
import aiOsHomeIcon from "@/assets/mc-merkaba.png";
// Day 53 (Sasha 2026-04-27): brand torus mark used as the leading
// glyph in the mobile menu pill — pairs with the hamburger to read as
// "your home + open menu" in one affordance.
// Day 119 (Sasha 2026-07-09): mark-only brand logo swapped to the ORIGINAL
// octahedron-in-sphere (matches SpacesRail); unused logoSrc import removed.
import brandMark from "@/assets/original-octahedron-mark.png";
// Day 84 v3 (Sasha 2026-05-25): real LATAM Impact pyramid mark for the
// daouniverse mobile pill — replaces the V2 inline SVG.
import latamPyramidMark from "@/assets/latam-impact-pyramid.png";
// Day 84 (Sasha 2026-05-25): Planetir lockup for mobile pill.
import planetirLogoMark from "@/assets/planetir-logo.png";
// Day 91 (Sasha 2026-06-08): Techstars wordmark for mobile pill.
import techstarsLogoMark from "@/assets/techstars-logo.png";
import lapisStillBackground from "@/assets/lapis-parchment.webp";
import { useSkin } from "@/contexts/SkinContext";
// Day 91 (Sasha 2026-06-09): route-scope detection for demo-only
// behavior (full guest rail on /aurum and the white-label prefixes).
// Skin VALUE no longer implies demo scope now that Aurum is a
// persistable user theme — see __isFullRailScope below.
import { initialSkinScope } from "@/lib/skinScope";
import { isProductLandingRoute } from "@/lib/shellRoutes";
// Day 80 Wave 2.11: useEntryPath import retired — the video background
// now checks the URL directly at mount (see comment in MuxVideoBackground
// below) so sessionStorage-cached match flags don't poison fresh loads.
import SpacesRail from "./SpacesRail";
import SectionsPanel, { SPACE_SECTIONS, STATIC_LABEL_KEYS } from "./SectionsPanel";
import { useJourneyProgress } from "@/hooks/useJourneyProgress";
import { usePlaceStates } from "@/hooks/usePlaceStates";
import { activePlaceKey, isHomePath, PANE_BY_PLACE, RAIL_PLACES } from "@/lib/railPlaces";
import { litQuarters } from "@/lib/quarters";
import { VILLAGE_PLACES } from "@/data/villagePlaces";
import { useLinkedQuizResult } from "@/hooks/useLinkedQuizResult";
import {
    QUIZ_RESULT_EVENT,
    readLocalQuizResult,
    type LocalQuizResult,
} from "@/lib/quizOwnership";
import KeyboardShortcuts from "@/components/KeyboardShortcuts";
import { OPEN_CHAT_EVENT } from "@/components/ChatLauncher";
import SiteLogo from "@/components/SiteLogo";
import MoonMedallion from "@/components/game/MoonMedallion";
import { useTaglineLockups } from "@/lib/taglineLockups"; // row 26: the gold hand-drawn mark in the phone top bar
import YourAiInstrument from "@/components/game/YourAiInstrument";
import { InstrumentRevealGate } from "@/lib/instrument/useInstrumentReveal";
import { placeName as villagePlaceName, placeTagline } from "@/lib/villageCopy";
import { displayName } from "@/lib/displayName";
// hls.js is dynamically imported inside MuxVideoBackground to avoid module-level crashes
import { useToast } from "@/hooks/use-toast";

/**
 * Quiet architectural joinery for the canonical Lapis shell.
 *
 * This is intentionally decorative: the real controls keep their existing
 * labels and hit areas. The mechanism only gives the three planes a faint
 * physical relationship, like recessed Japanese cabinetry hardware rather
 * than a game hinge.
 */
const PlaneJoint = ({ kind, moving = false }: { kind: "pivot" | "rail"; moving?: boolean }) => (
    <span
        aria-hidden="true"
        className={cn(
            "plane-joint",
            `plane-joint--${kind}`,
            moving && "plane-joint--moving",
        )}
    >
        {kind === "pivot" ? (
            <>
                <span className="plane-joint__pivot plane-joint__pivot--upper" />
                <span className="plane-joint__pivot plane-joint__pivot--lower" />
            </>
        ) : (
            <>
                <span className="plane-joint__rail" />
                <span className="plane-joint__carriage" />
            </>
        )}
    </span>
);

/** Animated video background — Mux HLS stream behind all panels */
// Day 51 (Sasha 2026-04-25): swapped to new animated cosmic-landscape stream
// (gold particles, mountain, sunset). Visible behind translucent Pane 2 +
// content area. Pane 1 stays solid navy so the brand isn't competing.
const MUX_BG_URL = "https://stream.mux.com/hTE02fn3vOf5czL8H1s02IcVKGmIxmr4tPacZkQ5KRZwo.m3u8";
// Day 79 (Sasha 2026-05-22): match-path background. Sasha provided a new
// Mux HLS stream specifically for the collaboration-funnel surfaces. When
// `EntryPathContext.path === "match"` the video swaps to this URL across
// every funnel surface the user touches (landing, ZoG entry, assessment
// steps, etc.). The path flag persists for the session, so the bg rides
// it for free. Mount-time selection only; mid-session URL pastes between
// build and match paths are rare and a full reload covers them.
const MATCH_MUX_BG_URL = "https://stream.mux.com/HAKiVOTMZGzcf00B9dE02uAO02CzaUiuq6JVgH300OR5yjM.m3u8";
// Day 84 (Sasha 2026-05-25): daouniverse skin background. Atmospheric
// forest/canopy scene Sasha provided for the LATAM Impact white-label
// surface — replaces the default cosmic-mountain Mux stream whenever
// `useSkin().skin === "daouniverse"`. Skin-based selection takes
// precedence over match-path selection: a /daouniverse/?path=match URL
// uses the forest bg, not the match-path urban scene.
const DAOUNIVERSE_MUX_BG_URL = "https://stream.mux.com/M5AQSxoJeXg9f4XjeyaWXo6UMTu66007DRajlWqqfUbk.m3u8";
// Day 84 evening (Sasha 2026-05-25): planetir skin background. Animated
// version of the sun-pierced pine grove still that Sasha provided earlier
// (still lives in public/planetir-bg-still.png as the HLS-load fallback).
// Skin-based selection still wins over match-path: a /planetir/?path=match
// URL gets the forest bg, not the match-path urban scene.
const PLANETIR_MUX_BG_URL = "https://stream.mux.com/U1fTCt201DzXeb700iw6inJUyluSAfpiRvS7F7oGnwqc8.m3u8";
// Day 91 (Sasha 2026-06-08): techstars skin background. Startup Weekend
// group photo (animated) for the Techstars white-label surface. Skin-based
// selection takes precedence over match-path: a /techstars/?path=match URL
// uses this scene, not the match-path urban scene. Filter recipe (heavy
// brightness reduce + slight desaturate) is applied via index.css token —
// Techstars darkens their hero video aggressively for headline legibility.
const TECHSTARS_MUX_BG_URL = "https://stream.mux.com/3OG38vgsk7IkmutR3VxjYBw0100jgMJ01ivAAHWfzXxDcU.m3u8";

const MuxVideoBackground = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [videoFailed, setVideoFailed] = useState(false);
    // Day 80 Wave 2.11 → Wave 2.18 (Sasha 2026-05-22): match-path video
    // detection refined.
    //
    // Wave 2.11 used URL-only detection at mount. That fixed the
    // sessionStorage-poisoning bug (visiting /?path=match once would
    // sticky the match video on subsequent fresh visits to `/`) BUT
    // introduced a new bug: GameShellV2 re-mounts on every route change,
    // and EntryPathContext strips the ?path=match param from internal
    // navigations. So a user who arrives at /?path=match (match video)
    // and then navigates to /game/collaborate/matches would see the
    // BUILD video on the matches page — URL no longer has the param.
    //
    // Wave 2.18: same rule JourneyPage uses now —
    //   - URL has ?path=match              → match video (always)
    //   - URL no param + navigationType POP → build video (fresh load,
    //                                          no sessionStorage carryover)
    //   - URL no param + navigationType !== POP + sessionStorage match
    //                                       → match video (SPA-nav inside
    //                                          a match-flow session)
    // navigationType is "POP" on initial page load AND on back/forward;
    // it's "PUSH" / "REPLACE" on programmatic navigate() calls.
    const navigationType = useNavigationType();
    const isMatchPathNow = (() => {
        if (typeof window === "undefined") return false;
        const urlPath = new URLSearchParams(window.location.search).get("path");
        if (urlPath === "match") return true;
        if (urlPath !== null) return false; // explicit non-match URL param
        // No URL param. Honor stored entry path only on SPA-nav (not POP).
        // Day 79 (Sasha 2026-05-22): EntryPathContext was migrated from
        // sessionStorage to localStorage (so the magic-link cross-tab
        // hop preserves the path). Check localStorage first, fall back
        // to sessionStorage for users who were mid-flow when the
        // migration shipped.
        if (navigationType === "POP") return false;
        try {
            const stored =
                window.localStorage?.getItem("ftt_entry_path") ||
                window.sessionStorage?.getItem("ftt_entry_path");
            return stored === "match";
        } catch {
            return false;
        }
    })();
    // Day 84 (Sasha 2026-05-25): skin-based URL selection takes precedence
    // over match-path selection. daouniverse → forest bg; else match logic.
    // Reading via dataset (sync) instead of useSkin() avoids adding another
    // hook dependency inside this leaf component and matches how the data-skin
    // attribute is already set synchronously at App module load.
    const __initialSkin = typeof document !== "undefined"
        ? document.documentElement.dataset.skin
        : undefined;
    const __isDaoVideo = __initialSkin === "daouniverse";
    const __isPlanetirVideo = __initialSkin === "planetir";
    const __isTechstarsVideo = __initialSkin === "techstars";
    const srcUrlRef = useRef(
        __isTechstarsVideo
            ? TECHSTARS_MUX_BG_URL
            : __isPlanetirVideo
                ? PLANETIR_MUX_BG_URL
                : __isDaoVideo
                    ? DAOUNIVERSE_MUX_BG_URL
                    : isMatchPathNow
                        ? MATCH_MUX_BG_URL
                        : MUX_BG_URL
    );
    const isMatchVideo = isMatchPathNow && !__isDaoVideo && !__isPlanetirVideo && !__isTechstarsVideo;

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        const srcUrl = srcUrlRef.current;

        let hlsInstance: any = null;

        const initHls = async () => {
            try {
                const HlsModule = await import("hls.js");
                const Hls = HlsModule.default;

                if (Hls.isSupported()) {
                    hlsInstance = new Hls({ autoStartLoad: true });
                    hlsInstance.loadSource(srcUrl);
                    hlsInstance.attachMedia(video);
                    hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
                        video.play().catch(() => {});
                        video.playbackRate = 0.5;
                    });
                    hlsInstance.on(Hls.Events.ERROR, (_event: any, data: any) => {
                        if (data.fatal) setVideoFailed(true);
                    });
                } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
                    video.src = srcUrl;
                    video.addEventListener("loadedmetadata", () => {
                        video.play().catch(() => {});
                        video.playbackRate = 0.5;
                    });
                    video.addEventListener("error", () => setVideoFailed(true));
                } else {
                    setVideoFailed(true);
                }
            } catch {
                setVideoFailed(true);
            }
        };

        initHls();
        return () => { hlsInstance?.destroy(); };
    }, []);

    if (videoFailed) {
        return <img src="/gradient.jpg" alt="" className="w-full h-full object-cover" aria-hidden="true" />;
    }

    return (
        // Day 51 (Sasha 2026-04-25): scale 1.10 from top-left to crop the
        // Veo watermark in bottom-right. Top-left anchored so visual content
        // (sky, particles, mountain) stays composed; the extra ~10% grows
        // toward bottom-right and clips against the viewport edge, taking
        // the watermark with it.
        //
        // Day 80 Wave 2.11 (Sasha 2026-05-22): match-path video is more
        // visually vivid than the build-path video (gold particles +
        // bokeh + people in urban scene). The page-content text-shadow
        // halos alone weren't enough — Sasha: "the text is barely
        // legible." Added a soft cream-tinted dim overlay (12% alpha)
        // for the match video only. Build video stays at full opacity
        // — it's been working without legibility issues since Day 51.
        <>
            <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                    transform: 'scale(1.10)',
                    transformOrigin: 'top left',
                    /* Day 80 (Sasha 2026-05-23): three passes to find the
                       right balance for the match Mux video.
                         Round 1: brightness 0.72 / saturate 0.78 +
                           50-62% cream → too bright, text not legible.
                         Round 2: brightness 0.48 / saturate 0.55 +
                           75-85% cream → too dim, everything gray,
                           journey items barely visible.
                         Round 3 (this): brightness 0.62 / saturate
                           0.65 + 65-72% cream → middle ground. Video
                           reads as present ambient texture, foreground
                           text has Strong-cocktail contrast, pane 1
                           and 2 items keep their color. Build-path
                           video still untouched. */
                    filter: isMatchVideo
                        ? "brightness(0.62) saturate(0.65)"
                        : undefined,
                }}
                aria-hidden="true"
                onError={() => setVideoFailed(true)}
            />
            {isMatchVideo && (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        /* Day 80 Wave 2.14 (Sasha 2026-05-22): 28-36%.
                           Day 80 (Sasha 2026-05-23) round 1: 50-62%.
                           Day 80 (Sasha 2026-05-23) round 2: 75-85%
                             — too dim, video gone, journey items
                             washed out.
                           Day 80 (Sasha 2026-05-23) round 3: 65-72%
                             middle ground that pairs with brightness
                             0.62 / saturate 0.65 on the video filter.
                           Combined dim is enough for foreground text
                           contrast without erasing the video and
                           desaturating pane 2. */
                        background:
                            "linear-gradient(180deg, rgba(245, 241, 232, 0.72) 0%, rgba(245, 241, 232, 0.62) 50%, rgba(245, 241, 232, 0.72) 100%)",
                    }}
                />
            )}
        </>
    );
};

// Day 53 (Sasha 2026-04-27): mobile breadcrumb section labels for the
// JOURNEY space. The journey sections are built dynamically inside
// SectionsPanel.tsx (see buildJourneySections), so we mirror the
// label↔path map here for the mobile header breadcrumb. Keep in sync
// with buildJourneySections() if section paths change. Sorted longest
// path first so /playbook matches before /, etc.
// Day 55 (Sasha 2026-04-29): journey labels recast as action+outcome
// promises across the site. Mobile breadcrumb mirrors SectionsPanel
// labels exactly so the user sees the same language across surfaces.
// Day 92 (2026-06-13): copy fields extracted to i18n. `labelKey` is
// resolved with t() at render (see mobile breadcrumb below). The `path`
// fields stay byte-for-byte — they're the matching logic. Keys mirror
// SectionsPanel.tsx `buildJourneySections` labels; keep both in sync.
const JOURNEY_SECTION_LABELS: Array<{ path: string; labelKey: string }> = [
    // Day 63 (Sasha 2026-05-06): QoL assessment added to Journey pane 2 as
    // a locked tail item. Path lives at top of this list per the file's
    // longest-path-first sort rule (no `/quality-of-life-map` prefix
    // collisions with anything else, but the rule keeps the file
    // self-consistent). Mirror entry in SectionsPanel.tsx
    // `buildJourneySections` — keep both in sync.
    { path: "/quality-of-life-map/assessment", labelKey: "shell.breadcrumb.assessQol" },
    { path: "/mission-discovery", labelKey: "shell.breadcrumb.discoverMission" },
    { path: "/asset-mapping", labelKey: "shell.breadcrumb.mapAssets" },
    { path: "/playbook", labelKey: "shell.breadcrumb.takePlaybook" },
    { path: "/dashboard", labelKey: "shell.breadcrumb.seeDashboard" },
    // Day 54 (Sasha 2026-04-28): /ai-os removed — elevated to its own
    // Space. Mobile breadcrumb for /ai-os now resolves via the AI OS
    // space's own pane 2 sections (Install / Suites / Benchmark / Pricing).
    { path: "/path", labelKey: "shell.breadcrumb.seePath" },
    { path: "/ubb", labelKey: "shell.breadcrumb.buildBusiness" },
    { path: "/", labelKey: "shell.breadcrumb.findTopTalent" },
];

// ─── Feature flags — hide-until-ready ────────────────────────────────
// Day 61 (Sasha 2026-05-04 14:30): LEARN and MEET are kept hidden
// from the SpacesRail until their content is launch-ready. Per
// Sasha's testing of `konst@alum.mit.edu`: the spaces were unlocking
// at zog_complete (alongside ME) per the unlock matrix below, but
// they're not yet content-ready, so showing them empty was worse
// than not showing them at all.
//
// To unhide: flip the corresponding constant to `true`. The unlock
// matrix below AND's the flag into the existing zogComplete check —
// so flipping a flag back to `true` restores the original "unlocks
// after Step 1" behavior (no other code changes needed). Flag off →
// space is always locked → lands in `hiddenSpaces` → disappears
// from the rail entirely.
//
// Same flag pattern as MeGate.tsx's `ME_SPACE_LOCKED` and
// StepCard.tsx's `SHOW_UBB_BRIDGE` — single-constant feature gates,
// no env vars, no admin UI; flip + ship.
//
// Day 119 (Sasha 2026-07-09): LEARN_VISIBLE retired — the "learn" id
// (rail label now GROW) graduated off the flag onto the real T+M+A
// gate below (matches COLLABORATE). MEET stays flag-gated.
const MEET_VISIBLE = false;

interface GameShellV2Props {
    /**
     * Day 87 (Sasha 2026-05-29): now OPTIONAL. When GameShellV2 is used
     * as a React Router *layout route* element (no children passed), it
     * renders `<Outlet/>` for the matched child route instead. This is
     * what lets the shell mount ONCE and persist across navigations —
     * the central fix of the layout-route refactor. Legacy call sites
     * that still pass children (the 5 holdouts) keep working unchanged.
     */
    children?: ReactNode;
    /** Force hide navigation panels (for onboarding flows) */
    hideNavigation?: boolean;
    /** Force show navigation even during onboarding (for tour spotlight) */
    showNavigation?: boolean;
    /**
     * #605 A3 focus mode: no nav, no counters, no logo link. The page itself carries the one
     * quiet way out. (The global chat launcher reads the same flag from lib/focusMode.)
     */
    focusMode?: boolean;
    /** Hide the top-right home/logo tile (for full-bleed pages like /path) */
    hideLogo?: boolean;
    /**
     * Day 82 v4 (Sasha 2026-05-24): enable a toggle button to minimize
     * pane 1 (SpacesRail) — same pattern as the existing pane-2
     * collapse. When minimized, pane 1 collapses to a slim icon-only
     * strip (no labels). Tapping the expand button restores full pane 1.
     *
     * Day 119 (Sasha 2026-07-09): SEMANTIC SHIFT — the toggle strip now
     * renders on ALL desktop shell routes unconditionally; minimization
     * is a platform-wide affordance persisted in localStorage. This prop
     * (renamed enableRailMinimize → defaultRailMinimized) now only means
     * "open minimized on entry, regardless of the stored preference" —
     * used by branded surfaces (/build/karime*) that want the editorial
     * card to own the first impression (the Day 82 call).
     */
    defaultRailMinimized?: boolean;
    /** Open pane 2 collapsed on entry while keeping its restore toggle available. */
    defaultSectionsPanelClosed?: boolean;
    /**
     * Issue #626: the page has no pane-2 rows at all (the /equilibrium clock stage). Pane 2 and its expand
     * strip are never drawn, so no empty dark column can appear, and the rail seam stays as the one chevron
     * that folds and unfolds the menu (it used to vanish the moment the rail unfolded, leaving only the
     * strip that opened the empty pane, which had no control to close it).
     */
    hideSectionsPane?: boolean;
    /** Force a conceptual space for root-level surfaces such as /:username. */
    spaceOverride?: string;
}

/** Day 119 (Sasha 2026-07-09): platform-wide pane-1 minimize preference. */
const RAIL_MINIMIZED_STORAGE_KEY = "fytt-rail-minimized";

/**
 * Day 87 (Sasha 2026-05-29) — Shell-nesting guard for the layout-route
 * refactor.
 *
 * `false` outside any shell; flipped to `true` by the real shell once it
 * mounts. A nested GameShellV2 (e.g., a page that still wraps its own
 * `<GameShellV2>` while a layout route already supplied the shell)
 * reads `true` and renders as a transparent pass-through — no second
 * rail/panes. This is what makes the migration safe to land
 * INCREMENTALLY on the live site: we add the layout routes first (pages
 * keep their internal wrapper, which harmlessly no-ops), then strip the
 * redundant inner wrappers in batches. Every commit renders correctly,
 * never double-wrapped.
 */
const ShellNestingContext = createContext(false);

/**
 * GameShellV2 — dispatcher.
 *
 * - Nested (already inside a shell): transparent pass-through. Renders
 *   `children`, or `<Outlet/>` if used as a layout element.
 * - Top-level: provides the nesting context + renders the real shell
 *   (`GameShellV2Inner`).
 *
 * The single `useContext` call sits before the branch so the Rules of
 * Hooks hold for this component; all the heavy hooks live in
 * `GameShellV2Inner`, which only ever renders at the top level.
 */
export const GameShellV2 = (props: GameShellV2Props) => {
    const alreadyInShell = useContext(ShellNestingContext);
    if (alreadyInShell) {
        return <>{props.children ?? <Outlet />}</>;
    }
    return (
        <ShellNestingContext.Provider value={true}>
            <GameShellV2Inner {...props} />
        </ShellNestingContext.Provider>
    );
};

/**
 * GameShellV2Inner - Three-panel Discord-style navigation
 * Panel 1: SpacesRail (icons)
 * Panel 2: SectionsPanel (sections list)
 * Panel 3: Content area
 */
const GameShellV2Inner = ({ children, hideNavigation: forceHideNavigation, showNavigation: forceShowNavigation, focusMode = false, hideLogo, defaultRailMinimized = false, defaultSectionsPanelClosed = false, hideSectionsPane = false, spaceOverride }: GameShellV2Props) => {
    const { t } = useTranslation();
    const { mark: goldMark, alt: brandAlt } = useTaglineLockups();
    const { toast } = useToast();
    const location = useLocation();
    const isAuthRoute = location.pathname === "/auth" || location.pathname.startsWith("/auth/");
    // Auth and the clock stage have no pane 2: no pane, no expand strip, the rail seam is the one control.
    const hasNoPane = isAuthRoute || hideSectionsPane;
    // Day 82 v4 (Sasha 2026-05-24): pane-1 minimize state. Defaults to
    // ON when the page passes defaultRailMinimized — Karime's pages open
    // with the rail in compact (icon-only) mode so the editorial card
    // has full visual focus on first impression. User can expand by
    // tapping the chevron column between pane 1 and pane 2.
    // Day 119 (Sasha 2026-07-09): minimization is now platform-wide.
    // Init order: page-forced default (branded surfaces, always wins on
    // entry) → stored user preference → false. try/catch guards Safari
    // private mode where localStorage access throws.
    const [railMinimized, setRailMinimized] = useState<boolean>(() => {
        // WP-4: /auth no longer forces a separate compact rail; it shows the same
        // 11 places, at the width the player chose, as every other screen.
        if (defaultRailMinimized) return true;
        try {
            return window.localStorage.getItem(RAIL_MINIMIZED_STORAGE_KEY) === "true";
        } catch {
            return false;
        }
    });
    const toggleRailMinimize = () =>
        setRailMinimized((v) => {
            const next = !v;
            // Persist the preference on every toggle (including on
            // Karime — the default only governs entry, not the session).
            try {
                window.localStorage.setItem(RAIL_MINIMIZED_STORAGE_KEY, String(next));
            } catch {
                // Safari private mode — preference just won't persist.
            }
            return next;
        });
    // V5 debug (Sasha 2026-05-19): mobile-header brand glyph needs to swap
    // to the NS flag under network-school. Previously rendered the FYTT
    // torus regardless of skin — mobile users on /ns saw the rainbow mark
    // instead of the editorial black flag.
    const { skin: __spaceShipSkin } = useSkin();
    const __isNSShell = __spaceShipSkin === "network-school";
    // Day 84 (Sasha 2026-05-25): mobile-header brand glyph also swaps to
    // the LATAM pyramid mark under the `daouniverse` skin. Same V5 lesson
    // as NS: mobile pill is a separate DOM tree from the rail, so the
    // skin-aware swap has to be explicit here too.
    const __isDaoShell = __spaceShipSkin === "daouniverse";
    const __isPlanetirShell = __spaceShipSkin === "planetir";
    // Day 88 (Sasha 2026-05-30): the platform's canonical dark skin
    // (sister to Lapis). Day 91: renamed darktheme → aurum with its
    // graduation to a first-class user-selectable theme. Mobile-pill
    // brand glyph still shows the FYTT torus — no per-community asset
    // swap. The mobile content-scroll bg fix DOES apply (Lapis cream
    // wash → transparent so the body bg's near-black + amber-radial
    // shows through).
    // WP-2: Lunar is a dark noir register too, so it takes the same shell
    // treatment as Aurum (near-black backdrop, transparent mobile scroll wash).
    const __isAurumShell = __spaceShipSkin === "aurum" || __spaceShipSkin === "lunar";
    // Day 91 (Sasha 2026-06-08): techstars white-label demo. Same mobile
    // content-scroll rule (Aurora cream wash → transparent so the Mux
    // photo bg shows through), same full-rail inclusion.
    const __isTechstarsShell = __spaceShipSkin === "techstars";
    // The house brand («YOU be original»): its emblem is the moon medallion (village-as-dashboard step 1).
    const __isYouShell = !__isNSShell && !__isDaoShell && !__isPlanetirShell && !__isTechstarsShell;
    const navigate = useNavigate();

    // User & profile state
    const [user, setUser] = useState<any>(null);
    // Day 79 (Sasha 2026-05-22): tracks whether the initial Supabase
    // auth check has resolved. We can't use `!user` alone to detect
    // a guest because user starts at null pre-fetch — so we'd briefly
    // misclassify authed users as guests during the ~ms-long auth
    // round-trip, hiding most of the rail from them. `authChecked`
    // flips to true once we know the answer either way.
    const [authChecked, setAuthChecked] = useState(false);
    const [profile, setProfile] = useState<{
        first_name: string | null;
        last_name: string | null;
        avatar_url: string | null;
        username?: string | null;
        onboarding_stage?: string | null;
        last_zog_snapshot_id?: string | null;
        zone_of_genius_completed?: boolean | null;
        mission_discovered_at?: string | null;
        resources_mapped_at?: string | null;
        // Day 130 (Sasha 2026-07-20): IDENTITY AS PRESENCE — soul-color
        // avatar ring. Not in the generated Supabase types yet (same gap
        // CharacterHub.tsx works around); selected explicitly below and
        // read back via an `any` cast, matching that existing pattern.
        soul_colors?: string[] | null;
    } | null>(null);
    const [hasGeniusOffer, setHasGeniusOffer] = useState(false);
    // Day 130 (Sasha 2026-07-20): archetype title from the user's latest
    // zog_snapshot — used as the deterministic hash seed for the soul-color
    // ring when no explicit `soul_colors` are set yet.
    const [archetypeTitle, setArchetypeTitle] = useState<string | null>(null);
    const publicProfilePath = profile?.username
        ? `/${profile.username}`
        : location.pathname === "/sasha" || location.pathname === "/aleksandr"
            ? "/sasha"
            : "/game/me/profile";
    // Day 63 → Day 87 — COLLABORATE space gating history:
    //
    // Day 63 (Sasha 2026-05-07 night): gated on localStorage flag
    // `fytt:collaborate-unlocked`, written when user pressed Find
    // Matches on /game/me/assets. Explicit-intent unlock.
    //
    // Day 87 v1 (Sasha 2026-05-29 morning): gate dropped to fix
    // discoverability — but I overcorrected and hard-coded `true`,
    // which showed COLLABORATE to unauthed guests on the public
    // landing too.
    //
    // Day 87 v2 (Sasha 2026-05-29 afternoon, CURRENT): gated on
    // T+M+A completion (`tmaComplete`, derived below). Two conditions
    // must hold to see COLLABORATE in the rail:
    //   (a) Authed user (handled upstream by `isGuest` → `guestHidden`
    //       which already includes "collaborate" in NON_PUBLIC_SPACE_IDS)
    //   (b) Top Talent + Mission + Assets all complete
    // The localStorage key `fytt:collaborate-unlocked` is still WRITTEN
    // by the Find Matches button (kept as a no-op signal for future
    // analytics / cohort tracking) but no longer READ for gating —
    // tmaComplete is the canonical signal. See line ~1031 for the
    // unlockStatus binding; "collaborate" follows the same gating
    // pattern as next-move / learn / meet (all profile-backed).

    // Day 79 (Sasha 2026-05-22): AI OS visibility gate.
    //
    // Sasha's call: new users in onboarding shouldn't see AI OS in the
    // rail (distraction from T+M+A). But returning visitors who already
    // know AI OS should never lose it, and direct URL paste (cold
    // outreach links) must still work. Three rules combine:
    //
    //   1. Authed user with T+M+A completion → chip shown (earned).
    //   2. localStorage flag `fytt:ai-os-visited` set → chip shown
    //      (ever-visited memory; latches once, never un-latches).
    //   3. Otherwise → chip hidden from rail. `/ai-os` URL still works
    //      and the AiOsPage useEffect writes the flag, so the next
    //      navigation lands them in the "shown" branch.
    //
    // Same shape as collaborateUnlocked: synchronous read from
    // localStorage, storage event keeps cross-tab parity.
    const [aiOsEverVisited, setAiOsEverVisited] = useState<boolean>(() => {
        if (typeof window === "undefined") return false;
        try {
            return window.localStorage.getItem("fytt:ai-os-visited") === "true";
        } catch {
            return false;
        }
    });
    // Prevents the SpacesRail lock-flicker: while the profile is still being
    // fetched, `stage` would default to "new" and render ME/LEARN/MEET as
    // locked for a beat — then flip unlocked when the profile arrives. We
    // hold back the unlockStatus map until we know for sure.
    const [profileLoaded, setProfileLoaded] = useState(false);
    const { result: linkedQuizResult } = useLinkedQuizResult();
    const [localQuizResult, setLocalQuizResult] = useState<LocalQuizResult | null>(() =>
        readLocalQuizResult(),
    );

    useEffect(() => {
        const syncLocalQuizResult = () => setLocalQuizResult(readLocalQuizResult());
        window.addEventListener(QUIZ_RESULT_EVENT, syncLocalQuizResult);
        window.addEventListener("storage", syncLocalQuizResult);
        return () => {
            window.removeEventListener(QUIZ_RESULT_EVENT, syncLocalQuizResult);
            window.removeEventListener("storage", syncLocalQuizResult);
        };
    }, []);

    // Navigation state
    const [activeSpaceId, setActiveSpaceId] = useState<string>("next-move");
    const [sectionsPanelOpen, setSectionsPanelOpen] = useState(() => {
        if (defaultSectionsPanelClosed || hasNoPane) return false;
        // Day 48 (Sasha): Pane 2 is CLOSED only on the very first page
        // (landing) so the primary "Find your top talent" CTA gets full
        // attention. On every other funnel surface — /playbook, /path,
        // /zone-of-genius, /game/settings, /my-artifacts — Pane 2 is
        // OPEN by default so the user sees the onboarding step list
        // (Start Here · The Playbook · The Path) at a glance. Toggle
        // stays available inside each page; we stopped persisting the
        // toggle to localStorage so a "closed" state on landing doesn't
        // bleed into the next page.
        // Day 55 (Sasha 2026-04-29): /ignite added to the closed-by-
        // default list. The page is a single decision surface (book
        // the session) — pane 2 with the journey step list reads as
        // navigation noise alongside the booking content. The user
        // arriving at /ignite has already chosen the next step; let
        // the page lead.
        // Day 75 (Sasha 2026-05-19): /build/equilibrium added — the
        // Biologic Watch is its own world (ATTUNE ↔ ACT toggle, cycle
        // bars, identity sections), and pane 2 with the BUILD section
        // list compresses the watch's reading width on desktop. Same
        // shape as /ignite: pane 2 closes by default; user can still
        // toggle it open if they want quick navigation. Also covers
        // /equilibrium (the iPad clock stage, issue #575) and /preview/equilibrium-v2.
        if (typeof window === 'undefined') return true;
        const p = window.location.pathname;
        // Issue #443 wave 3 (item 2): /game/journey is the Quest Board now, a place like the others, and
        // opens pane 2 by default. Only the title door («/») starts with it closed.
        const isLandingPage = p === '/';
        const isIgnitePage = p === '/ignite' || isProductLandingRoute(p);
        // Issue #443 (A4): Equilibrium no longer starts with pane 2 closed. It is a Home
        // route now (railPlaces `isHomePath`), and a closed pane 2 drew the rail's collapse
        // chevron and pane 2's expand chevron side by side. The player can still close it.
        // Day 82 v5 (Sasha 2026-05-24): Karime's offering surfaces
        // default to fully-collapsed nav (pane 2 closed AND pane 1 in
        // compact mode) so the visitor lands on the editorial card with
        // no nav distraction. Toggles remain available.
        const isKarimePage =
            p === '/build/karime' || p === '/build/karime/intake';
        // Day 88 (Sasha 2026-05-30): /admin is its own focused operator
        // workspace (Recent founders + filter chips + KPIs + audit log +
        // CRM overlay). The admin route doesn't map to any known SPACES
        // entry, so activeSpaceId falls back to the default "next-move"
        // which has no SPACE_SECTIONS — pane 2 used to render empty. Same
        // shape as Ignite/Equilibrium/Karime: close pane 2 by default,
        // user can still toggle it open. Covers all /admin/* sub-pages
        // (content, genius-offers, mission-participants, mission-sync).
        const isAdminPage = p === '/admin' || p.startsWith('/admin/');
        // Issue #443 (A9): /holomap sits in the shell but has no pane-2 sections; start closed.
        const isHolomapPage = p === '/holomap';
        return !isLandingPage && !isIgnitePage && !isKarimePage && !isAdminPage && !isHolomapPage;
    });

    // Auth is a focused account surface inside the persistent shell: pane 2 has no
    // sections for it, so it stays closed. The rail is the one shared rail (WP-4);
    // it is no longer forced compact here.
    useEffect(() => {
        if (!hasNoPane) return;
        setSectionsPanelOpen(false);
    }, [hasNoPane]);
    // Issue #443 wave 3 (item 6): a place whose pane has no rows for this player starts with pane 2
    // closed (one expand control), and opens again when the player walks to a place that has rows.
    // Only the pane's own auto-close is undone; a pane the player closed stays closed.
    const paneAutoClosedRef = useRef(false);
    const handlePaneEmptyChange = useCallback((empty: boolean) => {
        if (empty) {
            paneAutoClosedRef.current = true;
            setSectionsPanelOpen(false);
        } else if (paneAutoClosedRef.current) {
            paneAutoClosedRef.current = false;
            setSectionsPanelOpen(true);
        }
    }, []);
    const [mobileView, setMobileView] = useState<"navigation" | "content">(() => {
        // Day 53 (Sasha 2026-04-27): mobile landing now defaults to CONTENT
        // (the hero), not navigation. Hiding the hero behind a nav list
        // on the entry page defeats the landing's job — new visitors need
        // to feel the offer first. The platform map can be discovered via
        // the menu toggle once they're hooked. All non-landing routes still
        // default to content (the page they just navigated to).
        if (typeof window === "undefined") return "content";
        return "content";
    });
    const [shortcutsOpen, setShortcutsOpen] = useState(false);
    // Issue #270: below `md` the phone drawer opens on the rail alone (it is 176px of rail plus
    // a sub-panel squeezed into what is left). A visible "Sections" toggle opens the sub-panel;
    // ⌘B is not the only way. From `md` up both panes show, as before.
    // Issue #443 wave 3 (item 9): the shell draws the desktop layout (`hidden lg:flex`) and the phone
    // layout (`lg:hidden`) side by side and hid one with CSS, so the page was mounted TWICE: two h1s,
    // two copies of every region, every effect and fetch run twice. The page now mounts in the layout
    // that is showing. `lg` = 1024px, the same breakpoint the two wrappers use. No matchMedia (a test
    // renderer) reads as desktop.
    const [isDesktopLayout, setIsDesktopLayout] = useState<boolean>(() =>
        typeof window === "undefined" || typeof window.matchMedia !== "function"
            ? true
            : window.matchMedia("(min-width: 1024px)").matches,
    );
    useEffect(() => {
        if (typeof window.matchMedia !== "function") return;
        const mql = window.matchMedia("(min-width: 1024px)");
        const onChange = () => setIsDesktopLayout(mql.matches);
        onChange();
        mql.addEventListener("change", onChange);
        return () => mql.removeEventListener("change", onChange);
    }, []);
    const isNarrow = useIsMobile();
    const [drawerSectionsOpen, setDrawerSectionsOpen] = useState(
        () => typeof window === "undefined" || window.innerWidth >= 768,
    );
    useEffect(() => {
        setDrawerSectionsOpen(!isNarrow);
    }, [isNarrow]);

    // Journey progress is shared with SectionsPanel as the lenient
    // completion signal. Pointer columns
    // (mission_discovered_at, resources_mapped_at) on game_profiles are
    // NOT reliably set by every save flow (Day 65 wave 5 finding —
    // see useJourneyProgress for the full list of probes). Wave 2.20's
    // BUILD gate used the strict pointer-only signal, so users who had
    // genuinely completed T+M+A — and saw their JOURNEY items struck
    // through in the lenient pane — still hit a locked BUILD chip.
    // Reading the same hook here re-uses the probe fallbacks and lets
    // the BUILD chip + the JOURNEY strikethrough light up in lockstep.
    const { progress: journeyProgress } = useJourneyProgress();

    // WP-4: the state of each village place, the rail's only source (same as /village).
    const { states: placeStates, ready: placesReady } = usePlaceStates();
    // The instrument's glyph and arc show the quarters the player has lit (same source as the quarter signs).
    const instrumentLit = useMemo(() => litQuarters(VILLAGE_PLACES, placesReady ? placeStates : []), [placeStates, placesReady]);

    const getSpaceFromPath = (pathname: string): string | undefined => {
        // Day 52 (Sasha 2026-04-26): /ubb (Unique Business Builder)
        // belongs to the BUILD space. When the user clicks "Build a
        // business off your top talent" from JOURNEY pane 2 and lands
        // on /ubb, the BUILD chip in pane 1 lights up and pane 2
        // re-resolves to BUILD's section list. The UBB nav itself
        // becoming pane 2 (deeper integration) is a separate refactor.
        if (pathname === "/ubb" || pathname.startsWith("/ubb/")) return "build";
        if (pathname === "/built-by-you" || pathname.startsWith("/built-by-you/")) return "build";
        // Day 65 (Sasha 2026-05-15): /build/equilibrium added — Equilibrium
        // v2 ("Biologic Watch") is a sibling entry in BUILD-space pane 2
        // alongside Automated Venture Builder. Without this mapping pane 2
        // collapsed on /build/equilibrium because the path didn't resolve
        // to any known space.
        if (pathname === "/build" || pathname.startsWith("/build/")) return "build";
        // Day 111 (Sasha 2026-07-01): Founder Cockpit is the public
        // front-door for Founder Life's Work Navigation, but it belongs
        // conceptually inside BUILD. Keep the BUILD rail/pane active
        // while rendering the shareable /build/cockpit route and its dashboard.
        if (pathname === "/build/cockpit" || pathname.startsWith("/build/cockpit/")) return "build";
        // Day 56 (Sasha 2026-04-28): /library is the public face of LEARN.
        // Mapping it here lights up the LEARN chip in pane 1 and renders
        // LEARN's section list (the 6 Growth Sequence steps) in pane 2 —
        // so a public visitor sees the same pane 2 navigation as an authed
        // user inside /game/learn/library.
        if (pathname === "/library" || pathname.startsWith("/library/")) return "learn";
        // /grow/* are public GROW-space pages (e.g. the free
        // Activate Your Dormant Potential course). Distinct from /game/grow,
        // which is the legacy alias for the ME space.
        if (pathname === "/grow" || pathname.startsWith("/grow/")) return "learn";
        // /academy/<slug> are the public course sales pages (Sasha 2026-10-30).
        if (pathname.startsWith("/academy/")) return "learn";
        // Day 63 (Sasha 2026-05-07 night): /asset-mapping belongs to JOURNEY
        // (it's step #7 in the journey sequence per SectionsPanel's
        // buildJourneySections). Mapping it here in addition to the
        // journeyPaths check below — so even if reconciliation order
        // changes, the space resolves correctly. Without this, /asset-mapping
        // could fall through to the default "next-move" space which has
        // no pane-2 sections — pane 2 collapses and Sasha sees pane 1 + 3 only.
        if (pathname === "/asset-mapping" || pathname.startsWith("/asset-mapping/")) return "journey";
        // Day 65 wave 8 (Sasha 2026-05-15): Mission Discovery lives in ME
        // space. The module itself (landing + wizard + commit ceremony)
        // is a deeper personal-development surface — alongside Top Talent,
        // Quality of Life, and Assets. JOURNEY pane item #8 links here as
        // an entry point, but the active SPACE while inside the module
        // is ME ("grow"), so pane 2 shows the ME sections.
        if (pathname === "/mission-discovery" || pathname.startsWith("/mission-discovery/")) return "grow";
        const match = pathname.match(/^\/game\/([^/]+)/);
        if (!match) return undefined;
        const space = match[1];
        // Map URL path segments to space IDs
        // New naming: grow, learn, meet, collaborate, build, marketplace (offer)
        const spaceMap: Record<string, string> = {
            "next-move": "next-move",
            journey: "journey",
            // New space names
            grow: "grow",
            learn: "learn",
            meet: "meet",
            collaborate: "collaborate",
            build: "build",
            marketplace: "buysell",
            "your-ai": "journey",
            // Legacy redirects (for backwards compatibility)
            me: "grow",
            profile: "grow",
            transformation: "learn",
            teams: "collaborate",
            events: "meet",
            coop: "build",
        };
        return spaceMap[space] || space;
    };

    // Determine active space from URL
    useEffect(() => {
        if (spaceOverride) {
            setActiveSpaceId(spaceOverride);
            return;
        }
        // Root path `/` + the Journey-family URLs all belong to JOURNEY.
        // This ensures the sections pane renders (and is closable) on
        // /playbook, /path, /my-artifacts, /zone-of-genius — Sasha, 2026-04-21.
        // Day 48 (Sasha): /game/settings joins the family so Pane 2 stays
        // visible on Settings with the same Journey section list.
        // Day 51 night (Sasha 2026-04-25): /ignite added to the journey
        // family. /ignite is part of the funnel arc (the booking/payment
        // surface for Steps 2+3) — keeping pane 2 visible there with the
        // journey items so the user never loses spatial orientation in
        // the 7-step methodology.
        // Day 54 (Sasha 2026-04-28): "/ai-os" removed from this list —
        // AI OS is now its own Space (see SPACES array in SpacesRail.tsx
        // and SPACE_SECTIONS["ai-os"] in SectionsPanel.tsx). The fallback
        // at the bottom of this effect resolves /ai-os and all sub-routes
        // to the "ai-os" space via SPACES.find startsWith match.
        // Day 64 (Sasha 2026-05-07): /quality-of-life-map added to journeyPaths
        // so SectionsPanel pane 2 renders the Journey items when on QoL routes.
        // Without this, activeSpaceId stays null on /quality-of-life-map/*,
        // pane 2 is empty, user sees only the SpacesRail (pane 1) + content
        // (pane 3) — they lose the contextual navigation.
        // Day 63 (Sasha 2026-05-07 evening): /asset-mapping added so pane 2
        // renders the JOURNEY items (with the now-unlocked "7. Map your
        // assets" row highlighted as the active section). Without this,
        // activeSpaceId stayed on the default "next-move" space — which
        // has no pane-2 content — and Sasha got pane 1 + pane 3 only,
        // no contextual nav. Same shape of fix as the Day 64 QoL entry.
        // Issue #443 A3: Equilibrium, saved artifacts and Settings are Home (the place the rail
        // lights and pane 2 names), so pane 2 lists Home's rows, not the Forge's or the Journey's.
        if (isHomePath(location.pathname)) {
            setActiveSpaceId("grow");
            return;
        }

        const buildSharedPaths = ["/playbook", "/path", "/dashboard", "/ignite"];
        const isBuildSharedPath = isProductLandingRoute(location.pathname) || buildSharedPaths.some(
            (p) => location.pathname === p || location.pathname.startsWith(p + "/"),
        );
        if (activeSpaceId === "build" && isBuildSharedPath) {
            return;
        }

        if (location.pathname === "/sasha" || location.pathname === "/aleksandr") {
            setActiveSpaceId("grow");
            return;
        }

        const journeyPaths = ["/", "/playbook", "/path", "/my-artifacts", "/zone-of-genius", "/game/settings", "/dashboard", "/ignite", "/quality-of-life-map", "/asset-mapping", "/activate-top-talent"];
        const isJourneyFamily = isProductLandingRoute(location.pathname) || journeyPaths.some(
            (p) => location.pathname === p || location.pathname.startsWith(p + "/"),
        );
        if (isJourneyFamily || location.pathname.startsWith("/game/journey")) {
            setActiveSpaceId("journey");
            return;
        }

        const currentSpace = getSpaceFromPath(location.pathname);
        if (currentSpace) {
            setActiveSpaceId(currentSpace);
            return;
        }

        // Last resort: the pane of the place whose module owns this path.
        const fallback = RAIL_PLACES.find((p) => location.pathname.startsWith(p.to) || location.pathname === p.to);
        if (fallback) {
            setActiveSpaceId(PANE_BY_PLACE[fallback.key]);
        }
    }, [location.pathname, activeSpaceId, spaceOverride]);

    // The place the player stands in: the path decides first, the pane second.
    const activePlace = activePlaceKey(location.pathname, activeSpaceId);
    // GoBY §25.3: pane 2 opens when the player ENTERS a place, from another place. A first load keeps
    // the route's own default (closed on the title door, /ignite, Karime, admin, /holomap), and a pane
    // the player closed stays closed while they move inside one place. Derived during render so the
    // pane's own «no rows for this player» close (SectionsPanel `onEmptyChange`, an effect) still wins.
    const [stoodInPlace, setStoodInPlace] = useState(activePlace);
    if (activePlace && activePlace !== stoodInPlace) {
        setStoodInPlace(activePlace);
        if (stoodInPlace && !hasNoPane) setSectionsPanelOpen(true);
    }
    const activePlaceData = RAIL_PLACES.find((p) => p.key === activePlace);
    // §25.14: the sign in pane 2's header is lit with the rest of its quarter (nothing lit until the save loads).
    const activeQuarterLit = activePlaceData
        ? litQuarters(VILLAGE_PLACES, placesReady ? placeStates : [])[activePlaceData.element]
        : false;
    // W2: the one player name for the rail and the place line; null for a guest.
    // Issue #419: until the game_profiles row exists, the name given at signup (auth metadata) stands in.
    const playerName = displayName({
        signedIn: !!user,
        firstName: profile?.first_name,
        givenName: user?.user_metadata?.first_name,
    });
    // A signed-in player is never «guest», and a guest never reads a name (Reception has a returning line).
    const activePlaceLine = activePlaceData ? placeTagline(activePlaceData, t, !!user, playerName) : undefined;

    // Load profile
    const loadProfile = async (userId: string, healed = false) => {
        try {
            const { data, error } = await supabase
                .from("game_profiles")
                .select("first_name, last_name, avatar_url, username, onboarding_stage, last_zog_snapshot_id, zone_of_genius_completed, mission_discovered_at, resources_mapped_at")
                .eq("user_id", userId)
                .maybeSingle();
            // Day 148 (Sasha 2026-08-07): older accounts reported stuck at
            // step 1 with a partial menu. Supabase does NOT throw on a query
            // error (RLS / missing column) — it returns { data: null, error }.
            // This read previously ignored `error`, so a failed read silently
            // produced profile=null → every space locked. Surface it.
            if (error) {
                console.warn("[GameShellV2] game_profiles read error (menu will lock):", error.message, error);
            }

            // Day 148 v7 (Sasha 2026-08-24): NO self-heal. The console trace
            // proved the self-heal (getOrCreateGameProfileId -> getSession/
            // getUser on every null read) drove a token-refresh STORM into
            // Supabase's 429 rate limit, at which point supabase-js removed the
            // session and logged the user out. Just read the row; a transient
            // null is reloaded by the next auth event.
            //
            // Issue #420 (2026-11-24): the one exception is a read that
            // SUCCEEDED and found no row — a fresh sign-up that has not yet
            // hit a profile-creating path. Create it once (guarded: in-flight
            // dedupe, once per user, failure cooldown — see
            // ensureGameProfileForSignedInUser) and re-read. Never on error.
            if (!data && !error && !healed) {
                const ensuredId = await ensureGameProfileForSignedInUser(userId);
                if (ensuredId) {
                    return loadProfile(userId, true);
                }
            }
            const row = data;
            setProfile(row || null);

            // Check if user has Excalibur (genius offer) in zog_snapshots
            if (row?.last_zog_snapshot_id) {
                const { data: snapshotData } = await supabase
                    .from("zog_snapshots")
                    .select("excalibur_data, archetype_title")
                    .eq("id", row.last_zog_snapshot_id)
                    .maybeSingle();
                setHasGeniusOffer(!!snapshotData?.excalibur_data);
                setArchetypeTitle(snapshotData?.archetype_title || null);
            } else {
                setHasGeniusOffer(false);
                setArchetypeTitle(null);
            }

        } catch (error) {
            console.error("Failed to load profile:", error);
            setProfile(null);
            setHasGeniusOffer(false);
        } finally {
            setProfileLoaded(true);
        }
    };

    const loadProfileById = async (profileId: string) => {
        try {
            const { data } = await supabase
                .from("game_profiles")
                .select("first_name, last_name, avatar_url, username, onboarding_stage, last_zog_snapshot_id, zone_of_genius_completed, mission_discovered_at, resources_mapped_at")
                .eq("id", profileId)
                .maybeSingle();
            setProfile(data || null);

            // Check if user has Excalibur in zog_snapshots
            if (data?.last_zog_snapshot_id) {
                const { data: snapshotData } = await supabase
                    .from("zog_snapshots")
                    .select("excalibur_data, archetype_title")
                    .eq("id", data.last_zog_snapshot_id)
                    .maybeSingle();
                setHasGeniusOffer(!!snapshotData?.excalibur_data);
                setArchetypeTitle(snapshotData?.archetype_title || null);
            } else {
                setHasGeniusOffer(false);
                setArchetypeTitle(null);
            }

        } catch (error) {
            console.error("Failed to load profile by ID:", error);
            setProfile(null);
            setHasGeniusOffer(false);
        } finally {
            setProfileLoaded(true);
        }
    };

    useEffect(() => {
        // Day 148 (Sasha 2026-08-07): use getSession(), NOT getUser(), for the
        // initial auth check. getUser() is a NETWORK call that validates the
        // token server-side; on a slow/flaky connection or a token-refresh
        // race it returns { user: null } for a genuinely signed-in user. That
        // flipped the shell to guest mode — menu collapsed to JOURNEY/ME, the
        // profile pane showed "guest mode", journey progress vanished, and the
        // else-branch below loaded/created an empty GUEST profile (so the PDF
        // export came out empty). getSession() reads the stored session
        // locally and instantly, and transparently refreshes an expired token
        // — the same reliable object onAuthStateChange already uses just below.
        const runInitialAuthCheck = async () => {
            let user = null as import("@supabase/supabase-js").User | null;
            try {
                const { data } = await supabase.auth.getSession();
                user = data.session?.user ?? null;
            } catch (err) {
                console.warn("[GameShellV2] getSession failed on initial auth check", err);
            }
            setUser(user);
            setAuthChecked(true);
            if (user) {
                loadProfile(user.id);
            } else {
                try {
                    const profileId = await getOrCreateGameProfileId();
                    await loadProfileById(profileId);
                } catch {
                    setProfile(null);
                }
            }
        };
        runInitialAuthCheck();

        // Day 148 v2 (Sasha 2026-08-07): a null session on an auth EVENT is not
        // trusted on its own. onAuthStateChange emits transient null events
        // (token refresh in flight, INITIAL_SESSION before restore, a getUser
        // elsewhere racing a refresh). This listener used to flip straight to
        // guest on that bare null — which collapsed the rail to JOURNEY + ME
        // (see guestHidden below), showed the "guest mode" stub in Settings,
        // and, worst of all, called getOrCreateGameProfileId() and then
        // loadProfileById(), REPLACING the signed-in user's real profile in
        // state with an empty device/guest profile — the empty PDF export and
        // the vanishing journey progress.
        //
        // Confirmed against production data: Sasha's game_profiles row is
        // correctly linked and fully populated (onboarding_stage zog_complete,
        // all three pointer columns set), so the data layer was never the
        // problem — this listener was discarding it. Now a null event is
        // re-verified against getSession() (storage-backed, refreshes an
        // expired token) before the shell concludes "guest".
        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            if (session?.user) {
                setUser(session.user);
                setAuthChecked(true);
                loadProfile(session.user.id);
                return;
            }

            void (async () => {
                // No session on THIS event. Re-verify once via getSession(),
                // which reads storage under supabase-js's own lock. Never call
                // refreshSession() ourselves and never call signOut() here.
                //
                // Day 148 v6 (Sasha 2026-08-24) — THE auto-logout fix. The
                // browser diagnostic showed the auth token was being DELETED
                // from storage a few seconds after a correct signed-in load
                // ("I saw myself logged in, then it logged me out by itself").
                // Cause: the shell mounts 3-4x per load, so several manual
                // refreshSession() calls fired at once; the first rotated the
                // refresh token and the rest got `refresh_token_already_used`,
                // which the v5 code classified as "definitively dead" and
                // answered with signOut() — deleting a perfectly live session.
                // That error is a ROTATION RACE, not a dead session. The fix is
                // to stop competing with supabase-js's internal auto-refresh
                // entirely: trust getSession(), and let supabase-js own the
                // token lifecycle. If the session is genuinely dead it emits
                // SIGNED_OUT and clears storage itself; if this is a transient
                // event, the token is preserved and the next SIGNED_IN /
                // TOKEN_REFRESHED event recovers.
                let verified = null as import("@supabase/supabase-js").User | null;
                try {
                    const { data } = await supabase.auth.getSession();
                    verified = data.session?.user ?? null;
                } catch (err) {
                    console.warn("[GameShellV2] getSession re-verify failed", err);
                }

                if (verified) {
                    setUser(verified);
                    setAuthChecked(true);
                    loadProfile(verified.id);
                    return;
                }

                setAuthChecked(true);

                // A token still present but this event carried no session = a
                // transient blip (mid-refresh, another tab). Keep whatever is
                // loaded and wait for the next auth event. Do NOT sign out, do
                // NOT mint a guest profile — that is what stranded the user.
                let hasStoredToken = false;
                try {
                    hasStoredToken = !!window.localStorage.getItem("evolver-auth-token");
                } catch { /* private mode */ }
                if (hasStoredToken) {
                    console.warn("[GameShellV2] no session on event but token present — treating as transient, keeping state", { event });
                    return;
                }

                // Genuinely no token → real guest.
                setUser(null);
                getOrCreateGameProfileId()
                    .then((profileId) => loadProfileById(profileId))
                    .catch(() => setProfile(null));
            })();
        });

        return () => subscription.unsubscribe();
    }, []);

    // Day 66 wave M (Sasha 2026-05-16): listen for module-level
    // requests to open pane 2 and/or switch active space. Used by
    // Mission Discovery on save-success to surface the JOURNEY rail
    // (with item #8 freshly struck through) without forcing a route
    // change. Window-event mechanism keeps the contract decoupled —
    // any future module can dispatch these without prop drilling.
    useEffect(() => {
        const onOpenPanel = () => setSectionsPanelOpen(true);
        const onClosePanel = () => setSectionsPanelOpen(false);
        const onSetSpace = (evt: Event) => {
            const detail = (evt as CustomEvent).detail as { spaceId?: string } | undefined;
            if (detail?.spaceId) setActiveSpaceId(detail.spaceId);
        };
        window.addEventListener("fytt:open-sections-panel", onOpenPanel);
        // Day 80 (Sasha 2026-05-23): added close-panel event so pages
        // can request Pane 2 collapsed on mount. /game/collaborate/matches
        // dispatches this — the COLLABORATE sub-nav (Find Collaborators /
        // Connections / People Directory / Mission Groups) wasn't adding
        // signal on the matches page itself.
        window.addEventListener("fytt:close-sections-panel", onClosePanel);
        window.addEventListener("fytt:set-active-space", onSetSpace);
        return () => {
            window.removeEventListener("fytt:open-sections-panel", onOpenPanel);
            window.removeEventListener("fytt:close-sections-panel", onClosePanel);
            window.removeEventListener("fytt:set-active-space", onSetSpace);
        };
    }, []);

    // Onboarding redirect — send incomplete users to /start
    // EXCEPT on /game/journey/* (public front door + ZoG flow) or
    // /game/settings (Day 48 Sasha: Settings is a public utility page;
    // guests should be able to toggle the skin without hitting /start
    // which is auth-gated and kicks them to /auth).
    useEffect(() => {
        if (!profile?.onboarding_stage) return;
        const needsOnboarding = ["new", "zog_started"].includes(profile.onboarding_stage);
        const publicShellPaths =
            location.pathname === "/" ||
            location.pathname.startsWith("/game/journey") ||
            location.pathname.startsWith("/game/me") ||
            location.pathname === "/game/coop" || // Town Hall shows its closed state, never a redirect (WP-12)
            location.pathname === "/game/settings";
        if (needsOnboarding && location.pathname.startsWith("/game") && !publicShellPaths) {
            navigate("/start");
        }
    }, [profile?.onboarding_stage, location.pathname, navigate]);

    // Day 48 (Sasha): localStorage persistence for sectionsPanelOpen
    // retired. Each page's default state is now computed from the
    // pathname on mount (closed on landing, open everywhere else); a
    // stale "closed" from a previous session no longer bleeds across
    // routes. User's in-page toggle still works — it just resets to
    // the per-page default on the next navigation.

    // Day 63 night (Sasha 2026-05-07): listen for COLLABORATE unlock
    // event so the rail updates the moment the user presses Find
    // Matches in another tab, without needing to refresh. Works across
    // tabs of the same browser via `storage` event; same-tab writes
    // need a manual `dispatchEvent` since `storage` only fires
    // cross-tab — see ProfileAssetsSection's button handler.
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            // Day 87 (Sasha 2026-05-29): COLLABORATE listener removed —
            // gate dropped, the rail chip is always visible, so cross-
            // tab sync is no longer needed for this key. The Find
            // Matches button on /game/me/assets still writes the
            // localStorage key for analytics / future cohort use, but
            // the rail doesn't read it anymore.
            if (e.key === "fytt:ai-os-visited") {
                setAiOsEverVisited(e.newValue === "true");
            }
        };
        const onAiOsVisited = () => {
            setAiOsEverVisited(
                typeof window !== "undefined" &&
                    window.localStorage.getItem("fytt:ai-os-visited") === "true",
            );
        };
        window.addEventListener("storage", onStorage);
        window.addEventListener("fytt:ai-os-visited", onAiOsVisited);
        return () => {
            window.removeEventListener("storage", onStorage);
            window.removeEventListener("fytt:ai-os-visited", onAiOsVisited);
        };
    }, []);

    // Keyboard shortcut: Cmd/Ctrl + B to toggle sections panel
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
                e.preventDefault();
                setSectionsPanelOpen(prev => !prev);
                return;
            }
            if (e.key === "?") {
                const target = e.target as HTMLElement | null;
                const isEditable = target?.matches("input, textarea, [contenteditable='true']");
                if (isEditable) return;
                e.preventDefault();
                setShortcutsOpen(true);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Show sidebar by default, hide only during early onboarding or when explicitly requested
    // Early onboarding stages: "new", "zog_started" - user hasn't completed basic setup
    const earlyOnboardingStages = ["new", "zog_started"];
    // Day 52 (Sasha 2026-04-26): public marketing surfaces (/, /ai-os,
    // /playbook, /path) must ALWAYS show the navigation panes regardless
    // of onboarding stage. The stage-gate was intended to keep half-
    // onboarded users focused on the assessment funnel — but it was
    // accidentally hiding the rail on /ai-os too, which is its own free
    // top-level destination. On mobile this produced the "AI OS rendered
    // without 1/2 panes" report from Sasha.
    // Day 54 (Sasha 2026-04-28): AI OS elevated from JOURNEY step #4 to
    // its own Space — the public-surface rule still applies to the whole
    // /ai-os tree (Install / Clarity / Iteration / Vibe Code / Design /
    // Benchmark / Pricing), all reachable via the startsWith match below.
    // forceHideNavigation (set explicitly by assessment Step1-4 pages)
    // still wins — those pages truly need full focus. forceShowNavigation
    // (the tour spotlight) keeps overriding everything.
    //
    // Day 53 evening (Sasha 2026-04-27): /dashboard added to the public
    // surface list. The Venture Growth Dashboard is itself a public
    // marketing artifact ("Built in the open. Paid in the open. Open-
    // source methodology.") — visitors landing there should see the
    // navigation rail, not a shell-less full-bleed page. Same mobile-
    // visibility bug Sasha reported for /ai-os was hitting /dashboard.
    const isPublicSurface =
        location.pathname === "/" ||
        location.pathname.startsWith("/ai-os") ||
        location.pathname === "/codex" ||
        location.pathname.startsWith("/playbook") ||
        location.pathname === "/path" ||
        location.pathname === "/dashboard";
    const earlyOnboardingHide =
        !!profile?.onboarding_stage &&
        earlyOnboardingStages.includes(profile.onboarding_stage) &&
        !isPublicSurface;
    const hideNavigation =
        !forceShowNavigation && (forceHideNavigation || focusMode || earlyOnboardingHide);

    if (hideNavigation) {
        // Day 52 (Sasha): even in the no-nav path, AI OS pages own a dark
        // canvas. Swap the cream/white wrapper for the same deep navy used
        // by the main path. Without this, /ai-os/benchmark on a profile
        // still in early onboarding bleached the entire dark page design.
        const navlessPath = location.pathname;
        // Day 54 (Sasha 2026-04-28): widened to a single startsWith on
        // /ai-os so the new suite sub-routes (clarity / iteration /
        // vibe-code / design) all inherit the same dark canvas in the
        // navless early-onboarding render path.
        const navlessPageOwnsBackground =
            navlessPath === "/codex" ||
            navlessPath === "/ai-os" ||
            navlessPath.startsWith("/ai-os/");
        return (
            <div
                className={
                    navlessPageOwnsBackground
                        ? "min-h-dvh bg-[#0a0a1a]"
                        : "game-shell-navless min-h-dvh bg-gradient-to-br from-white via-[#f0f8ff] to-[#f5f5ff]"
                }
            >
                {/* Wabi-sabi Bokeh Overlay — only on the cream variant */}
                {!navlessPageOwnsBackground && (
                    <div className="game-shell-navless__bokeh fixed inset-0 pointer-events-none z-0">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(132,96,234,0.06)_0%,transparent_50%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(164,163,208,0.08)_0%,transparent_50%)]" />
                    </div>
                )}
                {!focusMode && <SiteLogo />}
                <div className="relative z-10">
                    {children ?? <Outlet />}
                </div>
            </div>
        );
    }

    // Unlock status - progressive feature reveal
    // Progressive unlock based on onboarding stage
    // Progression: new → zog_started → zog_complete → qol_started → qol_complete → offer_complete → unlocked
    const stage = profile?.onboarding_stage || "new";

    // For zog_complete: only Profile unlocked (user just signed up, needs to see ZoG + Reveal Business)
    const isZogCompleteStage = stage === "zog_complete";

    // Define what unlocks at each stage
    const qolComplete = ["qol_complete", "offer_complete", "recipe_complete", "unlocked"].includes(stage);
    const offerComplete = ["offer_complete", "recipe_complete", "unlocked"].includes(stage) || hasGeniusOffer;
    const fullUnlock = ["qol_complete", "offer_complete", "recipe_complete", "unlocked"].includes(stage);

    // ═══ PROGRESSIVE UNLOCK — Fog of War ═══
    // Journey is always open. Other spaces unlock as the user advances through methodology steps.
    // Quiz completion                  → ME begins (local first, claimed cross-device)
    // Step 2 complete (Ignition done)  → BUILD unlocks
    // Step 3+ (advancing)              → LEARN, MEET, COLLABORATE, OFFER unlock progressively
    const zogComplete = ["zog_complete", "qol_started", "qol_complete", "offer_complete", "recipe_complete", "unlocked"].includes(stage);
    const ignitionComplete = ["offer_complete", "recipe_complete", "unlocked"].includes(stage) || hasGeniusOffer;

    // Until the profile and journey probes resolve, gated spaces remain
    // hidden. This avoids showing a space briefly and then taking it away.
    // Day 79 (Sasha 2026-05-22): T+M+A gate for AI OS visibility.
    // Top Talent = zogComplete (already derived above from onboarding_stage).
    // Mission = mission_discovered_at column written by Mission Discovery save.
    // Assets = resources_mapped_at column written by Asset Mapping save.
    // All three must be non-null for the chip to surface on its own; the
    // ever-visited flag bypasses the gate for returning visitors.
    const missionCompleteStrict = !!(profile as { mission_discovered_at?: string | null } | null)?.mission_discovered_at;
    const assetsCompleteStrict = !!(profile as { resources_mapped_at?: string | null } | null)?.resources_mapped_at;
    // Day 80 Wave 2.21 (Sasha 2026-05-23): lenient OR. The pointer
    // columns are the fast path; the journeyProgress flags are the
    // probe-fallback (zog_snapshots, user_assets, qol_snapshots rows
    // checked directly when the pointer is null). Either source counts
    // for completion — matches SectionsPanel's strikethrough exactly.
    const topTalentComplete =
        zogComplete ||
        !!profile?.last_zog_snapshot_id ||
        !!profile?.zone_of_genius_completed ||
        !!journeyProgress["journey-start-here"];
    const missionComplete = missionCompleteStrict || !!journeyProgress["journey-mission-discovery"];
    const assetsComplete = assetsCompleteStrict || !!journeyProgress["journey-asset-mapper"];
    const tmaComplete = topTalentComplete && missionComplete && assetsComplete;
    // Day 135 (Sasha): legacy ME unlock toast — fires ONCE when T+M+A
    // completes (this flag persists forever so a refresh, re-login, or later
    // re-completion never re-fires it). localStorage over a profile column per
    // the founder directive (no migration).
    useEffect(() => {
        if (!profileLoaded || !tmaComplete || !user?.id) return;
        if (typeof window === "undefined") return;
        const key = `fytt:me-unlock-toast-shown:${user.id}`;
        if (window.localStorage.getItem(key) === "true") return;
        window.localStorage.setItem(key, "true");
        toast({
            title: t("shell.meUnlockToast.title"),
            description: t("shell.meUnlockToast.body"),
        });
    }, [profileLoaded, tmaComplete, user?.id, toast, t]);

    // WP-4: no gating of the rail lives here any more. The rail is the 11 places of the
    // village map, every one of them always on it; what a place is (closed, open, next,
    // done, live) comes from placeState() through usePlaceStates(), the same source as
    // /village. The old hide-don't-lock matrix (unlockStatus / hiddenSpaces / hints /
    // nudges, keyed by the retired space ids) is gone with the spaces.

    // Navigation handlers
    // The rail has already navigated to the place; this only points pane 2 at its sections.
    const handleSpaceSelect = (spaceId: string) => {
        setActiveSpaceId(spaceId);
        // Phone: choosing a place takes you there, so the drawer closes.
        setMobileView("content");
    };

    const handleSectionSelect = (path: string) => {
        navigate(path);
        setMobileView("content");
    };

    const handleBackToNavigation = () => {
        setMobileView("navigation");
    };

    const toggleSectionsPanel = () => {
        setSectionsPanelOpen(prev => !prev);
    };

    // Issue #443 wave 3 (item 1): one quiet seam. With pane 2 closed, the sections-expand strip IS
    // the seam; a second strip (rail minimize) beside it drew two parallel columns. The rail
    // strip stays while pane 2 is open, on routes without an expand strip (auth), and whenever
    // the rail is minimized (it is the only way back to the full rail).
    // The pane as drawn: a page with no pane never shows one, whatever an event, a shortcut or a place change set.
    const paneOpen = sectionsPanelOpen && !hasNoPane;
    const showRailSeam = paneOpen || railMinimized || hasNoPane;

    // Phone drawer: Esc, a route change (rail logo, Settings, Log in) or opening the chat
    // popover closes it. The backdrop button and place/section picks close it directly.
    useEffect(() => {
        if (mobileView !== "navigation") return;
        const close = () => setMobileView("content");
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
        };
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener(OPEN_CHAT_EVENT, close);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener(OPEN_CHAT_EVENT, close);
        };
    }, [mobileView]);
    useEffect(() => {
        setMobileView("content");
    }, [location.pathname]);

    // Day 51 (Sasha 2026-04-25): route-aware background.
    //
    // The dust/sparkle video is doing two opposite jobs and losing the
    // working one — gorgeous on landing, distracting on dense reading
    // surfaces. Modern working surfaces (Linear, Notion, Apple product
    // docs) use calm canvases for content and reserve visual richness
    // for marketing moments. We do the same.
    //
    // Two reasons to suppress the shell's video:
    //   (a) WORKING route — the page is dense reading content (playbook,
    //       path, settings, UBB artifacts). Render a calm wash instead.
    //   (b) PAGE-OWNED background — the page mounts its own full-screen
    //       background already (e.g. /ai-os has an HLS editorial scene).
    //       Two stacked videos fight at z-0; only one should win, and
    //       the page's choice is more specific.
    const path = location.pathname;
    // Day 54+++ (Sasha 2026-04-28 night): the four suite sub-routes render
    // the SAME AiOsPage component as /ai-os main, which owns its own full-
    // screen HLS/poster background. Without these in pageOwnsBackground,
    // the shell mounted MuxVideoBackground UNDER the page's own background
    // — two HLS streams active simultaneously on /ai-os/{clarity,iteration,
    // vibe-code,design}, decoding two separate Mux manifests for stacked
    // videos the user never sees both of. iOS Chrome doubled the decoder
    // pressure for no visual gain. Adding them here unifies the regime:
    // every route that mounts AiOsPage suppresses the shell video.
    const pageOwnsBackground =
        path === "/ai-os" ||
        path === "/ai-os/clarity" ||
        path === "/ai-os/iteration" ||
        path === "/ai-os/vibe-code" ||
        path === "/ai-os/design" ||
        path === "/codex" || // /codex routes through ai-os
        path === "/ai-os/benchmark"; // Day 52: benchmark page owns its own dark canvas
    // Day 65 (Sasha 2026-05-14): /ignite used to be an immersive dark page
    // that mounted its own full-bleed HLS video + dark wash, so the shell
    // suppressed its own background underneath it (see 0b418c1f "Remove
    // dynamic overlay from Ignite" — that video is long gone).
    // Day 131 (Sasha 2026-07-30) reskin put /ignite on the same warm
    // parchment field as /home, but this flag kept suppressing the
    // shell's background layer (the lapis texture / Mux dust / pane-3
    // wash), so /ignite rendered as a flat, textureless cream instead of
    // matching /home's watercolor field. No route currently needs this
    // suppression, so it's inert (false) rather than deleted, in case a
    // future route mounts its own full-bleed background again.
    const isImmersiveDarkRoute = false;
    // Issue #443 wave 3 (item 5): the Quest Board opens on a full-bleed banner. The 16px (pt-4)
    // that every other route keeps above its content left an empty strip above the banner on desktop
    // and a band between the top bar and the banner on a phone.
    const isFullBleedHeroRoute = path === "/game/journey";
    // Day 75 (Sasha 2026-05-20): Equilibrium gets a clean static backdrop
    // instead of the Mux cosmic-sunset video. The video was doing ~70% of
    // the chroma work and reading as "yellow on yellow" — Sasha's call:
    // "remove the background video for Equilibrium and we keep it clean.
    // We keep it clean, and we just add more glass or morphism." Same
    // shell otherwise (rails, panels, logo); just kill the video. Below,
    // we render a calm cool gradient in its place.
    const isEquilibriumRoute =
        path === "/build/equilibrium" ||
        path === "/equilibrium" ||
        path === "/preview/equilibrium-v2";
    // Day 86 (Sasha 2026-05-26): /build/karime and /build/karime/intake
    // mount their own KarimeHlsBackground (the Moroccan-sunset HLS video
    // + cream-terracotta veils + film grain). Without this suppression,
    // the shell mounted MuxVideoBackground UNDER karime's own background
    // at the same z-0 — two HLS streams active, and the default
    // build-path video (man-with-backpack scene) bled through where the
    // karime treatment was supposed to sit. Sasha caught it as "wrong
    // background video." Same pattern /ai-os and /equilibrium already
    // use to claim their full-screen backdrop.
    const isKarimeRoute =
        path === "/build/karime" || path === "/build/karime/intake";
    const isWorkingRoute =
        path.startsWith("/playbook") ||
        path.startsWith("/path") ||
        path.startsWith("/game/settings") ||
        path.startsWith("/ubb") ||
        path.startsWith("/built-by-you") ||
        path.startsWith("/ai-os/profile") ||
        path.startsWith("/ai-os/pricing") ||
        path.startsWith("/ai-os/auth");
    // Day 51 night v4 (Sasha 2026-04-25): shell video now runs on
    // working routes too. Earlier it was suppressed there, which left
    // pane 2's translucent "curtain" with nothing alive behind it on
    // /playbook and /path — the rail read as flat dark navy. Pane 3's
    // heavy cream wash (relocated inside <main>) keeps the editorial
    // feel for content; pane 2 finally has the animated dust to peek
    // through. Page-owned-bg routes and immersive static routes suppress
    // the shell video; `/ignite` deliberately uses a still decision-room
    // canvas.
    const suppressShellBackground =
        pageOwnsBackground || isImmersiveDarkRoute || isEquilibriumRoute || isKarimeRoute;

    // Day 56 (Sasha 2026-04-29): /ai-os ships as a real app-shell on desktop.
    // The earlier sticky-pane-on-document-scroll layout kept producing
    // "1st and 2nd panes gone, page gets stuck" reports because the
    // sticky containers ended where the long /ai-os content ended — at
    // deep scroll positions the sticky chrome literally ran out of
    // containing-block runway. Switching /ai-os* desktop to a viewport-
    // height shell (h-dvh, no document scroll, panes are real flex
    // children, pane 3 is the only overflow-y-auto) is the structural
    // fix. All other routes keep the historical document-scroll layout
    // because they rely on it (e.g. /playbook 7-step spine sticky).
    const isYourAiRoute = /^\/game\/your-ai\/?$/i.test(path);
    // Step 8 (J8, row 27) sends the player to ask My AI; the instrument is on that page for a guest too.
    const isReadyForFmfRoute = /^\/game\/journey\/quest\/webinar\/?$/i.test(path);
    const isAiOsRoute = path === "/ai-os" || path.startsWith("/ai-os/");

    return (
        <div className={cn(isAiOsRoute ? "h-dvh overflow-hidden" : "min-h-dvh", "bg-[#0a0a1a]")}>
            {/* Full-screen background — animated video everywhere
                except page-owned-bg routes (which render their own).
                Pane 3 wash sits inside <main> and covers the video
                only in the content column on working routes. */}
            <div className="fixed inset-0 z-0">
                {/* Day 91 (Sasha 2026-06-09): under Aurum the Mux video
                    is suppressed at MOUNT, not just hidden by CSS — the
                    old route-scoped preview kept streaming HLS behind a
                    display:none, which a persistable theme would inflict
                    on every dark user's bandwidth. `__spaceShipSkin` is
                    reactive (useSkin), so toggling Aurum → Lapis mounts
                    the video fresh. The [data-skin="aurum"] video-kill
                    CSS stays as belt-and-suspenders. */}
                {!suppressShellBackground && __spaceShipSkin === "lapis" && (
                    <>
                        <img
                            src={lapisStillBackground}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 h-full w-full object-cover object-right-bottom"
                            style={{ filter: "saturate(0.6)" }}
                        />
                        {/* Day ... (Sasha 2026-10-12): the parchment reads much
                            lighter now — a near-white scrim fades it to ~38%
                            presence (so it looks ~62% transparent) and, with
                            the saturate() above, pulls the warm color down.
                            Sits over the image but under all content (z-0), so
                            text/cards keep full contrast. Site-wide: the
                            Equilibrium backdrop gets the matching treatment. */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-0"
                            style={{ background: "rgba(247, 246, 243, 0.62)" }}
                        />
                    </>
                )}
                {!suppressShellBackground &&
                    __spaceShipSkin !== "aurum" &&
                    __spaceShipSkin !== "lunar" &&
                    __spaceShipSkin !== "lapis" && <MuxVideoBackground />}
                {/*
                  Equilibrium clean backdrop (Sasha 2026-05-20). When
                  the Mux video is suppressed for /build/equilibrium,
                  this calm cool gradient takes its place — soft slate
                  → ivory → soft lavender, low chroma so the cards
                  (frosted glass) read clearly over it without picking
                  up any warm dominance. Replaces "yellow on yellow"
                  with "frost on a quiet wash."
                */}
                {isEquilibriumRoute && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      // Day 91 (Sasha 2026-06-08): skin-aware backdrop. The
                      // Aurora default keeps the calm cool slate→ivory wash.
                      // Under the dark skins (Aurum / Techstars) the light
                      // wash was a hard light-leak island behind the frosted
                      // cards — swap to a near-black gradient so the module
                      // reads as part of the dark register, not a window.
                      // Day 75 wash → parchment (Sasha 2026-09-28): the light
                      // skins now use the same dry-clay parchment texture as
                      // the main page so Equilibrium shares the platform's
                      // warm editorial ground (mobile + desktop). Dark skins
                      // keep their near-black gradient so the frosted cards
                      // don't sit on a light-leak island.
                      // Day ... (Sasha 2026-10-12): match the lighter, less
                      // colorful parchment used on the main shell — a ~62%
                      // near-white overlay fades the texture and saturate()
                      // mutes its warmth (light skins only).
                      background: __isAurumShell
                        ? "radial-gradient(ellipse 120% 100% at 50% 0%, #0b0b10 0%, #07070a 45%, #020203 100%)"
                        : __isTechstarsShell
                          ? "radial-gradient(ellipse 120% 100% at 50% 0%, #0a0c0f 0%, #07080a 45%, #02030a 100%)"
                          : `linear-gradient(rgba(247, 246, 243, 0.62), rgba(247, 246, 243, 0.62)), #f4f2ec url(${lapisStillBackground}) center center / cover no-repeat`,
                      filter:
                        __isAurumShell || __isTechstarsShell ? undefined : "saturate(0.6)",
                    }}
                  />
                )}
                {/*
                  Base wash USED to live here as `absolute inset-0` —
                  which stretched the cream gradient across the whole
                  viewport, including behind pane 2. Pane 2 is a
                  translucent "curtain" (0.18 alpha) so the cream bled
                  through and the rail read as washed beige.
                  Day 51 night v3 (Sasha 2026-04-25): wash relocated
                  INSIDE <main> (pane 3 column) so it can no longer
                  bleed behind pane 1 / pane 2. The video / shell-bg
                  remains full-viewport here so the curtain effect on
                  panes 1+2 is preserved on landing-class routes.
                */}
            </div>
            {/* === DESKTOP LAYOUT === */}
            {/* Day 55 (Sasha 2026-04-29): `isolation: isolate` added so the
                desktop flex container forms its own stacking context. On
                /ai-os, the Spotlight section uses `liquid-glass-strong`
                with `backdrop-filter: blur(30px) saturate(200%)`, which
                creates a nested stacking context inside <main> (z-10).
                Without isolation on this parent flex, Chrome desktop
                occasionally mis-composites: when the user scrolls so
                Spotlight enters viewport, panes 1+2 (sticky, z-30) flicker
                or disappear entirely. Isolating the parent stacking
                context prevents the bleed and the panes stay rendered. */}
            <div className={cn("relative z-10 hidden lg:flex isolate", isAiOsRoute ? "h-dvh min-h-0 overflow-hidden" : "min-h-dvh")}>
                {/* Panel 1: Spaces Rail */}
                <SpacesRail
                    activePlace={activePlace}
                    placeStates={placeStates}
                    placesLoading={!placesReady}
                    onSpaceSelect={handleSpaceSelect}
                    compact={railMinimized}
                    className={cn(
                        "h-dvh transform-gpu transition-[width] duration-[var(--motion-fast)] ease-[var(--motion-ease)]",
                        // On /ai-os desktop the shell is a true app-shell
                        // (parent is h-dvh overflow-hidden), so sticky is
                        // pointless and risky — use plain flex child.
                        // Everywhere else, sticky preserves the historical
                        // behavior these routes depend on.
                        isAiOsRoute ? "shrink-0" : "sticky top-0",
                        // (Sasha 2026-06-10) overflow guard. The rail is
                        // h-dvh, but for AUTHED users on short viewports
                        // (laptop + stacked browser bars) the rail content
                        // (logo + spaces + player + chat + settings + theme
                        // + logout) can exceed the viewport. Without this,
                        // the overflowing content extends the DOCUMENT
                        // scroll area — every page grows a phantom scroll,
                        // and scrolled past the shell the body bg shows as
                        // a dark ribbon under the whole layout (Sasha's
                        // Lovable-preview screenshot, /?path=match). With
                        // it, a too-tall rail scrolls internally and the
                        // document never grows. Pane 2's wrapper already
                        // has the same guard (h-dvh overflow-hidden).
                        "overflow-y-auto overflow-x-hidden",
                    )}
                    pageOwnsBackground={pageOwnsBackground}
                    userName={playerName ?? undefined}
                    userAvatarUrl={profile?.avatar_url || undefined}
                    isAuthenticated={authChecked ? !!user : undefined}
                    soulColors={profile?.soul_colors || undefined}
                    soulColorSeed={archetypeTitle || user?.id || undefined}
                    publicProfilePath={publicProfilePath}
                />

                {/* Day 82 v4 (Sasha 2026-05-24): pane-1 minimize toggle —
                    slim column-button between pane 1 and pane 2, same visual
                    register as the pane-2 expand column. Chevron flips
                    direction based on state.
                    Day 119 (Sasha 2026-07-09): rendered on ALL desktop shell
                    routes (was gated on enableRailMinimize / Karime-only);
                    state persists via localStorage. Colors token-driven with
                    today's gold/navy as fallbacks so skins can retheme
                    without touching this component. */}
                {/* Day 85 (Sasha 2026-05-27): Day 84 collapsed-spine
                    treatment reverted. Restored pre-Day-84 flat w-5
                    column with chevron, matching the sections-panel
                    toggle's visual register. */}
                {showRailSeam && (
                <button
                    onClick={toggleRailMinimize}
                    data-seam="rail"
                    className={cn(
                        "h-dvh w-5 flex items-center justify-center transition-all duration-200 hover:bg-white/10 relative z-30 group",
                        "focus-visible:outline focus-visible:outline-1 focus-visible:outline-[color:var(--skin-rail-toggle-accent,rgba(244,212,114,0.6))]",
                        isAiOsRoute ? "shrink-0" : "sticky top-0",
                    )}
                    title={railMinimized ? t("shell.rail.expand") : t("shell.rail.minimize")}
                    aria-label={railMinimized ? t("shell.rail.expand") : t("shell.rail.minimize")}
                    style={{
                        background: __spaceShipSkin === "lapis"
                            ? "linear-gradient(90deg, rgba(6, 25, 65, 0.98) 0%, rgba(28, 56, 109, 0.96) 100%)"
                            : pageOwnsBackground
                                ? "var(--skin-rail-toggle-bg-deep, rgba(6,12,28,0.94))"
                                : "var(--skin-rail-toggle-bg, rgba(14,32,68,0.88))",
                        boxShadow: __spaceShipSkin === "lapis"
                            ? "inset 1px 0 0 rgba(212, 175, 55, 0.10), inset -1px 0 0 rgba(244, 212, 114, 0.16)"
                            : "inset -1px 0 0 var(--skin-rail-toggle-hairline, rgba(212, 175, 55, 0.32)), 2px 0 14px -8px var(--skin-rail-toggle-glow, rgba(244, 212, 114, 0.3))",
                    }}
                >
                    {__spaceShipSkin === "lapis" && (
                        <PlaneJoint
                            key={`rail-joint-${railMinimized ? "compact" : "open"}`}
                            kind="pivot"
                            moving
                        />
                    )}
                    {/* Day 119 (Sasha 2026-07-09): raw "▶" text glyph
                        replaced with a Lucide ChevronRight — crisper at
                        14px, no font-rendering/baseline quirks across
                        platforms. Same rotate-180 flip drives direction. */}
                    <ChevronRight
                        aria-hidden="true"
                        className="transition-transform"
                        style={{
                            width: 14,
                            height: 14,
                            color: __spaceShipSkin === "lapis"
                                ? "rgba(244, 212, 114, 0.72)"
                                : "var(--skin-rail-toggle-accent, rgba(244, 212, 114, 0.85))",
                            transform: railMinimized
                                ? "rotate(0deg)"
                                : "rotate(180deg)",
                        }}
                    />
                </button>
                )}

                {/* Panel 2: Sections with transition.
                    Day 52 (Sasha 2026-04-27): `relative` removed.
                    tailwind-merge dedupes position utilities, and with both
                    `sticky` and `relative` present, `relative` was winning
                    — Pane 2 was scrolling with the page instead of sticking
                    to the viewport top. That made the liquid-glass backdrop
                    compute against scrolled page bg, so items at the bottom
                    of the panel visually fell into a different "zone" once
                    the page scrolled. Sticky elements carry z-index
                    natively, so dropping `relative` doesn't cost the z-30. */}
                {/* Day 54+ (Sasha 2026-04-28 night, definitive — DO NOT REVERT):
                    `min-w-0 basis-0` is load-bearing for pane 2 collapse.
                    The wrapper has `w-0` when collapsed but the child
                    SectionsPanel is `w-[260px]`. In flex layout with
                    `flex-basis: auto` (default), the child's content
                    width becomes the flex basis — pinning the wrapper
                    at 260px regardless of `w-0`. Pane 2 never actually
                    collapsed; on /ai-os the reopen button rendered at
                    x≈540 (after the still-visible 260px) where it was
                    unreachable past the page content.
                    Fix: `min-w-0` (allow shrinking past min-content) +
                    `basis-0` on the collapsed state (force flex-basis: 0).
                    DO NOT REMOVE without re-testing the desktop collapse/
                    reopen flow on /ai-os AND /journey. */}
                {/* Day 119 v2 (Sasha 2026-07-09): data-pane="2" added as the
                    STABLE skin-CSS hook. Five skins targeted this wrapper via
                    `.liquid-glass.h-dvh + .h-dvh.sticky` (adjacent-sibling);
                    once the rail-minimize toggle started rendering between
                    rail and pane 2 on all routes, those selectors hit the
                    toggle instead — pane 2 lost its skin bg AND the toggle's
                    hover wash was pinned by the rules' !important bg (Sasha's
                    dark-theme-hover bug). index.css now targets
                    [data-pane="2"] directly. */}
                <div
                    data-pane="2"
                    // Issue #443 wave 3 (item 2): a closed pane is clipped to 0 width, but its controls
                    // were still in the tab order and the accessibility tree next to the expand control.
                    aria-hidden={paneOpen ? undefined : true}
                    ref={(el) => {
                        // React 18 has no `inert` prop; the attribute keeps focus and taps out of a closed pane.
                        if (!el) return;
                        if (paneOpen) el.removeAttribute("inert");
                        else el.setAttribute("inert", "");
                    }}
                    className={cn(
                        "transition-all duration-[var(--motion-fast)] ease-[var(--motion-ease)] h-dvh overflow-hidden z-30 min-w-0 transform-gpu",
                        isAiOsRoute ? "shrink-0" : "sticky top-0",
                        paneOpen ? "w-[260px]" : "w-0 basis-0"
                    )}
                >
                    <SectionsPanel
                        activeSpaceId={activeSpaceId}
                        placeName={activePlaceData ? villagePlaceName(activePlaceData, t) : undefined}
                        placeElement={activePlaceData?.element}
                        placeQuarterLit={activeQuarterLit}
                        placeLine={activePlaceLine}
                        onSectionSelect={handleSectionSelect}
                        // Open pane → the hide control; closed pane → none (the expand strip is the only control).
                        onClose={paneOpen ? toggleSectionsPanel : undefined}
                        onEmptyChange={handlePaneEmptyChange}
                        className="h-full w-[260px]"
                        pageOwnsBackground={pageOwnsBackground}
                        publicProfilePath={publicProfilePath}
                    />
                    {__spaceShipSkin === "lapis" && (
                        <PlaneJoint
                            key={`sections-joint-${paneOpen ? "open" : "closed"}`}
                            kind="rail"
                            moving
                        />
                    )}
                </div>

                {/* Expand button when Panel 2 is collapsed — Day 48 (Sasha):
                    narrower (w-8 → w-5) and dressed with a subtle gold edge
                    glow to match the mockup's warm-metal seam between rail
                    and content.
                    Day 54+ (Sasha 2026-04-28 night, definitive): three
                    fixes together because the previous Day 51 "transparent
                    on page-owned-bg" stance kept failing on /ai-os.
                    1. Opaque navy bg (route-aware): page-owned-bg gets the
                       same darker pane-2 overlay so the seam has an opaque
                       anchor. Default routes get a subtle navy tint.
                    2. Stronger gold seam + halo so the column reads as
                       intentional, not as ambient page noise.
                    3. **z-30 (this is the actual fix Sasha caught):** the
                       button was rendering at correct x/y/size on /ai-os,
                       but AiOsPage mounts fixed-position overlays at z-[1]
                       (dark gradient + vignette — see AiOsPage.tsx ~L2664).
                       The button had `position: relative` with no z-index
                       → stacked at z-auto (=0) → covered by the z-1
                       overlays. /journey has no such overlays, which is
                       why the button showed there but not on /ai-os.
                       z-30 puts the reopen column on the same stacking
                       layer as pane 1 + pane 2, above page overlays. */}
                {!paneOpen && !hasNoPane && (
                    /* Day 85 (Sasha 2026-05-27): Day 84 collapsed-spine
                       treatment reverted. The gold ornate spine read as
                       Victorian against the cinematic hero. Restored
                       pre-Day-84 flat w-5 column.
                       Day 119 v3 (Sasha 2026-07-09): seam controls
                       harmonized — PanelLeft icon replaced with the same
                       14px ChevronRight the rail-minimize strip uses
                       (pointing the direction the pane will move), and
                       bg / hairline / focus ring switched to the shared
                       --skin-rail-toggle-* tokens so both strips read as
                       one control language. */
                    <button
                        onClick={toggleSectionsPanel}
                        data-seam="sections"
                        className={cn(
                            "h-dvh w-5 flex items-center justify-center transition-colors hover:bg-white/10 relative z-30 group",
                            "focus-visible:outline focus-visible:outline-1 focus-visible:outline-[color:var(--skin-rail-toggle-accent,rgba(244,212,114,0.6))]",
                            isAiOsRoute ? "shrink-0" : "sticky top-0",
                        )}
                        title={t("shell.sidebar.expandTitle")}
                        aria-label={t("shell.sidebar.expand")}
                        style={{
                            background: pageOwnsBackground
                                ? "var(--skin-sections-toggle-bg-deep, linear-gradient(90deg, rgb(20,52,122), rgb(35,76,157)))"
                                : "var(--skin-sections-toggle-bg, linear-gradient(90deg, rgb(26,58,128), rgb(43,86,170)))",
                            boxShadow:
                                "inset -1px 0 0 var(--skin-rail-toggle-hairline, rgba(212, 175, 55, 0.32)), 2px 0 14px -8px var(--skin-rail-toggle-glow, rgba(244, 212, 114, 0.3))",
                        }}
                    >
                        {__spaceShipSkin === "lapis" && <PlaneJoint kind="rail" moving />}
                        <ChevronRight
                            aria-hidden="true"
                            className="transition-transform"
                            style={{
                                width: 14,
                                height: 14,
                                color: "var(--skin-rail-toggle-accent, rgba(244, 212, 114, 0.85))",
                            }}
                        />
                    </button>
                )}

                {/* Panel 3: Content — lightened another 40% per Sasha (2026-04-21).
                    Progression (bg-black opacity): Rail 70 → Sections 40 → Content 6.
                    Content now barely tints the video.
                    Day 51 (Sasha 2026-04-25): pt-4 dropped on page-owned-bg
                    routes. The .page-transition-enter wrapper carries an
                    animation-fill-forwards transform, which makes it a
                    containing block for fixed descendants. With pt-4 above
                    it, fixed videos (e.g. /ai-os HLS) end up positioned
                    16px below the true viewport top — leaving a thin dark
                    strip where the shell bg shows. Skipping pt-4 here puts
                    the wrapper at top:0 so fixed bg videos reach the top
                    edge as intended. */}
                <main
                    // Lunar panels (design/moon-panels): hook for the desktop content scale in
                    // src/styles/lunar-panels.css. "fit" only on the routes whose content sits on
                    // the shell's own surface. The Entry Portal (/zone-of-genius/entry) is exempt:
                    // scaled, its hero reaches the bottom of a 1440x900 screen.
                    data-pane="3"
                    data-pane-fit={(pageOwnsBackground || isImmersiveDarkRoute || location.pathname.replace(/\/+$/, "") === "/zone-of-genius/entry") ? undefined : "true"}
                    // Day 51 night: `overflow-auto` was historically dropped
                    // here so non-/ai-os routes (e.g. /playbook) can use
                    // document-scroll sticky.
                    // Day 56 (Sasha 2026-04-29): on /ai-os desktop the
                    // shell is now a true app-shell — pane 3 is the only
                    // vertical scroller. Other routes keep their original
                    // document-scroll behavior.
                    className={cn(
                        // Sasha 2026-05-29: `min-w-0` is load-bearing in
                        // the desktop 3-pane flex layout. By default flex
                        // items have `min-width: auto`, which means they
                        // can't shrink below the intrinsic min-content
                        // width of their children. On /build/equilibrium
                        // ACT mode, the DOING NOW section renders task
                        // text plus a check + demote-X + drag-handle in
                        // a single row — when the task body is long
                        // (e.g., a paragraph-length task), the row's
                        // min-content exceeds the available space, the
                        // flex algorithm steals width from pane 2 to
                        // compensate, and pane 2's X close button gets
                        // clipped on the right edge. `min-w-0` lets
                        // pane 3 shrink properly so pane 2 keeps its
                        // 260px regardless of page content.
                        "flex-1 min-w-0 relative z-10 bg-transparent",
                        isAiOsRoute
                            ? "ai-os-desktop-content-scroll h-dvh min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide"
                            : "min-h-dvh",
                        // Day 65 (Sasha 2026-05-15): /ignite is also pane-3-owned
                        // on desktop. Without this, main got pt-4 (16px) AND a
                        // cream wash absolute inset-0, which painted a redundant
                        // horizontal strip above #ignite-page's own dark HLS
                        // background. Mirror the mobile-only `isImmersiveDarkRoute`
                        // suppression here.
                        (pageOwnsBackground || isImmersiveDarkRoute || isFullBleedHeroRoute) ? "" : "pt-4"
                    )}
                >
                    {/* Pane-3 wash — moved here from the shell-wide
                        fixed-overlay so the cream gradient no longer
                        bleeds behind pane 1 / pane 2. Working routes
                        get the heavy calm wash; landing routes get the
                        light atmospheric wash over the shell video.
                        Page-owned-bg routes (/ai-os, /codex) and
                        immersive dark routes (/ignite) skip this entirely. */}
                    {!pageOwnsBackground && !isImmersiveDarkRoute && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none -z-10"
                        style={{
                          background: isWorkingRoute
                            ? "var(--skin-panel-wash-quiet, rgba(248, 246, 240, 0.98))"
                            : "var(--skin-panel-wash, rgba(255, 255, 255, 0.21))",
                        }}
                      />
                    )}
                    {/* Day 81 (Sasha 2026-06-04): retired the rotating top-right
                        home glyph (60s gentle-spin torus / aiOs icon). It was the
                        only persistent rotating element on the desktop shell;
                        removing it quiets the upper-right corner across all routes.
                        The `hideLogo` prop on GameShellV2Props is now dead code,
                        kept in place to avoid touching the dozens of pages that
                        pass it. Re-add this block if a future shell variant wants
                        a home glyph back. */}
                    <div className="page-transition-enter">
                        {isDesktopLayout ? (children ?? <Outlet />) : null}
                    </div>
                </main>
            </div>

            {/* === MOBILE LAYOUT === */}
            <div className="relative z-10 lg:hidden w-full min-h-dvh overflow-hidden">
                {/* Mobile: Navigation drawer (Panel 1 + Panel 2). Issue #202: an overlay over
                    the content, which keeps its place; the dimmed backdrop closes it on tap.
                    The only motion is the slide. Closed, it is invisible and out of the tab order.
                    Portaled to <body>: this wrapper is its own z-10 stacking context, which would
                    leave the drawer under the floating chat button (z-65). */}
                {createPortal(
                <div
                    className={cn(
                        "fixed inset-0 z-[66] lg:hidden transition-[visibility] duration-[var(--motion-base)]",
                        mobileView === "navigation" ? "visible" : "invisible"
                    )}
                    aria-hidden={mobileView !== "navigation"}
                    data-modal-open={mobileView === "navigation" ? "true" : undefined}
                >
                <button
                    type="button"
                    tabIndex={-1}
                    aria-label={t("shell.menu.close")}
                    onClick={() => setMobileView("content")}
                    className={cn(
                        "absolute inset-0 bg-black/55",
                        mobileView === "navigation" ? "block" : "hidden"
                    )}
                />
                <div
                    className={cn(
                        "absolute inset-y-0 left-0 flex overflow-hidden transition-transform duration-[var(--motion-base)] ease-[var(--motion-ease)]",
                        drawerSectionsOpen ? "w-[min(92vw,28rem)]" : "w-[min(92vw,14.5rem)] md:w-[min(92vw,28rem)]",
                        mobileView === "navigation" ? "translate-x-0" : "-translate-x-full"
                    )}
                    style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)', backgroundColor: 'var(--skin-panel-1-bg, rgba(10, 22, 50, 0.98))' }}
                >
                    {/* Panel 1: Spaces Rail */}
                    {/* V8 (Sasha 2026-05-20): pass `h-dvh` on mobile too.
                        The desktop branch already passes it via className;
                        without it on mobile the rail's wrapper renders as
                        just `.liquid-glass` and our NS-skin CSS selectors
                        (which target `.liquid-glass.h-dvh`) silently miss.
                        Result: chip icons stay in color, BUILD glyph stays
                        yellow, separator missing — Sasha's mobile bugs. */}
                    <SpacesRail
                        activePlace={activePlace}
                        placeStates={placeStates}
                        placesLoading={!placesReady}
                        onSpaceSelect={handleSpaceSelect}
                        pageOwnsBackground={pageOwnsBackground}
                        userName={playerName ?? undefined}
                        userAvatarUrl={profile?.avatar_url || undefined}
                        isAuthenticated={authChecked ? !!user : undefined}
                        soulColors={profile?.soul_colors || undefined}
                        soulColorSeed={archetypeTitle || user?.id || undefined}
                        publicProfilePath={publicProfilePath}
                        drawer
                        className="h-dvh"
                    />

                    {__spaceShipSkin === "lapis" && (
                        <span
                            aria-hidden="true"
                            className="mobile-plane-seam"
                        />
                    )}

                    {/* Visible toggle for the sub-panel below `md` (issue #270). */}
                    <button
                        type="button"
                        onClick={() => setDrawerSectionsOpen((open) => !open)}
                        aria-expanded={drawerSectionsOpen}
                        aria-controls="mobile-sections-panel"
                        data-seam="drawer"
                        className="md:hidden flex w-9 shrink-0 flex-col items-center justify-center gap-3 border-l border-white/10 hover:bg-white/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#d9d1b4]"
                        style={{ color: "#e6ebf2" }}
                    >
                        <ChevronRight
                            aria-hidden="true"
                            className={cn("h-4 w-4 transition-transform", drawerSectionsOpen && "rotate-180")}
                            style={{ color: "#d9d1b4" }}
                        />
                        <span
                            style={{
                                writingMode: "vertical-rl",
                                fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
                                fontSize: 11,
                                letterSpacing: "0.2em",
                                textTransform: "uppercase",
                            }}
                        >
                            {drawerSectionsOpen
                                ? t("shell.sections.hide", { defaultValue: "Hide sections" })
                                : t("shell.sections.show", { defaultValue: "Sections" })}
                        </span>
                    </button>

                    {/* Panel 2: Sections */}
                    <div
                        id="mobile-sections-panel"
                        className={cn("flex-1 min-w-0", !drawerSectionsOpen && "hidden md:block")}
                    >
                        <SectionsPanel
                            activeSpaceId={activeSpaceId}
                            placeName={activePlaceData ? villagePlaceName(activePlaceData, t) : undefined}
                        placeElement={activePlaceData?.element}
                        placeQuarterLit={activeQuarterLit}
                            placeLine={activePlaceLine}
                            onSectionSelect={handleSectionSelect}
                            className="w-full h-full"
                            pageOwnsBackground={pageOwnsBackground}
                            publicProfilePath={publicProfilePath}
                        />
                    </div>
                </div>
                </div>,
                document.body
                )}

                {/* Mobile: Content View with Menu Button (stays in place under the drawer) */}
                <div className="absolute inset-0 flex flex-col">
                    {/* Day 50 (Sasha): mobile content-view header now
                        mirrors the landing's pane 2 chrome — navy panel
                        wash + gold spine at the bottom, Cormorant title
                        in tracked gold small-caps. Same visual register
                        as the desktop pane 2 header so the brand
                        doesn't reset when crossing breakpoints. */}
                    {/* Day 51 (Sasha 2026-04-25): mobile content-view header.
                        Was using `var(--skin-panel-2-bg)` which in the Aurora
                        (light) skin resolved to a light lavender wash — gold
                        text on light bg = unreadable. Now forced to a solid
                        dark navy (skin-independent) so gold text always reads.
                        Title also gets dark text-shadow as belt-and-suspenders. */}
                    <header
                        className="flex items-center pl-2 pr-4 gap-3 sticky top-0 z-modal relative overflow-hidden"
                        style={{
                            paddingTop: 'calc(env(safe-area-inset-top) + 0.5rem)',
                            paddingBottom: '0.5rem',
                            minHeight: '3.5rem',
                            backgroundColor: 'var(--skin-panel-1-bg, rgba(10, 22, 50, 0.96))',
                            backdropFilter: 'blur(14px)',
                            WebkitBackdropFilter: 'blur(14px)',
                            boxShadow: 'inset 0 -1px 0 rgba(212, 175, 55, 0.32), 0 8px 22px -12px rgba(244, 212, 114, 0.25)',
                        }}
                    >
                        {/* Gold spine accent — same signature as pane 2 */}
                        <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
                            style={{
                                backgroundImage:
                                    'linear-gradient(90deg, rgba(212,175,55,0) 0%, rgba(244,212,114,0.52) 50%, rgba(212,175,55,0) 100%)',
                            }}
                        />
                        {/* Day 53 (Sasha 2026-04-27): mobile menu pill —
                            brand torus mark + hamburger icon. Word "MENU"
                            retired (Sasha) — the brand glyph + ☰ together
                            read as "home + open menu" cohesively, doubles
                            as identity reinforcement, and the hamburger is
                            well-understood without a label in 2026.
                            44px min tap target preserved. */}
                        {/* Village-as-dashboard step 1 (Sasha 2026-11-03): on a phone the logo's
                            emblem in the top bar is the moon medallion, back to the village; the
                            pill beside it keeps only ☰. Partner skins keep their mark in the pill. */}
                        {/* Row 26 (Sasha 2026-12-19): the site logo on a phone is Sasha's hand-drawn mark in
                            gold (I / Я / YO by language), first in the bar and leading home. */}
                        {__isYouShell ? (
                            <Link to="/" className="flex-shrink-0 grid place-items-center min-h-[44px]" aria-label={`${brandAlt}: ${t("spacesRail.homeAria", { brand: "Find Your Top Talent", defaultValue: "{{brand}} home" })}`}>
                                <img src={goldMark} alt="" aria-hidden="true" className="h-10 w-auto max-w-[60px] object-contain" draggable={false} style={{ filter: "drop-shadow(0 0 8px rgba(244, 212, 114, 0.3))" }} />
                            </Link>
                        ) : null}
                        {/* judge fix 2026-12-20: the mark is the logo and leads; the village medallion is a smaller control beside it */}
                        {__isYouShell ? <MoonMedallion size={36} side="bottom" /> : null}
                        <button
                            onClick={handleBackToNavigation}
                            className={cn(
                                "min-h-[44px] inline-flex items-center gap-2 px-2.5 py-1.5 rounded-full transition-all relative hover:scale-[1.02] active:scale-[0.98]",
                                __isYouShell && "min-w-[44px] justify-center"
                            )}
                            style={__isNSShell ? {
                                color: '#0a0a0a',
                                background: '#ffffff',
                                border: '1px solid rgba(10,10,10,0.18)',
                                filter: 'none',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                            } : __isDaoShell ? {
                                color: '#f0e6d2',
                                background: 'rgba(13,25,18,0.62)',
                                border: '1px solid rgba(196,163,92,0.38)',
                                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.55))',
                                boxShadow: '0 0 14px -4px rgba(196,163,92,0.32)',
                            } : __isPlanetirShell ? {
                                color: '#ffffff',
                                background: 'rgba(18,28,16,0.62)',
                                border: '1px solid rgba(196,163,92,0.36)',
                                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.55))',
                                boxShadow: '0 0 14px -4px rgba(196,163,92,0.32)',
                            } : __isTechstarsShell ? {
                                /* Day 91 (Sasha 2026-06-08): Techstars mobile
                                   pill. White wordmark sits on a near-black
                                   glass background with the brand-green
                                   underscore visible. Border + shadow shift
                                   from Aurora gold to Techstars green so the
                                   pill reads as "in the Techstars register",
                                   not as a leftover Aurora chrome surface. */
                                color: '#ffffff',
                                background: 'rgba(8,10,12,0.72)',
                                border: '1px solid rgba(61,204,74,0.42)',
                                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.55))',
                                boxShadow: '0 0 14px -4px rgba(61,204,74,0.32)',
                            } : {
                                color: '#f4d472',
                                background: 'rgba(244,212,114,0.08)',
                                border: '1px solid rgba(244,212,114,0.30)',
                                filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
                                boxShadow: '0 0 12px -4px rgba(244,212,114,0.25)',
                            }}
                            aria-label={t("shell.menu.open")}
                        >
                            {__isYouShell ? null : (
                            <img
                                /* V6 (Sasha 2026-05-19): use the canonical
                                   NS wavy flag PNG on mobile too, not the
                                   square inline SVG. Single asset across
                                   desktop + mobile keeps the brand mark
                                   consistent end-to-end.
                                   Day 84 v3 (Sasha 2026-05-25): same single-
                                   asset principle now applies to daouniverse —
                                   the real LATAM pyramid PNG renders here too,
                                   replacing the V2 inline SVG. */
                                src={__isTechstarsShell
                                    ? techstarsLogoMark
                                    : __isPlanetirShell
                                        ? planetirLogoMark
                                        : __isDaoShell
                                            ? latamPyramidMark
                                            : __isNSShell
                                                ? "https://ns-assets.com/auth-privy/network-school-black-flag-white-background-privy.png"
                                                : brandMark}
                                alt=""
                                aria-hidden="true"
                                className="w-7 h-7 object-contain flex-shrink-0"
                                draggable={false}
                            />
                            )}
                            <Menu className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                        </button>
                        {/* Day 53 (Sasha 2026-04-27): mobile breadcrumb.
                            Stacked iOS-native nested-nav pattern — small
                            tracked-uppercase eyebrow shows the SPACE
                            (where you are in the architecture); larger
                            Cormorant anchor below shows the active SECTION
                            within that space (where you actually are).
                            The hierarchy is visible without a separator
                            chevron, gracefully handles long section names,
                            and matches the editorial typography used
                            elsewhere in the brand. Falls back to just the
                            space name when the section can't be derived
                            (e.g., paths that aren't section-mapped). */}
                        {(() => {
                            const spaceLabel = activePlaceData ? villagePlaceName(activePlaceData, t) : t("shell.breadcrumb.spaceFallback");
                            const pathname = location.pathname;

                            // Resolve active section label.
                            let sectionLabel: string | null = null;
                            if (activeSpaceId === "journey") {
                                const match = JOURNEY_SECTION_LABELS.find(
                                    (s) =>
                                        pathname === s.path ||
                                        (s.path !== "/" && pathname.startsWith(s.path + "/")),
                                );
                                sectionLabel = match?.labelKey ? t(match.labelKey) : null;
                            } else {
                                const space = (SPACE_SECTIONS as any)[activeSpaceId];
                                if (space?.sections?.length) {
                                    // Subsections first (more specific), then sections.
                                    for (const section of space.sections) {
                                        if (section.subSections) {
                                            for (const sub of section.subSections) {
                                                if (
                                                    pathname === sub.path ||
                                                    pathname.startsWith(sub.path + "/")
                                                ) {
                                                    sectionLabel = STATIC_LABEL_KEYS[sub.id]?.label ? t(STATIC_LABEL_KEYS[sub.id].label) : sub.label;
                                                    break;
                                                }
                                            }
                                        }
                                        if (sectionLabel) break;
                                    }
                                    if (!sectionLabel) {
                                        for (const section of space.sections) {
                                            if (
                                                pathname === section.path ||
                                                pathname.startsWith(section.path + "/")
                                            ) {
                                                sectionLabel = STATIC_LABEL_KEYS[section.id]?.label ? t(STATIC_LABEL_KEYS[section.id].label) : section.label;
                                                break;
                                            }
                                        }
                                    }
                                }
                            }

                            return (
                                <div className="flex-1 min-w-0 flex flex-col leading-tight relative">
                                    <span
                                        className="text-[10px] font-medium tracking-[0.28em] uppercase truncate"
                                        style={{
                                            color: 'rgba(244,212,114,0.72)',
                                            textShadow: '0 1px 2px rgba(0,0,0,0.7)',
                                        }}
                                    >
                                        {spaceLabel}
                                    </span>
                                    {sectionLabel && (
                                        <span
                                            className="text-sm sm:text-base truncate -mt-0.5"
                                            style={{
                                                color: 'rgba(255,255,255,0.96)',
                                                textShadow: '0 1px 2px rgba(0,0,0,0.7), 0 0 14px rgba(244,212,114,0.30)',
                                                fontFamily: "'Cormorant Garamond', serif",
                                                fontWeight: 500,
                                                letterSpacing: '0.005em',
                                            }}
                                        >
                                            {sectionLabel}
                                        </span>
                                    )}
                                </div>
                            );
                        })()}
                    </header>

                    {/* Content with safe area bottom + top breathing room.
                        Day 51 night (Sasha 2026-04-25): added pt-4 so a
                        page's first line doesn't butt up against the
                        sticky JOURNEY header (was clipping the H1 on
                        /zone-of-genius gateway). Matches desktop main's
                        pt-4 convention for non-page-owned-bg routes.
                        Day 55 (Sasha 2026-04-29): `scrollbar-hide` + the
                        inline scrollbarWidth are load-bearing on mobile.
                        The content pane is the scroll container; desktop/
                        mobile preview WebKit otherwise paints a white
                        scrollbar gutter over the right edge of fixed/page-
                        owned overlays (/ai-os), making the page look
                        physically cut. Keep scrolling, hide the gutter. */}
                    {/* Pane-3 wash on mobile — Day 54 (Sasha 2026-04-29):
                        the wash MUST be painted as <main>'s own background,
                        not as an `absolute inset-0` child div.

                        Why: <main> here is the scroll container
                        (`overflow-y-auto`). Inside a scroll container,
                        `position: absolute; inset: 0` resolves to the
                        PADDING BOX = the scrollport (one viewport tall),
                        not the scrollable canvas. So the wash only
                        covered the first viewport of content; anything
                        below it (CTA, "TAKES 3 MINUTES", "See the exact
                        playbook") sat on the raw Mux video, which read
                        as a hard horizontal seam cutting the page in
                        half — the recurring "overlay cut" bug.

                        A scroll container's OWN background, by spec, is
                        painted across the entire scrollable canvas. So
                        the wash now lives on <main> directly and grows
                        with content, no matter how long.

                        Skin logic preserved verbatim:
                          - Working routes  → heavy cream wash
                            (--skin-panel-wash-quiet, ~98%)
                          - Landing on mobile → flat ~55% cream so the
                            Mux dust still reads as texture but copy
                            stays legible (desktop uses --skin-panel-wash
                            at ~10% because the video has room to breathe
                            at scale; on mobile the dust chews legibility)
                          - pageOwnsBackground (/ai-os, /codex) → no wash,
                            page paints its own full-screen surface */}
                    <main
                        className={cn(
                            // `min-h-0` is load-bearing in this column flexbox.
                            // Without it, long pages make <main> grow to their
                            // full intrinsic height; the absolute parent clips
                            // that overflow and mobile users cannot scroll.
                            "mobile-content-scroll flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide relative [&::-webkit-scrollbar]:hidden",
                            (pageOwnsBackground || isImmersiveDarkRoute || isFullBleedHeroRoute) ? "" : "pt-4"
                        )}
                        style={{
                            // Room under the last line for the floating chat button (4rem).
                            paddingBottom: 'calc(env(safe-area-inset-bottom) + 4rem)',
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            background: (pageOwnsBackground || isImmersiveDarkRoute)
                                ? undefined
                                : isWorkingRoute
                                    ? "var(--skin-panel-wash-quiet, rgba(248, 246, 240, 0.98))"
                                    : __isDaoShell
                                        // Day 84 (Sasha 2026-05-25): under the
                                        // daouniverse skin the mobile <main> bg
                                        // must not paint Aurora cream — it
                                        // washes over the body's deep-forest
                                        // gradient and turns the hero pane
                                        // sage-gray. Transparent lets the body
                                        // bg show through unchanged.
                                        ? "transparent"
                                        : __isPlanetirShell
                                            // Same lesson for planetir — body
                                            // forest gradient through.
                                            ? "transparent"
                                            : __isAurumShell
                                                // Same again for aurum —
                                                // body's near-black + amber-
                                                // radial through.
                                                ? "transparent"
                                                : __isTechstarsShell
                                                    // Same again for techstars —
                                                    // body's dark wash + Mux
                                                    // group-photo through.
                                                    ? "transparent"
                                                    // Day 128 (Sasha 2026-08-02):
                                                    // the flat 55% cream wash on
                                                    // mobile landing read as a
                                                    // beige overlay muddying the
                                                    // background. Removed — the
                                                    // per-text halos already carry
                                                    // legibility.
                                                    : "transparent",

                        }}
                    >
                        <div className="page-transition-enter">
                            {isDesktopLayout ? null : (children ?? <Outlet />)}
                        </div>
                    </main>
                </div>
            </div>
            <KeyboardShortcuts open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
            {/* The navigation instrument (docs/specs/navigation-instrument/architecture.md), with Your AI as its air
                face (docs/specs/my-ai/instrument-sow.md): the existing AI OS gate (T+M+A complete, or the AI OS
                ever visited) decides who carries it. */}
            <YourAiInstrument
                enabled={tmaComplete || aiOsEverVisited || isYourAiRoute || isReadyForFmfRoute}
                openAt={isYourAiRoute ? location.key : undefined}
                ownerId={user?.id ?? null}
                lit={instrumentLit}
            />
            {/* The first reveal of the instrument (architecture §5.3): once, after the profile exists and never
                before the top talent result. It is not tied to
                the glyph's gate: with no glyph yet, the crystal settles to where the glyph will be. */}
            <InstrumentRevealGate
                enabled
                ownerId={user?.id ?? null}
                profileCreated={!!profile}
                topTalentDone={topTalentComplete}
            />
        </div>
    );
};

export default GameShellV2;
