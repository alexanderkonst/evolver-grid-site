/**
 * shellRoutes.ts — URL classifier for the layout-route refactor.
 *
 * Day 87 (Sasha 2026-05-29). The app's persistent shell (`GameShellV2`)
 * is hoisted to ONE pathless layout route that wraps the entire route
 * list (see `App.tsx`). That layout renders the shell only for the paths
 * that should have it — this module is the decision function.
 *
 * Why a classifier instead of physically regrouping 176 routes into
 * layout buckets: regrouping risks dropping a route or mis-assigning an
 * auth wrapper (an auth hole — the genuinely-bad failure mode). Leaving
 * the route list byte-for-byte unchanged and deciding shell-vs-no-shell
 * by URL means the WORST a mistake here can do is show/hide the rail on
 * a page that didn't want it — purely visual, one-line fixable.
 *
 * Precedence: holdout → in-shell → default(no shell).
 *   - HOLDOUT: pages that render their OWN specially-configured shell
 *     (different hideNavigation/showNavigation per internal state). The
 *     layout must NOT add a second shell for these; the page owns it.
 *   - IN-SHELL: the layout supplies the persistent shell. The page's own
 *     internal <GameShellV2> (until stripped) no-ops via the nesting
 *     guard, so these render correctly throughout the migration.
 *   - DEFAULT: no shell (marketing pages, auth, bare utility pages,
 *     public profile/dossier surfaces, redirects).
 *
 * NOTE: redirect routes (`<Navigate replace/>`) render nothing visible —
 * they bounce before paint — so their classification is harmless either
 * way. They're not enumerated.
 */

/**
 * WP-7: the one public door of the Top Talent test. Every other URL that used
 * to mount the same page now redirects here (App.tsx), keeping ?query and #hash
 * (`?result=<token>`, `?return=`, `?redo=true`, `?path=`).
 */
export const ZOG_ENTRY_PATH = "/zone-of-genius/entry";

/**
 * Issue #354: the stable URL of the revealed Top Talent card. Same page and same shell as the
 * entry (App.tsx mounts both under one layout route, so the reveal never remounts); a cold
 * visit re-renders the card from saved state (localStorage for a guest, the DB when signed in).
 */
export const ZOG_RESULT_PATH = "/zone-of-genius/result";

/** Old URLs into the test. They stay alive as redirects; none asks for a login. */
export const LEGACY_ZOG_ENTRY_PATHS: readonly string[] = [
    "/zone-of-genius",
    "/game/journey/start",
    "/genius-offer",
];

/** Where an old test URL goes (path + its query and hash), or null if it is not one. */
export function zogEntryRedirectTarget(pathname: string, search = "", hash = ""): string | null {
    return LEGACY_ZOG_ENTRY_PATHS.includes(pathname) ? `${ZOG_ENTRY_PATH}${search}${hash}` : null;
}

/** Pages that render their own shell with special config — layout stays out. */
const HOLDOUT_EXACT = new Set<string>([
    ZOG_ENTRY_PATH,         // ZoneOfGeniusEntry (shell config flips per wizard step)
    ZOG_RESULT_PATH,        // the same page, on the revealed card (issue #354)
    "/quiz2",                // GeniusQuiz (hideNavigation) — moved from /quiz July 28, 2026
    "/quiz",                 // TransitionQuizPage — standalone, own layout, no shell
    "/game/settings",        // Settings (showNavigation)
    "/start",                // OnboardingPage → TourStepsScreen (showNavigation)
    "/equilibrium",          // ClockStagePage (issue #575): own shell, hideLogo + rail folded + pane 2 closed on entry
    "/mission-discovery",    // MissionDiscoveryLanding (#640 MD4): own shell, in focus mode from the Intro to the Outro
]);

const HOLDOUT_PREFIX: string[] = [
    "/zone-of-genius/assessment", // ZoneOfGeniusAssessmentLayout (own Outlet layout)
    "/build/karime",              // KarimeOffer / KarimeIntake (hideLogo + defaultRailMinimized)
];

/** Public offer pages that share Ignite's journey shell. */
const PRODUCT_LANDING_ROUTES = ["/products", "/products/crossing", "/products/vector", "/products/pmf"];

export const isProductLandingRoute = (pathname: string): boolean =>
    PRODUCT_LANDING_ROUTES.includes(pathname);

