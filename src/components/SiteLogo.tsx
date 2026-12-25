import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { isProductLandingRoute } from "@/lib/shellRoutes";
import MoonMedallion from "@/components/game/MoonMedallion";
import BrandLockup from "@/components/BrandLockup";
// Day 48 (Sasha): the brand logo (orb + FIND YOUR TOP TALENT wordmark).
// Same asset used by the SpacesRail and the top-right shell icon.

/**
 * SiteLogo — Full brand lockup, fixed top-center of the viewport, links to home.
 * Hidden on routes whose shell already supplies a logo (SpacesRail in GameShellV2,
 * the playbook's top-right logo inside Panel 3, or custom hero treatments).
 *
 * Day 48 (Sasha): retired the old round dodecahedron avatar in favor of
 * the full "FIND YOUR TOP TALENT" wordmark — consistent brand across
 * every surface that renders the logo.
 */
const SiteLogo = () => {
    const location = useLocation();
    const [hasLocalMedallion, setHasLocalMedallion] = useState(false);

    // A page-owned header wins only while its medallion is actually visible.
    // This also covers drawers, responsive rails and asynchronously mounted shells.
    useEffect(() => {
        let frame = 0;
        const check = () => {
            frame = 0;
            const visible = Array.from(document.querySelectorAll<HTMLElement>("[data-medallion]")).some(el => {
                if (el.closest("[data-site-logo]")) return false;
                const rect = el.getBoundingClientRect();
                if (!rect.width || !rect.height || rect.bottom <= 0 || rect.top >= window.innerHeight || rect.right <= 0 || rect.left >= window.innerWidth) return false;
                for (let node: HTMLElement | null = el; node; node = node.parentElement) {
                    const style = getComputedStyle(node);
                    if (node.hidden || style.visibility === "hidden" || style.display === "none" || style.opacity === "0") return false;
                }
                return true;
            });
            setHasLocalMedallion(visible);
        };
        const schedule = () => { if (!frame) frame = requestAnimationFrame(check); };
        const observer = new MutationObserver(schedule);
        observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style", "hidden"] });
        window.addEventListener("resize", schedule);
        window.addEventListener("scroll", schedule, true);
        check();
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener("resize", schedule);
            window.removeEventListener("scroll", schedule, true);
        };
    }, [location.pathname]);

    if (hasLocalMedallion) return null;

    // Village-as-dashboard step 1 (Sasha 2026-11-03): in the village (map and every place)
    // the logo is its emblem, the moon medallion, at the same top-centre spot; it leads back
    // to the village map. The lockup stays everywhere else.
    if (location.pathname === "/village" || location.pathname.startsWith("/village/")) {
        return (
            <div data-site-logo="" className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
                <MoonMedallion size={44} side="bottom" />
            </div>
        );
    }

    // Hide on pages whose layout already carries the brand elsewhere.
    const hidden = [
        // /founder is a standalone editorial page with its own header brand.
        "/founder",
        "/about/meet-the-founder",
        "/game",
        "/zone-of-genius",
        "/playbook",
        "/path",
        "/my-artifacts",
        "/auth",
        // Day 50 (Sasha): /dashboard + /ai-os both live inside
        // GameShellV2 now, which already supplies the brand mark via
        // the SpacesRail. Suppress the global SiteLogo on both so the
        // wordmark doesn't double up.
        "/dashboard",
        "/ai-os",
        // Day 56 (Sasha 2026-04-28): /library now lives inside GameShellV2
        // and is mapped to the LEARN space — the SpacesRail wordmark + the
        // top-right home glyph already brand the page. Drop the global
        // SiteLogo here too so the wordmark doesn't triple up.
        "/library",
        "/prompt", // legacy redirect target — harmless but tidy
        // Day 58 (Sasha 2026-05-02): /activate/welcome lives inside
        // GameShellV2 with hideLogo, but the global SiteLogo was still
        // leaking through and showing a duplicate brand mark above the
        // hero. Suppress here so only the SpacesRail wordmark shows.
        "/activate",
        // /ubb lives in GameShellV2 with hideLogo; suppress the global
        // SiteLogo too so the wordmark doesn't double up across all
        // sub-routes (canvas, artifacts, session, dossier, etc.).
        "/ubb",
        // Day 64 (Sasha 2026-05-07): /quality-of-life-map lives in
        // GameShellV2 (via QolLayout) with hideLogo. Same fix shape
        // as /ubb above — without this, the global SiteLogo wordmark
        // ("FIND YOUR TOP TALENT" lockup top-center) renders ON TOP
        // of pane 3, doubling up with the SpacesRail wordmark in
        // pane 1. Sasha's Day 64 screenshot showed the duplicate.
        // Covers /quality-of-life-map/* (assessment, results) — the
        // ME-space subpage at /game/me/quality-of-life is already
        // covered by the /game prefix earlier in this list.
        "/quality-of-life-map",
        // Day 63 (Sasha 2026-05-07): /asset-mapping wrapped in
        // GameShellV2 today (and /asset-mapping/wizard via startsWith).
        // Without this entry, the global SiteLogo wordmark renders
        // top-center and doubles up with the SpacesRail wordmark in
        // pane 1. Sasha called this out explicitly with the directive
        // to comprehensively trace EVERY brand-mark surface.
        "/asset-mapping",
        // Day 77 (Sasha 2026-05-20): /mission-discovery wrapped in
        // GameShellV2 with hideLogo, but the global SiteLogo wordmark
        // was leaking through top-center on pane 3 — Sasha's screenshot
        // on /ns/mission-discovery shows the "FIND YOUR TOP TALENT"
        // lockup floating above the "Discover Your Mission" headline.
        // The fix is universal (not skin-specific): SiteLogo doesn't
        // read skin, so suppressing here covers default + NS + every
        // future skin.
        "/mission-discovery",
        // Day 74 (2026-05-18): /mdls-preview is the MDLS primitives
        // showcase — its own atmospheric backdrop + device-framed
        // Composed Surface Demo at the top. The global SiteLogo wordmark
        // was overlapping the demo at top-center, killing the layout.
        "/mdls-preview",
        // Day 75 (Sasha 2026-05-19): /build/equilibrium lives in
        // GameShellV2 with hideLogo, but the global SiteLogo wordmark
        // was still leaking through top-center over pane 3 — Sasha
        // called this out repeatedly ("don't make me repeat this
        // instruction yet again"). Suppress here so only the SpacesRail
        // wordmark in pane 1 carries the brand on Equilibrium. Also
        // covers /equilibrium (the iPad clock stage, issue #575) and /preview/equilibrium-v2.
        "/build/equilibrium",
        "/equilibrium",
        // Partner intake form: the fixed wordmark floated over the form fields while scrolling.
        "/bring-your-module",
        "/preview/equilibrium-v2",
        // Day 81 (Sasha 2026-05-23): /build/karime lives in GameShellV2
        // with hideLogo (Karime's offering page). Same fix shape as
        // /build/equilibrium above — without this, the global SiteLogo
        // wordmark renders top-center of pane 3 above the eyebrow,
        // duplicating with the SpacesRail wordmark in pane 1. The
        // startsWith match also covers /build/karime/intake (the prep
        // page Sasha sends on WhatsApp).
        "/build/karime",
        "/proposalforwegoodovahere",
        "/build/cockpit",
        // Issue #443 wave 3 (item 6): /build/mastermind sits in the game shell (rail + top bar carry
        // the brand). The global lockup was a second «YOU — be original.» at the top of the content
        // on desktop, and over the top-bar title ("Founder Tools") on a phone.
        "/build/mastermind",
        // Day 123 (Sasha 2026-07-14): /you (YOU — Be Original) ships its own
        // header with the same lockup, left-aligned. The global SiteLogo
        // wordmark (fixed, top-center, z-50) was rendering on top of the
        // page's centered "Professional orientation for teenagers" text —
        // a real overlap, not a false alarm. Suppress here.
        "/you",
        // Day 127: the founder route is a self-contained cinematic dark profile
        // page (mythic minimalism). The global wordmark collides with the
        // octahedron geometry apex behind the name — suppress here; the
        // page carries its own identity.
        "/sasha",
        "/alexander",
        "/aleksandr",
        // /quiz owns a restrained corridor header so the wordmark, progress
        // thread, and reading column share one layout. The global fixed mark
        // used to float over question and result copy while scrolling.
        "/quiz",
        // Day 188 (Sasha 2026-09-29): /karima is Karime's own letter,
        // sent by warm introduction to named people. The FYTT wordmark at
        // top-center puts Sasha's brand on her personal introduction and
        // reframes it as a company page. Same suppression as /build/karime.
        "/karima",
        "/rite", // roadmap 4.2: the rite screen is the door; nothing else on it
    ];
    // Day 138 (Sasha 2026-07-29): /home lives inside GameShellV2 (SmartShellLayout),
    // whose rail already carries the full "YOU be original" lockup. The global
    // SiteLogo wordmark was rendering a second, smaller mark top-center over the
    // content pane, doubling up the brand — same fix shape as every other
    // GameShellV2-hosted route above.
    // Day 87 (Sasha 2026-05-29): /1-pager is the Planetary OS brand surface
    // (not the FYTT funnel), so it ships its own PlanetaryOSWordmark in-page
    // instead of the global FYTT mark. /monetization keeps the FYTT global
    // mark since monetization IS funnel-side content.
    // Day 107 (Sasha 2026-06-19): /landing (The Uniqueness Economy thesis
    // flag) ships its own in-page wordmark too — suppress the global FYTT
    // mark so it doesn't double up at top-center.
    const exactHidden = ["/", "/ignite", "/my-result", "/path", "/auth", "/dashboard", "/ai-os", "/library", "/prompt", "/ubb", "/mdls-preview", "/build/equilibrium", "/equilibrium", "/preview/equilibrium-v2", "/build/karime", "/build/karime/intake", "/karima", "/proposalforwegoodovahere", "/build/cockpit", "/1-pager", "/landing", "/you", "/home"];
    if (isProductLandingRoute(location.pathname) || hidden.some(p => location.pathname.startsWith(p)) || exactHidden.includes(location.pathname) || location.pathname === "/hero") {
        return <div data-site-logo="" className="fixed top-3 left-3 z-50"><BrandLockup height={36} side="bottom" /></div>;
    }

    // Row 26 (Sasha 2026-12-20): one balanced lockup, medallion and gold hand mark on one height.
    return (
        <div data-site-logo="" className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
            <BrandLockup height={48} side="bottom" />
        </div>
    );
};

export default SiteLogo;