/** Paths whose page currently mounts GameShellV2 → layout supplies it instead. */
const SHELL_EXACT = new Set<string>([
    // Issue #127 (Sasha 2026-10-27): "/" is now the full-bleed GameTitle
    // screen (no shell). The previous homepage (JourneyPage) moved to
    // /journey and keeps the shell it had at "/".
    "/journey",
    // Day 138 (Sasha 2026-07-29): /home now carries the live "Name what's
    // next" truth-landing copy; /home2 is the prior Ceiling Law draft,
    // moved there unchanged. Both are private/noindex review surfaces with
    // the same shell chrome as "/" purely so Sasha can compare side by
    // side. Neither is linked from any nav/sitemap.
    "/home",
    "/home2",
    "/ignite",
    "/build/fmf",
    ...PRODUCT_LANDING_ROUTES,
    "/path",
    "/dashboard",
    "/my-artifacts",
    "/feedback",
    "/game/journey",
    "/activate-top-talent",
    "/the-originals",
    "/sandra",
    "/sergey",
    "/oyi",
    "/zone-of-genius/appleseed",
    "/zone-of-genius/excalibur",
    "/marketplace/create-page",
    "/my-page",
    "/preview/equilibrium-v2",
    "/build/equilibrium",
    "/skills",
    "/growth-paths",
    // Issue #322 (Sasha 2026-11-09): the public landing lives inside the game,
    // in the Lunar skin. Its local .fc-nav stays (sticky inside pane 3).
    "/build/cockpit",
    "/build/cockpit/dashboard",
    "/build/cockpit/offers",
    "/game/test-nav",
    "/game/next-move-v2",   // DailyLoopV2 — sibling of /game/next-move; distinct path so listed explicitly
    "/holomap",             // Issue #443 (A9): the instrument sits inside the game shell, back link goes to the Village
    "/sasha",               // Founder public profile — belongs to ME while retaining its shareable root slug
]);

/**
 * Auth + Admin render their shell CONDITIONALLY from internal state
 * (Auth flips between hideLogo / no-shell across its auth phases). The
 * layout must stay out and let them own it — they behave as holdouts.
 * `/founders` resolves to FoundersIndex (no shell); the FoundersShowcase
 * duplicate route is unreachable dead code. All three correctly fall
 * through to the default `false` below — documented here so a future
 * reader doesn't "fix" them into the shell set.
 */

const SHELL_PREFIX: string[] = [
    "/ai-os",
    "/ubb",
    "/built-by-you",
    "/playbook",
    "/library",
    "/grow",
    "/asset-mapping",
    "/quality-of-life-map",
    "/game/me",
    "/game/journey/quest", // WP-11 real-world quests (J10–J12); "/game/journey" itself is the board above
    "/game/next-move",
    "/game/learn",
    "/game/marketplace",
    "/game/collaborate",
    "/game/meet",
    "/game/build",
    "/game/path",
    "/events/community",
];

/** Paths that should render with the top-right home/logo tile HIDDEN. */
const HIDE_LOGO_EXACT = new Set<string>([
    ...PRODUCT_LANDING_ROUTES,
    "/path",
    "/ai-os/work-with-us",
    "/mission-discovery",
    "/build/equilibrium",
    "/build/cockpit",
    "/build/cockpit/dashboard",
    "/build/cockpit/offers",
    "/preview/equilibrium-v2",
    "/holomap",
    "/game/me/quality-of-life",
    "/game/me/mission",
]);

const HIDE_LOGO_PREFIX: string[] = [
    "/ubb",
    "/built-by-you",
    "/quality-of-life-map",
    "/game/me/zone-of-genius",
];

const prefixMatch = (pathname: string, prefixes: string[]): boolean =>
    prefixes.some((p) => pathname === p || pathname.startsWith(p + "/"));

/**
 * True when the pathless layout route should render the persistent
 * GameShellV2 around this path's page.
 */
export function pathUsesLayoutShell(pathname: string): boolean {
    if (HOLDOUT_EXACT.has(pathname)) return false;
    if (prefixMatch(pathname, HOLDOUT_PREFIX)) return false;
    if (SHELL_EXACT.has(pathname)) return true;
    if (prefixMatch(pathname, SHELL_PREFIX)) return true;
    return false;
}

/**
 * True when the shell for this path should hide the top-right logo tile.
 * Only consulted when `pathUsesLayoutShell` is true.
 */
export function pathHidesLogo(pathname: string): boolean {
    if (HIDE_LOGO_EXACT.has(pathname)) return true;
    if (prefixMatch(pathname, HIDE_LOGO_PREFIX)) return true;
    return false;
}
