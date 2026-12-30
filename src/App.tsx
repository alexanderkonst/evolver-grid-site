import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation, useParams } from "react-router-dom";
import CustomCursor from "@/components/CustomCursor";
import SiteLogo from "@/components/SiteLogo";
import { GlobalLanguageSwitcher } from "@/i18n/LanguageSwitcher";
import RequireAuth from "@/components/RequireAuth";
import RequireAdmin from "@/components/RequireAdmin";
import MeGate from "@/components/MeGate";
import RequireDeeperAccess from "@/components/RequireDeeperAccess";
// AnimatedBackground removed for minimal SaaS design
import PageTransition from "@/components/PageTransition";
import ErrorBoundary from "@/components/ErrorBoundary";
import { getPageTitle } from "@/lib/pageTitles";
import { chestTabTitle } from "@/data/chestKeyCopy";
import { getVillagePlace } from "@/data/villagePlaces";
import { useTranslation } from "react-i18next";
import ScrollRestoration from "@/components/ScrollRestoration";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SkinProvider } from "@/contexts/SkinContext";
import SkinPreview from "./pages/SkinPreview";
import OAuthConsent from "./pages/OAuthConsent";
import HeroQuiz from "./pages/HeroQuiz";
const TransitionQuizPage = lazy(() => import("./modules/transition-quiz/TransitionQuizPage"));
const TransitionQuizResultPage = lazy(() => import("./modules/transition-quiz/TransitionQuizResultPage"));
import ProposalForWeGoodOvaHere from "./pages/ProposalForWeGoodOvaHere";
import CockpitLanding from "./pages/CockpitLanding";
import CollectiveLanding from "./pages/CollectiveLanding";
import UniquenessLanding from "./pages/UniquenessLanding";
import UniqueBusinessLanding from "./pages/UniqueBusinessLanding";
import EtalonPage from "./pages/EtalonPage";
const ConsolePreview = lazy(() => import("./pages/ConsolePreview")); // /console/preview: the Console with a sample chain (row 9, judge 2026-12-21)
// Issue #714: /etalon sub-pages (six facets, lead, read-only forum), lazy so /etalon stays light.
const EtalonFacetPage = lazy(() => import("./pages/etalon/EtalonFacetPage"));
const EtalonLeadPage = lazy(() => import("./pages/etalon/EtalonLeadPage"));
const EtalonForumIndex = lazy(() => import("./pages/etalon/EtalonForumPages").then((m) => ({ default: m.EtalonForumIndex })));
const EtalonForumBoard = lazy(() => import("./pages/etalon/EtalonForumPages").then((m) => ({ default: m.EtalonForumBoard })));
const EtalonForumThread = lazy(() => import("./pages/etalon/EtalonForumPages").then((m) => ({ default: m.EtalonForumThread })));
import HolomapView from "./pages/HolomapView";
import EssayLivingBlockchain from "./pages/EssayLivingBlockchain";
import CockpitDashboard from "./pages/CockpitDashboard";
import CockpitOffersBoard from "./pages/CockpitOffersBoard";
import PreviewBanner from "@/components/skin/PreviewBanner";
import { LunarWorldCache } from "@/components/skin/LunarWorld";
import NSScopeLock from "@/components/skin/NSScopeLock";
import DaouniverseScopeLock from "@/components/skin/DaouniverseScopeLock";
import PlanetirScopeLock from "@/components/skin/PlanetirScopeLock";
import AurumScopeLock from "@/components/skin/AurumScopeLock";
import { initialSkinScope } from "@/lib/skinScope";
import { initialLocaleScope } from "@/i18n/localeScope";
import TechstarsScopeLock from "@/components/skin/TechstarsScopeLock";
import MusicPlayer from "@/components/MusicPlayer";
import ChatLauncher from "@/components/ChatLauncher";
// Day 58+ (Sasha 2026-05-03): App-root mount for the SoundCloud
// playlist audio engine. SoundCloudMinimalPlayer used to own its
// own iframe inside SpacesRail, but SpacesRail lives inside
// GameShellV2 which is wrapped per-route — every navigation
// destroyed the iframe and killed playback. The provider below
// owns the iframe at App root (lazy-mounted on first shell entry,
// auto-paused on sales-page entry); the rail's player is now a
// thin UI consumer that reads state via context. See
// SoundCloudPlayerProvider.tsx for the full architecture rationale.
import { SoundCloudPlayerProvider } from "@/components/audio/SoundCloudPlayerProvider";
// Funnel v2 (Day 77, Sasha 2026-05-20): captures `?path=match` from the
// URL on first hit and persists across the multi-step Top Talent / Mission /
// Assets / QoL flow so each completion surface can render match-flavored
// CTAs without the URL carrying state on every internal navigation.
// Spec: docs/specs/funnel-v2/funnel-v2_product_spec.md §4.1.
import { EntryPathProvider } from "@/contexts/EntryPathContext";
// Day 80 Wave 2 (Sasha 2026-05-22): celebration modal listener mounted
// once at App root. Listens for fytt:celebrate events fired by Top
// Talent / Mission / Assets save handlers; renders modal with the
// Transformative-Result Pattern anatomy. Once-per-primitive via
// sessionStorage flags.
import CelebrationModalListener from "@/components/celebration/CelebrationModalListener";
import FeedbackPage from "./pages/FeedbackPage";
import ContactNew from "./pages/ContactNew";
import Library from "./pages/Library";
import ActivateYourDormantPotential from "./pages/ActivateYourDormantPotential";
import ConsciousnessMeetsScience from "./pages/ConsciousnessMeetsScience";
import Nature from "./pages/Nature";
import ActivationOfInnerVision from "./pages/ActivationOfInnerVision";
import InspiritedLeadership from "./pages/InspiritedLeadership";
import Uniqueness from "./pages/Uniqueness";
import ModuleDetail from "./pages/ModuleDetail";
import ModuleLandingPage from "./pages/ModuleLandingPage";
import AIUpgrade from "./pages/AIUpgrade";
// Activations — educational apps in the Planetary OS (Day 51, Sasha 2026-04-25).
// Public marketing routes. Per-activation Stripe Payment Link → /activations/<slug>/access.
import ActivationsIndex from "./pages/activations/ActivationsIndex";
import ActivationLandingPage from "./pages/activations/ActivationLandingPage";
import ActivationAccessPage from "./pages/activations/ActivationAccessPage";
import Destiny from "./pages/Destiny";
import MensCircle from "./pages/MensCircle";
import MensCircleThankYou from "./pages/MensCircleThankYou";
import VentureDashboard from "./pages/VentureDashboard";
const ChestKey = lazy(() => import("./components/game/ChestKey"));
import GameShellV2 from "./components/game/GameShellV2";
import ChoiceFollowUp from "./components/game/ChoiceFollowUp";
import { pathUsesLayoutShell, pathHidesLogo, zogEntryRedirectTarget, ZOG_ENTRY_PATH } from "./lib/shellRoutes";
import MorphogeneticHolomap from "./pages/MorphogeneticHolomap";
import IgniteSession from "./pages/IgniteSession";
const ProductsPage = lazy(() => import("./pages/ProductsPage"));

const MiniTrainingMirror = lazy(() => import("./pages/MiniTrainingMirror"));
const MiniTrainingKnowsYou = lazy(() => import("./pages/MiniTrainingKnowsYou"));
const Mastermind = lazy(() => import("./pages/Mastermind"));
const BringYourModule = lazy(() => import("./pages/BringYourModule"));
const EvolutionPortal = lazy(() => import("./pages/EvolutionPortal"));
const EvolutionPortalKarime = lazy(() => import("./pages/EvolutionPortalKarime"));
const BuildContainer = lazy(() => import("./pages/BuildContainer"));
const TheCrossing = lazy(() => import("./pages/TheCrossing"));
const TheVector = lazy(() => import("./pages/TheVector"));
const FounderRead = lazy(() => import("./pages/FounderRead"));
const PmfCore = lazy(() => import("./pages/PmfCore"));
const FounderMarketFitCategory = lazy(() => import("./pages/FounderMarketFitCategory"));
const CommunityWebinar = lazy(() => import("./pages/CommunityWebinar"));
// Day 133: plain-language data promise + legal companions.
const YourDataPlainly = lazy(() => import("./pages/YourDataPlainly"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
// Day 80 Wave 2.4 (Sasha 2026-05-22): standalone $37 Top Talent
// Activation page — clean landing for the JOURNEY 1.5 sidequest row.
import ActivateTopTalent from "./pages/ActivateTopTalent";
// ActivateWelcome retired Day 58 (Sasha 2026-05-02 evening) — its route
// now redirects to /game/me/zone-of-genius/start-here; the page file
// is kept for reference only and no longer mounted.
import MethodologyLandingPage from "./pages/MethodologyLandingPage";
import JourneyPage from "./pages/JourneyPage";
import GameTitle from "./pages/GameTitle";
import { useGameOpen } from "./hooks/useReturnMetric";
// Keep-constraint (game_of_being_you.md §14.13, Sasha 2026-10-28): pre-game surfaces stay reachable.
const CoreLoopHome = lazy(() => import("./pages/CoreLoopHome"));
const DailyLoopV2 = lazy(() => import("./pages/DailyLoopV2"));
const GameMap = lazy(() => import("./pages/GameMap"));

/**
 * `/`: the title screen, except for entry links that carry `?path=` (Funnel v2,
 * docs/specs/funnel-v2/funnel-v2_product_spec.md §4.1: `?path=match` outreach links show
 * MatchHero, `?path=build` the methodology landing). Those links predate the game and
 * stay working (§14.13 keep-constraint).
 */
const RootRoute = () => {
  const { search } = useLocation();
  return new URLSearchParams(search).has("path") ? <JourneyPage /> : <GameTitle />;
};
import InvestorRoom from "./pages/InvestorRoom";
// Day 137 (Sasha 2026-07-28): /home2 is a private, noindex review surface for
// the proposed landing rebuild that was briefly (and mistakenly) live at `/`
// before being reverted (commit 6355a908). It renders the preserved copy
// under the `homeLanding` i18n namespace so Sasha can review it without it
// being visible to strangers. It is NOT the live homepage — that remains `/`
// via JourneyPage / MethodologyLandingPage, untouched by this addition.
// Day 138 (Sasha 2026-07-29): moved from `/home` to `/home2` to make room
// for the approved "Name what's next" truth landing at `/home` (see
// HomeV2Page.tsx).
const HomeLandingPage = lazy(() => import("./pages/HomeLandingPage"));
// Day 138 (Sasha 2026-07-29): /home — the approved truth-landing copy
// ("Name what's next"). Private/noindex for now, same review-only
// treatment as its sibling /home2 until Sasha decides to promote it.
const HomeV2Page = lazy(() => import("./pages/HomeV2Page"));
// Sasha 2026-10-27: private, noindex review of the testimonial clips (consent pending). Not linked anywhere.
const TestimonialsPreview = lazy(() => import("./pages/TestimonialsPreview"));
// Day 80 (Sasha 2026-05-23): Karime Kuri's offering page, first
// in-platform per-founder offer surface. Lives in BUILD space, route
// is public so the direct URL is shareable cold; sidebar row gated.
import KarimeOffer from "./pages/KarimeOffer";
import ClockStagePage from "./pages/ClockStagePage";
import KarimeIntroduction from "./pages/KarimeIntroduction";
import KarimeIntroductionV09 from "./pages/KarimeIntroductionV09";
// Day 81 (Sasha 2026-05-23): Karime's preparatory page — Sasha sends
// this URL manually on WhatsApp after the initial inbound from the
// landing's CTA. Not in sidebar; reachable only by URL.
import KarimeIntake from "./pages/KarimeIntake";
import PlaybookPage from "./pages/PlaybookPage";
import PathPage from "./pages/PathPage";
import RitePage from "./pages/RitePage";
import StonePage from "./pages/StonePage";
import MyArtifactsPage from "./pages/MyArtifactsPage";
import GeniusOfferIntake from "./pages/GeniusOfferIntake";
import AdminMissionParticipants from "./pages/AdminMissionParticipants";
import AdminMissionSync from "./pages/AdminMissionSync";
import AdminContentManager from "./pages/AdminContentManager";
// Phase 1 of the Autonomous Navigation Loop — Sasha-only founder-state surfaces.
// See docs/06-architecture/autonomous-navigation-loop.md.
const FoundersIndex = lazy(() => import("./pages/admin/FoundersIndex"));
const FounderDetail = lazy(() => import("./pages/admin/FounderDetail"));
const ReturnReportPage = lazy(() => import("./pages/admin/ReturnReport"));
const ExcaliburReadinessAdmin = lazy(() => import("./pages/admin/ExcaliburReadinessAdmin"));
// Day 54 (Sasha 2026-04-28): /admin/dashboard + /admin/grants fused into
// one operator console at /admin. Old URLs redirect to /admin so any
// bookmarks/links keep working. Source: src/pages/admin/Admin.tsx.
const AdminPage = lazy(() => import("./pages/admin/Admin"));
import SandraIgnition from "./pages/SandraIgnition";
import SergeyIgnition from "./pages/SergeyIgnition";
import OyiIgnition from "./pages/OyiIgnition";
import MultipleIntelligences from "./pages/MultipleIntelligences";
import GameHome from "./pages/GameHome";
import QuestModule from "./components/game/QuestModule";
import Today from "./pages/Today";
import Auth from "./pages/Auth";
import AuthCallback from "./pages/AuthCallback";
import ResetPassword from "./pages/ResetPassword";
import GeniusLayerMatching from "./pages/GeniusLayerMatching";
import GrowthPathsPage from "./pages/GrowthPathsPage";
import Village from "./pages/Village";
const CollectiveRoom = lazy(() => import("./pages/CollectiveRoom"));
import VillageOf from "./pages/VillageOf";
import { ReturnToVillageKeys } from "@/hooks/useReturnToVillageKeys";
import NextStep, { NEXT_STEP_PATH } from "./pages/NextStep";
import ProfileMissionSection from "./pages/spaces/sections/ProfileMissionSection";
import ProfileAssetsSection from "./pages/spaces/sections/ProfileAssetsSection";
import ProfileOverview from "./pages/spaces/sections/ProfileOverview";
import ClockProfilePreview from "./pages/ClockProfilePreview";
import ProfileSpaceHome from "./pages/spaces/sections/ProfileSpaceHome";
import GeniusBusiness from "./pages/spaces/profile/GeniusBusiness";
import GeniusBusinessAudience from "./pages/spaces/profile/GeniusBusinessAudience";
import GeniusBusinessPromise from "./pages/spaces/profile/GeniusBusinessPromise";
import GeniusBusinessChannels from "./pages/spaces/profile/GeniusBusinessChannels";
import GeniusBusinessVision from "./pages/spaces/profile/GeniusBusinessVision";
import ZoneOfGeniusOverview from "./pages/spaces/profile/ZoneOfGeniusOverview";
import CanvasOverviewPage from "./pages/spaces/profile/CanvasOverviewPage";
import CharacterSnapshot from "./pages/CharacterSnapshot";
import ResourcesZogIntroVideo from "./pages/ResourcesZogIntroVideo";
import ResourcesPersonalityTests from "./pages/ResourcesPersonalityTests";
import QualityOfLifeMapAssessment from "./pages/QualityOfLifeMapAssessment";
// Day 64 (Sasha 2026-05-07): QualityOfLifePriorities + QualityOfLifeGrowthRecipe
// imports retired — pages no longer routed (see route block below). Files
// preserved in src/pages/ as dead code.
import QolLayout from "./modules/quality-of-life-map/QolLayout";
import ZoneOfGeniusAssessmentLayout from "./modules/zone-of-genius/ZoneOfGeniusAssessmentLayout";
import Step1SelectTop10Talents from "./modules/zone-of-genius/Step1SelectTop10Talents";
import Step2SelectTop3CoreTalents from "./modules/zone-of-genius/Step2SelectTop3CoreTalents";
import Step3OrderTalents from "./modules/zone-of-genius/Step3OrderTalents";
import Step4GenerateSnapshot from "./modules/zone-of-genius/Step4GenerateSnapshot";
import ZoneOfGeniusEntry from "./modules/zone-of-genius/ZoneOfGeniusEntry";
import GeniusQuiz from "./modules/zone-of-genius/GeniusQuiz";

import AppleseedView from "./pages/AppleseedView";
import ExcaliburView from "./pages/ExcaliburView";
import ZoGPerspectiveView from "./pages/spaces/profile/ZoGPerspectiveView";
import NotFound from "./pages/NotFound";
import MissionLocked from "./pages/MissionLocked";
// Day 61 (Sasha 2026-05-04 17:30): MyResult.tsx is now a LEGACY page,
// kept alive ONLY to honor historical inbox links of the form
// /my-result?token=<access_token>. New deposit-slip emails (from
// save-zog-result post-Wave-2) point at /zone-of-genius?result=<token>
// instead — that's the canonical returning-user surface (same component
// as the live funnel, one render path, no drift). MyResult can be
// deleted once the historical-link tail decays (months out).
import MyResult from "./pages/MyResult";
import OnboardingPage from "./pages/OnboardingPage";
// Space pages for the Game Shell
import TransformationGrowthPaths from "./pages/spaces/transformation/GrowthPaths";
import PathSection from "./pages/spaces/transformation/PathSection";
import TransformationPracticeLibrary from "./pages/spaces/transformation/PracticeLibrary";
import TransformationPersonalityTests from "./pages/spaces/transformation/PersonalityTests";
import TransformationQolAssessment from "./pages/spaces/transformation/TransformationQolAssessment";
import TransformationQolResults from "./pages/spaces/transformation/TransformationQolResults";
import TransformationGeniusAssessment from "./pages/spaces/transformation/TransformationGeniusAssessment";
import EventDetail from "./pages/EventDetail";
import CreateEvent from "./pages/events/CreateEvent";
import MyRsvps from "./pages/events/MyRsvps";
import ManageCircle from "./pages/events/ManageCircle";
import MarkCame from "./pages/events/MarkCame";
import CommunityEvents from "./pages/CommunityEvents";
import Connections from "./pages/Connections";
import Messages from "./pages/Messages";
import Matchmaking from "./pages/Matchmaking";
import PeopleDirectory from "./pages/PeopleDirectory";
import MissionSelection from "./pages/MissionSelection";
import PublicProfile from "./pages/PublicProfile";
// Core Loop
// Mission Discovery — Day 66 wave M (Sasha 2026-05-16): Wizard
// retired from active code (component stays in tree as genealogy;
// /mission-discovery/wizard route now redirects to the landing).
import MissionDiscoveryLanding from "./modules/mission-discovery/MissionDiscoveryLanding";
// Asset Mapping
import AssetMappingLanding from "./modules/asset-mapping/AssetMappingLanding";
import AssetMappingWizard from "./modules/asset-mapping/AssetMappingWizard";
// Product Builder
import ProductBuilderLayout from "./modules/product-builder/ProductBuilderLayout";
import ProductBuilderEntry from "./modules/product-builder/ProductBuilderEntry";
import {
  DeepICPScreen,
  DeepPainScreen,
  DeepTPScreen,
  LandingPageScreen,
  BlueprintScreen,
  CTAScreen,
  PublishedScreen
} from "./modules/product-builder/steps";
import ProductBuilderPage from "./pages/ProductBuilderPage";
// Marketplace
import CreatorPage from "./pages/CreatorPage";
import PublicPageEditor from "./pages/PublicPageEditor";
// Profile page retired 2026-04-21 — its content now lives inside the unified
// Settings page (Profile tab) at /game/settings.
import ToolsRedirect from "./pages/ToolsRedirect";
import TestNavigation from "./pages/TestNavigation";
import BrowseGuides from "./pages/marketplace/BrowseGuides";
import MarketplaceProductPage from "./pages/marketplace/MarketplaceProductPage";
import MyGeniusBusinessPage from "./pages/spaces/MyGeniusBusinessPage";
import MyProductsPage from "./pages/spaces/MyProductsPage";
import BuildCanvasPage from "./pages/spaces/BuildCanvasPage";
import RefineBusinessPage from "./pages/spaces/RefineBusinessPage";
import ArtLayout from "./layouts/ArtLayout";
import ArtGallery from "./pages/art/ArtGallery";
import ArtPortfolio from "./pages/art/ArtPortfolio";
import Settings from "./pages/Settings";
import Transcriber from "./pages/Transcriber";
import { EquilibriumV2Page } from "./modules/equilibrium";
import MdlsPreview from "./pages/MdlsPreview";
import OnePager from "./pages/OnePager";
import LandingThesis from "./pages/LandingThesis";
import Monetization from "./pages/Monetization";
import Sohn from "./pages/Sohn";
import ArtPage from "./pages/game/ArtPiecePage";
import FounderMarketFit from "./pages/FounderMarketFit";
import TheOriginalsPage from "./pages/TheOriginalsPage";
import IntegralTheoryUpgrade1 from "./pages/IntegralTheoryUpgrade1";
import License from "./pages/License";
import Intros from "./pages/Intros";
import YouBeOriginal from "./pages/YouBeOriginal";
import Web3Commons from "./pages/Web3Commons";
import Founder from "./pages/Founder";
import AlexanderProfile from "./pages/AlexanderProfile";
// Unique Business Builder v2.0
import UniqueBusinessLayout from "./modules/unique-business-builder/UniqueBusinessLayout";
import CanvasOverviewScreen from "./modules/unique-business-builder/screens/CanvasOverviewScreen";
import GenericArtifactScreen from "./modules/unique-business-builder/screens/GenericArtifactScreen";
import CompoundScreen from "./modules/unique-business-builder/screens/CompoundScreen";
import UbbLandingPageScreen from "./modules/unique-business-builder/screens/LandingPageScreen";
import DossierScreen from "./modules/unique-business-builder/screens/DossierScreen";
import PublicDossier from "./pages/PublicDossier";
import PublicLandingPage from "./pages/PublicLandingPage";
import CommercialOS from "./pages/CommercialOS";
// AiOs module — Sasha's prompt library at /ai-os (imported from
// github.com/alexanderkonst/metaprompt and adapted to evolver patterns 2026-04-24).
// Day 53 evening (2026-04-27): retired AiOsAuthPage / AiOsProfilePage /
// AiOsAuthProvider — /ai-os is pure Holonic Commons, free for everyone,
// no profile, no sign-in. Components stay in source for archival and any
// future re-introduction; routes that referenced them now redirect home.
import AiOsPage from "./modules/ai-os/AiOsPage";
import AiOsPricingPage from "./modules/ai-os/pages/AiOsPricingPage";
import AiOsBenchmark from "./pages/AiOsBenchmark";
import { ELEMENT_ROUTE_LIST } from "@/data/elementRoutes";

const PageLoader = () => (
  <div className="h-screen flex items-center justify-center bg-[#0a0a1a]">
    <div className="animate-spin w-8 h-8 border-2 border-white/30 border-t-transparent rounded-full" />
  </div>
);

// Day 102 (Sasha 2026-06-14): clean-URL bridge for the static Blue Lotus
// microsite (public/karime/bluelotus). When the SPA fallback serves this app
// for /karime/bluelotus, bounce to the real static file so the clean URL works
// even where host _redirects directory rules are not honored.
// Row 9, judge 2026-12-21: the static /ai page is English only. /ru/ai and /es/ai pass the language on, and the page
// says in that language that it is in English for now (honest redirect, public/ai/index.html #lang-note).
function aiLandingUrl() {
  const lng = initialLocaleScope?.lng;
  return lng && lng !== "en" ? `/ai/index.html?lang=${lng}` : "/ai/index.html";
}

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}

// Space pages - renamed: GROW, LEARN, MEET, COLLABORATE, BUILD, OFFER
const GrowSpace = lazy(() => import("./pages/spaces/ProfileSpace")); // was Profile
const LearnSpace = lazy(() => import("./pages/spaces/TransformationSpace")); // was Transformation
const SkillTreesPage = lazy(() => import("./pages/SkillTrees")); // /game/learn/skill-trees — the five trees and the course shifts on them, public
const CourseStorePage = lazy(() => import("./pages/spaces/CourseStorePage")); // /game/learn/courses — the educational app store (#524), public
const ElementsModel = lazy(() => import("./pages/spaces/transformation/Elements")); // /game/learn/elements — the five elements in 3D (C1)
const InfographicBook = lazy(() => import("./pages/spaces/transformation/InfographicBook")); // /game/learn/book: Book of Infographics reader (C4), public
const BookWizard = lazy(() => import("./pages/book/BookWizard")); // /book/wizard: read-only holon navigator of the Book (#646, W3); unlinked, reached by address
const CourseSales = lazy(() => import("./pages/CourseSales")); // /academy/:slug — one sales page per course (Sasha 2026-10-30)
const MeetSpace = lazy(() => import("./pages/spaces/EventsSpace")); // was Events
const CollaborateSpace = lazy(() => import("./pages/spaces/TeamsSpace")); // was Teams/Discover
const TownHallSpace = lazy(() => import("./pages/spaces/CoopSpace")); // Town Hall v0 (WP-12)
const TownHallPage = lazy(() => import("./pages/TownHall")); // Row 32 slice 3: the open Town Hall and its empty Hall of Fame
const MarketplaceSpace = lazy(() => import("./pages/spaces/MarketplaceSpace")); // OFFER
const ShopHall = lazy(() => import("./pages/shop/ShopHall")); // the Shop: the hall of shops (roadmap row 8)
const ShopOpen = lazy(() => import("./pages/shop/ShopOpen")); // «Open my shop»: the owner's page with the price dropdown
const QualityOfLifeMapResults = lazy(() => import("./pages/QualityOfLifeMapResults"));
const AdminGeniusOffers = lazy(() => import("./pages/AdminGeniusOffers"));
const HolonicModulesPage = lazy(() => import("./pages/HolonicModulesPage"));

const queryClient = new QueryClient();

/**
 * White-label skin-scope detection (2026-05-18, Sasha).
 *
 * Evaluated ONCE at module load from the initial URL. When the URL
 * matches a registered skin prefix, React Router's `basename` is set
 * to that prefix so the entire existing route tree resolves
 * transparently under it — `<Link to="/zone-of-genius">` becomes
 * `/<prefix>/zone-of-genius`, `useLocation().pathname` returns the
 * post-strip path. Zero route duplication. The `data-skin` attribute
 * is set synchronously here so the first paint already lands in the
 * skin's register (no Aurora flash). The matching ScopeLock then
 * takes over via React state.
 *
 * Day 84 (Sasha 2026-05-25): generalized from /ns-only to a prefix
 * table so additional community skins can be added by one row.
 *
 * Day 91 (Sasha 2026-06-09): the table + detection moved to
 * `src/lib/skinScope.ts` so GameShellV2 can key demo-only behavior
 * (full rail for guests) on ROUTE SCOPE instead of skin value — a
 * user who merely persisted the Aurum dark theme must not inherit
 * demo-surface gating. This file just re-exports the scope flags.
 */
const activeSkinScope = initialSkinScope;
const skinBasename = activeSkinScope?.prefix;
// Compose the locale prefix (/ru, /es) with the skin-scope prefix so the router
// resolves /ru/aurum/… transparently. English carries no prefix.
const localeBasename = initialLocaleScope?.prefix ?? "";
const routerBasename = `${localeBasename}${skinBasename ?? ""}` || undefined;
const isNSScope = activeSkinScope?.skin === "network-school";
const isDaouniverseScope = activeSkinScope?.skin === "daouniverse";
const isPlanetirScope = activeSkinScope?.skin === "planetir";
const isAurumScope = activeSkinScope?.skin === "aurum";
const isTechstarsScope = activeSkinScope?.skin === "techstars";
if (typeof document !== "undefined" && activeSkinScope) {
  document.documentElement.setAttribute("data-skin", activeSkinScope.skin);
}

const TitleManager = () => {
  const location = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    // Day 53 (Sasha 2026-04-27): drop the " | suffix" when getPageTitle
    // returns "" (root + unmapped routes). Old behavior appended "| Home"
    // / "| Explore" which read as confusing leftover boilerplate in tabs.
    // Row 8d (judge, 2026-12-26): the Village map and its rooms wear one tab title, «… · FindYourTopTalent»,
    // the one Village.tsx sets on a direct load; a tap from the map to a room must not swap it for the generic one.
    const villageRoom = location.pathname.replace(/\/$/, "").match(/^\/village(?:\/([^/]+))?$/);
    if (villageRoom && (!villageRoom[1] || getVillagePlace(villageRoom[1]))) {
      document.title = String(t("village.tabTitle", { defaultValue: "The Digital Village · FindYourTopTalent" }));
      return;
    }
    // Row 35 (judge, 2026-12-27): the chest wears the same «… · FindYourTopTalent» tab title as the village.
    if (location.pathname.replace(/\/$/, "") === "/game/chest") {
      document.title = chestTabTitle(i18n.language);
      return;
    }
    const sectionTitle = getPageTitle(location.pathname, (key) => String(t(key)));
    document.title = sectionTitle
      ? `Find Your Top Talent | ${sectionTitle}`
      : "Find Your Top Talent";
  }, [location.pathname, i18n.language, t]);

  return null;
};

/**
 * SmartShellLayout — Day 87 (Sasha 2026-05-29). The single layout route
 * that hoists the persistent GameShellV2 out of per-page wrappers.
 *
 * Wraps the ENTIRE route list (routes themselves are left byte-for-byte
 * unchanged — no reordering, no auth-wrapper moves). For in-shell paths
 * it renders one persistent GameShellV2 around <Outlet/>; for everything
 * else it renders a bare <Outlet/>. Because the shell instance sits at a
 * stable tree position for all in-shell paths, navigating among them
 * preserves the shell (and its Mux video, profile fetch, rail state)
 * instead of rebuilding it — the core win of the refactor.
 *
 * Shell-vs-no-shell + hideLogo are decided by `src/lib/shellRoutes.ts`,
 * a classifier verified against every route. Pages that still wrap their
 * own <GameShellV2> render correctly meanwhile: the inner shell detects
 * the nesting and no-ops (see ShellNestingContext in GameShellV2). Those
 * inner wrappers get stripped in follow-up commits; nothing breaks in
 * between.
 */
const SmartShellLayout = () => {
  const location = useLocation();
  if (pathUsesLayoutShell(location.pathname)) {
    return (
      // Day 124 (Sasha 2026-07-14): homepage opens with pane 1 (SpacesRail)
      // minimized by default — first impression stays focused on pane 3
      // content. Only governs the shell's initial mount (GameShellV2 is a
      // single persistent instance across in-shell routes), so this does
      // not force minimization when navigating to "/" from elsewhere in
      // the same session, and other routes' defaults are untouched.
      <GameShellV2 hideLogo={pathHidesLogo(location.pathname)} defaultRailMinimized={location.pathname === "/journey"}>
        <Outlet />
      </GameShellV2>
    );
  }
  return <Outlet />;
};

// Day 53 night iter 2 (Sasha 2026-04-27): UBD/UBL → dossier/page rename.
// These two micro-redirects preserve any previously shared URLs.
// `replace` so the user's history shows the new URL, not the old.
const UbdRedirect = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/dossier/${slug ?? ""}`} replace />;
};
const UblRedirect = () => {
  const { slugWithVersion } = useParams<{ slugWithVersion: string }>();
  return <Navigate to={`/page/${slugWithVersion ?? ""}`} replace />;
};

const LegacyPublicProfileRedirect = () => {
  const { username } = useParams<{ username: string }>();
  return <Navigate to={`/${username ?? ""}`} replace />;
};

// WP-7: old URLs into the Top Talent test land on the one public door,
// /zone-of-genius/entry, keeping ?query and #hash (see lib/shellRoutes.ts).
const ZogEntryRedirect = () => {
  const location = useLocation();
  return <Navigate to={zogEntryRedirectTarget(location.pathname, location.search, location.hash) ?? ZOG_ENTRY_PATH} replace />;
};

/**
 * /:username — a public profile inside the shell. A root slug that is no username is a 404, and
 * the 404 is the one template without the game shell (issue #270): the shell is hidden (not
 * unmounted, so the profile page keeps its state) while PublicProfile reports a missing page.
 */
const PublicProfileRoute = () => {
  const [missing, setMissing] = useState(false);
  return (
    <>
      <div hidden={missing} style={{ display: missing ? "none" : "contents" }}>
        <GameShellV2 spaceOverride="grow" defaultRailMinimized defaultSectionsPanelClosed>
          <PublicProfile onMissing={setMissing} />
        </GameShellV2>
      </div>
      {missing ? <NotFound /> : null}
    </>
  );
};

const GlobalChrome = () => {
  const location = useLocation();
  useGameOpen(); // return metric (#287): game_open, once per local day per device
  const isHeroQuiz = location.pathname === "/hero";
  // Day 124: /you ships its own header with an in-page language switcher
  // (matching the page's dark/cream register), same reasoning as SiteLogo's
  // /you suppression above — the global fixed top-right pill would collide
  // with the page's own "BOOK THE SESSION" header CTA in the same corner.
  const isYouPage = location.pathname === "/you";
  // Day 127: the founder profile is a self-contained dark composition (mythic
  // minimalism) — the light EN switcher pill is a foreign object there.
  // SiteLogo suppresses itself via its own hidden-paths list.
  const isAlexanderPage =
    location.pathname === "/sasha" ||
    location.pathname === "/alexander" ||
    location.pathname === "/aleksandr";
  // This personal introduction is intentionally English-only and owns its header.
  const isKarimeIntroduction = location.pathname === "/karima" || location.pathname.startsWith("/karima/v");
  // Day 137: the quiz corridor is fully localized (EN/RU/ES), so cold traffic
  // needs the switcher there — it is the entry point, not a sub-page.
  // Day 150: show it on the quiz for signed-in visitors too (`always`), not just
  // guests — language choice matters most on this cold entry, and it kept
  // vanishing for logged-in testers.
  const isQuiz = /\/quiz(2)?(\/|$)/.test(location.pathname);
  // #460: inside the game (village and /game/*; the router basename already strips /ru, /es and skins)
  // the chip's accessible name carries its visible code. The title screen at `/` is left as it was.
  const isInGame = /^\/(village|game)(\/|$)/.test(location.pathname);
  const isRite = location.pathname.startsWith("/rite/");

  return (
    <>
      {!isRite && <SiteLogo />}
      {!isHeroQuiz && !isYouPage && !isAlexanderPage && !isKarimeIntroduction && !isRite && <GlobalLanguageSwitcher always={isQuiz || isInGame} inGame={isInGame} />}

      <TitleManager />
      <ScrollRestoration />
      {!isHeroQuiz && <PreviewBanner />}
      <LunarWorldCache />
      {/* Village-as-dashboard step 1: M / Esc return to the village from any game screen. */}
      <ReturnToVillageKeys />
      {!isHeroQuiz && <MusicPlayer />}
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <SkinProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {/* AnimatedBackground removed for minimal SaaS design */}
        <CustomCursor />
        <BrowserRouter basename={routerBasename}>
          {isNSScope && <NSScopeLock />}
          {isDaouniverseScope && <DaouniverseScopeLock />}
          {isPlanetirScope && <PlanetirScopeLock />}
          {isAurumScope && <AurumScopeLock />}
          {isTechstarsScope && <TechstarsScopeLock />}
          <GlobalChrome />
          <ChatLauncher />
          <EntryPathProvider>
          <CelebrationModalListener />
          <SoundCloudPlayerProvider>
          <ErrorBoundary>
            <Suspense fallback={<PageLoader />}>
              <PageTransition>
                <Routes>
                  {/* Day 87 (Sasha 2026-05-29): single layout route hoists the
                      persistent shell. SmartShellLayout renders GameShellV2 once
                      for in-shell paths (per src/lib/shellRoutes.ts) and a bare
                      <Outlet/> otherwise. Routes below are UNCHANGED — same
                      paths, same auth wrappers, same order — only the shell is
                      lifted out of per-page mounts so it persists across nav. */}
                  <Route element={<SmartShellLayout />}>
                  {/* ══════ PUBLIC ROUTES (no login required) ══════ */}
                  {/* Issue #127 (Sasha 2026-10-27): THE GAME OF BEING ME title screen is
                      now the homepage. The previous homepage (JourneyPage) stays
                      reachable at /journey (and still at /game/journey). */}
                  <Route path="/" element={<RootRoute />} />
                  {/* Issue #135 (Sasha 2026-10-27): public Investor Room, information
                      ABOUT the Digital Village. Not a door into it: «Play the game»
                      leads back to the title screen at `/`. */}
                  <Route path="/investor" element={<InvestorRoom />} />
                  <Route path="/preview/testimonials" element={<TestimonialsPreview />} />
                  <Route path="/journey" element={<JourneyPage />} />
                  {/* Day 138 (Sasha 2026-07-29): /home carries the approved
                      truth-landing copy — see HomeV2Page.tsx for context. */}
                  <Route path="/home" element={<HomeV2Page />} />
                  {/* Day 137 (Sasha 2026-07-28): review-only surface, not the
                      live homepage — see HomeLandingPage.tsx for context. */}
                  <Route path="/home2" element={<HomeLandingPage />} />
                  <Route path="/hero" element={<HeroQuiz />} />
                  <Route path="/build/cockpit" element={<CockpitLanding />} />
                  {/* Issue #489: public Sovereign Founder Collective landing (copy v2), no auth, no shell. */}
                  <Route path="/collective" element={<CollectiveLanding />} />
                  {/* «In one sentence» pair (2026-12-30): A /uniqueness (the Grail) before B /unique-business (Excalibur). */}
                  <Route path="/uniqueness" element={<UniquenessLanding />} />
                  <Route path="/unique-business" element={<UniqueBusinessLanding />} />
                  {/* Row 8c slice 1: the five short element addresses, redirects only. The old routes stay. */}
                  {ELEMENT_ROUTE_LIST.map((r) => (
                    <Route key={r.path} path={r.path} element={<Navigate to={r.to} replace />} />
                  ))}
                  {/* Issue #663: public static Etalon page, English only, no auth/DB/AI, no shell. */}
                  <Route path="/etalon" element={<EtalonPage />} />
                  <Route path="/console/preview" element={<ConsolePreview />} />
                  {/* Issue #714 (Phase A, no DB): Lead, the read-only module forum, then the six facet
                      pages. Static paths are registered before the :facet param; unknown facet → /etalon. */}
                  <Route path="/etalon/lead" element={<EtalonLeadPage />} />
                  <Route path="/forum" element={<EtalonForumIndex />} />
                  <Route path="/etalon/forum" element={<EtalonForumIndex />} />
                  <Route path="/etalon/forum/:board" element={<EtalonForumBoard />} />
                  <Route path="/etalon/forum/:board/:thread" element={<EtalonForumThread />} />
                  <Route path="/etalon/:facet" element={<EtalonFacetPage />} />
                  {/* Sasha 2026-12-17: mandala navigation v0, reads /holomaps.json. Unlisted. */}
                  <Route path="/holomaps" element={<HolomapView />} />
                  <Route path="/essays/living-blockchain" element={<EssayLivingBlockchain />} />
                  {/* Row 9 slice 3 (Sasha's D4-D6, 2026-12-20): one /ai landing, the static public/ai/index.html (Hark
                      register). Production rewrites /ai to it; this route covers in-app navigation and dev. */}
                  <Route path="/ai" element={<ExternalRedirect to={aiLandingUrl()} />} />
                  {/* Sasha 2026-12-09: /metaetalon is an alias of /etalon. */}
                  <Route path="/metaetalon" element={<Navigate to="/etalon" replace />} />
                  <Route path="/meta-etalon" element={<Navigate to="/etalon" replace />} />
                  {/* Cockpit dashboard: any signed-in user. Founder-only data (the owner's
                      CRM/pulse snapshots, offers, AI lenses) is gated inside the page;
                      the offers board below stays admin-only. */}
                  <Route path="/build/cockpit/dashboard" element={<RequireAuth><CockpitDashboard /></RequireAuth>} />
                  <Route path="/build/cockpit/offers" element={<RequireAdmin><CockpitOffersBoard /></RequireAdmin>} />
                  <Route path="/cockpit" element={<Navigate to="/build/cockpit" replace />} />
                  <Route path="/cockpit/dashboard" element={<Navigate to="/build/cockpit/dashboard" replace />} />
                  <Route path="/game/cockpit" element={<Navigate to="/build/cockpit/dashboard" replace />} />
                  <Route path="/proposalforwegoodovahere" element={<ProposalForWeGoodOvaHere />} />
                  <Route path="/zone-of-genius" element={<ZogEntryRedirect />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  <Route path="/auth/reset-password" element={<ResetPassword />} />
                  <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
                  {/* /reveal — legacy redirect kept so any old shared
                      links resolve home. The PDF download + the in-app
                      Top Talent overview ARE the reveal — no need for
                      a duplicate public page (Sasha 2026-04-26). */}
                  <Route path="/reveal" element={<Navigate to="/" replace />} />
                  <Route path="/reveal/:slug" element={<Navigate to="/" replace />} />
                  {/* Day 61 (Sasha 2026-05-04): /my-result is LEGACY —
                      preserved for historical inbox links carrying
                      ?token=<access_token>. New emails (post-Wave-2)
                      use /zone-of-genius?result=<token> instead. */}
                  <Route path="/my-result" element={<MyResult />} />
                  {/* Day 47 late pass (Sasha): /integral_theory_upgrade1 renamed to /27.
                      Old path kept as redirect so any shared links stay alive. */}
                  <Route path="/27" element={<IntegralTheoryUpgrade1 />} />
                  <Route path="/integral_theory_upgrade1" element={<Navigate to="/27" replace />} />
                  {/* Commercial License page (Sasha 2026-10-14, IP map v0) —
                      public, EN + RU with in-page language toggle. */}
                  <Route path="/license" element={<License />} />
                  <Route path="/intros" element={<Intros />} />
                  <Route path="/profile/:userId" element={<PublicProfile />} />
                  {/* Issue #417: the standard resident profile for a username whose root slug is a static
                      page (/sasha). The People Directory links here so the card gets the Write button. */}
                  <Route path="/profile/u/:username" element={<PublicProfileRoute />} />
                  <Route path="/u/:username" element={<LegacyPublicProfileRedirect />} />
                  <Route path="/p/:slug" element={<CreatorPage />} />
                  <Route path="/mp/:slug" element={<MarketplaceProductPage />} />
                  {/* Day 53 night iter 2 (Sasha 2026-04-27): UBD/UBL acronyms
                      retired in favor of plain-English slugs that decode
                      at sight. New canonical:
                        /dossier/{slug}             — published dossier
                        /page/{slug}-v{n}           — published landing page
                      Old /ubd/* and /ubl/* preserved as redirects so any
                      previously shared URLs still resolve. */}
                  <Route path="/dossier/:slug" element={<PublicDossier />} />
                  <Route path="/page/:slugWithVersion" element={<PublicLandingPage />} />
                  {/* Legacy redirects — preserve old shared URLs */}
                  <Route path="/ubd/:slug" element={<UbdRedirect />} />
                  <Route path="/ubl/:slugWithVersion" element={<UblRedirect />} />
                  {/* AI OS — canonical prompt suite. Day 51 (Sasha 2026-04-24):
                      renamed /codex → /ai-os to align with the AI OS brand
                      (perpendicular to the AI-model race; OS+Apps for AI).
                      Old /codex and /prompt paths redirect for any links
                      already in the wild (DMs, screenshots, prior deploys). */}
                  {/* Day 53 evening (Sasha 2026-04-27): /ai-os goes pure
                      Holonic Commons — free, no profile, no sign-in. The
                      AiOsAuthProvider wrapper retired from /ai-os, /ai-os/pricing,
                      /ai-os/benchmark since the page no longer reads `useAiOsAuth`.
                      /ai-os/auth and /ai-os/profile redirect home to defang any
                      stale links. /ai-os/pricing kept for the Holonic Commons
                      tip / patronage flow (no auth needed).  */}
                  <Route path="/ai-os" element={<GameShellV2><AiOsPage /></GameShellV2>} />
                  <Route path="/game/your-ai" element={<JourneyPage showQuestBoard />} />
                  {/* Mini-training 1 (issue #392): route only, linked from nowhere public (not in the sitemap or any nav) until announced. */}
                  <Route path="/mini-trainings/ai-as-a-mirror" element={<GameShellV2><MiniTrainingMirror /></GameShellV2>} />
                  {/* Mini-training 2: route only; the one link to it is the «Next» line at the end of mini-training 1. */}
                  <Route path="/mini-trainings/ai-that-knows-you" element={<GameShellV2><MiniTrainingKnowsYou /></GameShellV2>} />
                  <Route path="/ai-os/auth" element={<Navigate to="/ai-os" replace />} />
                  {/* Day 54+ (Sasha 2026-04-28): /ai-os/pricing renamed to
                      /ai-os/work-with-us. The page no longer leads with
                      "pricing" framing — it's now the partnership invite
                      surface. Old URL preserved as redirect for inbound
                      links / shares already in the wild. hideLogo=true on
                      the new route because the merkaba sits inside the
                      hero now (one logo per page, not two — Sasha's call). */}
                  <Route path="/ai-os/work-with-us" element={<GameShellV2 hideLogo><AiOsPricingPage /></GameShellV2>} />
                  <Route path="/ai-os/pricing" element={<Navigate to="/ai-os/work-with-us" replace />} />
                  <Route path="/ai-os/profile" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/ai-os/benchmark" element={<GameShellV2><AiOsBenchmark /></GameShellV2>} />
                  {/* Day 54 (Sasha 2026-04-28): per-suite sub-routes. Each renders
                      AiOsPage with focusCategory set so only the matching suite's
                      prompts appear. URL "vibe-code" maps to internal category id
                      "deployment" — slug renamed for resonance, internal id stable. */}
                  <Route path="/ai-os/clarity" element={<GameShellV2><AiOsPage focusCategory="clarity" /></GameShellV2>} />
                  <Route path="/ai-os/iteration" element={<GameShellV2><AiOsPage focusCategory="iteration" /></GameShellV2>} />
                  <Route path="/ai-os/vibe-code" element={<GameShellV2><AiOsPage focusCategory="deployment" /></GameShellV2>} />
                  <Route path="/ai-os/design" element={<GameShellV2><AiOsPage focusCategory="design" /></GameShellV2>} />
                  {/* /ai-os/suites is the SectionsPanel parent path for the Suites
                      group — clicks toggle expand/collapse so this route is rarely
                      hit, but if a user types it directly we redirect to /ai-os
                      rather than 404. */}
                  <Route path="/ai-os/suites" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/codex" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/codex/auth" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/codex/pricing" element={<Navigate to="/ai-os/work-with-us" replace />} />
                  <Route path="/codex/profile" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/prompt" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/prompt/auth" element={<Navigate to="/ai-os" replace />} />
                  <Route path="/prompt/pricing" element={<Navigate to="/ai-os/work-with-us" replace />} />
                  <Route path="/prompt/profile" element={<Navigate to="/ai-os" replace />} />

                  {/* Activations — public marketing routes (Day 51, Sasha 2026-04-25).
                      /activations              → index (live entries from src/data/activations.ts)
                      /activations/<slug>       → per-workshop landing + Stripe checkout
                      /activations/<slug>/access → post-purchase YouTube access page */}
                  <Route path="/activations" element={<ActivationsIndex />} />
                  <Route path="/activations/:slug" element={<ActivationLandingPage />} />
                  <Route path="/activations/:slug/access" element={<ActivationAccessPage />} />

                  {/* ══════ PROTECTED ROUTES (login required) ══════ */}
                  {/* Day 47 (Sasha): /ignite is now public — the ZoG result CTA lands
                      here directly. Auth at the pricing step was redundant funnel friction. */}
                  <Route path="/ignite" element={<IgniteSession />} />
                  {/* Oct 23 (Sasha): Mastermind lives in the BUILD space so the rail + pane 2
                      render. /mastermind stays alive for old email/Luma links. */}
                  {/* 2026-11-24 (Sasha): the Mastermind is now FMF. /build/fmf is canonical;
                      /build/mastermind, /mastermind and /fmf stay alive as redirects. */}
                  <Route path="/build/fmf" element={<Mastermind />} />
                  <Route path="/build/mastermind" element={<Navigate to="/build/fmf" replace />} />
                  <Route path="/mastermind" element={<Navigate to="/build/fmf" replace />} />
                  <Route path="/fmf" element={<Navigate to="/build/fmf" replace />} />
                  <Route path="/products" element={<ProductsPage />} />
                  {/* Day 130: Client Evolution Portal (Practitioner Node) landing — public. */}
                  <Route path="/products/evolution-portal" element={<EvolutionPortal />} />
                  {/* Personalized proposal for Karime — private, noindex, kept out of the
                      sitemap generator's explicit allowlist. */}
                  <Route path="/products/evolution-portal/karime" element={<EvolutionPortalKarime />} />
                  <Route path="/products/evolution-protocol" element={<Navigate to="/products/evolution-portal" replace />} />
                  <Route path="/product/evolution-portal" element={<Navigate to="/products/evolution-portal" replace />} />
                  {/* 2026-11-24 (Sasha): BUILT is now PMF. /products/built and /products/build redirect. */}
                  <Route path="/products/pmf" element={<BuildContainer />} />
                  <Route path="/products/built" element={<Navigate to="/products/pmf" replace />} />
                  <Route path="/products/crossing" element={<TheCrossing />} />
                  <Route path="/products/vector" element={<TheVector />} />
                  <Route path="/products/founder-read" element={<FounderRead />} />
                  <Route path="/products/pmf-core" element={<PmfCore />} />
                  <Route path="/communities" element={<CommunityWebinar />} />
                  <Route path="/products/build" element={<Navigate to="/products/pmf" replace />} />
                  {/* Day 133: plain-language data promise + legal companions. */}
                  <Route path="/data" element={<YourDataPlainly />} />
                  <Route path="/privacy" element={<PrivacyPolicy />} />
                  {/* Issue #383: partner intake. Deliberately not linked from any screen until Sasha says publish. */}
                  <Route path="/bring-your-module" element={<BringYourModule />} />
                  <Route path="/terms" element={<TermsOfService />} />
                  {/* Day 80 Wave 2.4 (Sasha 2026-05-22): $37 Top Talent
                      Activation as its own clean landing — extracted
                      from AppleseedDisplay's Option-2 card so the
                      JOURNEY 1.5 sidequest row has somewhere focused
                      to land (no $555 funnel surrounding it). */}
                  <Route path="/activate-top-talent" element={<ActivateTopTalent />} />
                  {/* Day 58 (Sasha 2026-05-02 evening): /activate/welcome
                      eradicated as a standalone surface. The activation
                      home now lives at /game/me/zone-of-genius/start-here
                      (in-shell, returnable). The route stays as a
                      redirect for any inbound traffic (Stripe redirect
                      URL, old bookmarks, the coupon nav). After the
                      Stripe payment-link redirect target is updated in
                      the Stripe dashboard, this route can be deleted. */}
                  <Route path="/activate/welcome" element={<Navigate to="/game/me/zone-of-genius/start-here" replace />} />
                  <Route path="/activate" element={<Navigate to="/game/me/zone-of-genius/start-here" replace />} />
                  <Route path="/library" element={<Library />} />
                  <Route path="/library/:stepId" element={<Library />} />
                  {/* Issue #270: /grow alone is the Academy index. The course pages below stay
                      under /grow/*; this exact path used to fall to /:username and 404. */}
                  <Route path="/grow" element={<Navigate to="/game/learn" replace />} />
                  {/* Issue #270: guessed and old mission URLs show a locked door (like
                      /village/house) instead of a 404. Public, no auth, no shell. */}
                  <Route path="/zone-of-genius/mission" element={<MissionLocked />} />
                  <Route path="/mission" element={<MissionLocked />} />
                  <Route path="/discover-mission" element={<MissionLocked />} />
                  {/* Free entry course — public, no auth. GROW space (shell supplied by SmartShellLayout). */}
                  <Route path="/grow/activate-your-dormant-potential" element={<ActivateYourDormantPotential />} />
                  <Route path="/grow/consciousness-meets-science" element={<ConsciousnessMeetsScience />} />
                  <Route path="/grow/nature" element={<Nature />} />
                  {/* Advanced micro-course built on /27; unlocks after Integral Mystery School (label only). Sasha 2026-10-30. */}
                  <Route path="/grow/activation-of-inner-vision" element={<ActivationOfInnerVision />} />
                  {/* Mini-training of Integral Mystery School L2 (Training 2), from Sasha's workshop. 2026-12-11. */}
                  <Route path="/grow/inspirited-leadership" element={<InspiritedLeadership />} />
                  {/* Mini-training of Founder Academy L1 (Training 3), renamed from the Zone of Genius recording. Row 36a, 2026-12-28. */}
                  <Route path="/grow/uniqueness" element={<Uniqueness />} />
                  {/* Course sales pages, one shared template (src/components/CourseSalesPage.tsx). Sasha 2026-10-30. */}
                  <Route path="/academy/:slug" element={<CourseSales />} />
                  <Route path="/contact" element={<RequireAuth><ContactNew /></RequireAuth>} />
                  <Route path="/feedback" element={<RequireAuth><FeedbackPage /></RequireAuth>} />
                  <Route path="/tools" element={<RequireAuth><ToolsRedirect /></RequireAuth>} />

                  <Route path="/start" element={<RequireAuth><OnboardingPage /></RequireAuth>} />
                  <Route path="/profile" element={<Navigate to="/game/me" replace />} />
                  {/* Legacy /settings now redirects into the unified Settings page (Profile tab). */}
                  <Route path="/settings" element={<Navigate to="/game/settings?tab=profile" replace />} />
                  {/* Day 47 late pass (Sasha): Settings is now public.
                      The Settings button in the rail is visible on the landing
                      page, and routing guests to /auth was breaking the funnel.
                      The Settings page itself handles guest state gracefully. */}
                  <Route path="/game/settings" element={<Settings />} />
                  <Route path="/marketplace" element={<Navigate to="/game/marketplace" replace />} />
                  <Route path="/marketplace/browse" element={<Navigate to="/game/marketplace/browse" replace />} />
                  <Route path="/marketplace/create-page" element={<RequireAuth><PublicPageEditor /></RequireAuth>} />
                  <Route path="/ai-upgrade" element={<RequireAuth><AIUpgrade /></RequireAuth>} />
                  <Route path="/destiny" element={<Destiny />} />
                  <Route path="/mens-circle" element={<RequireAuth><MensCircle /></RequireAuth>} />
                  <Route path="/mens-circle/thank-you" element={<RequireAuth><MensCircleThankYou /></RequireAuth>} />
                  <Route path="/genius-offer" element={<ZogEntryRedirect />} />
                  {/* Day 47 late pass (Sasha): /quiz is now public. It's the
                      secondary CTA from the ZoG result ("See exactly why this
                      hasn't turned into income") — auth before that is pure friction.
                      July 28, 2026: moved from /quiz to /quiz2 — /quiz now hosts
                      the new Transition Quiz (transition-quiz module) below.
                      GeniusQuiz itself, its i18n keys, and its data/persistence
                      are untouched, only the path moved. */}
                  <Route path="/quiz2" element={<GeniusQuiz />} />
                  {/* The Transition Quiz — "Where Are You" — public, no auth.
                      Spec: docs/specs/quiz/quiz_product_spec.md. Phase 2,
                      July 28, 2026. */}
                  <Route path="/quiz" element={<TransitionQuizPage />} />
                  {/* Quiz v2.1 (2026-07-29): ownable-result permalink. Standalone,
                      no auth, noindex — same posture as /quiz itself, just keyed
                      to one saved row via get-quiz-result instead of live state. */}
                  <Route path="/quiz/r/:id" element={<TransitionQuizResultPage />} />
                  <Route path="/genius-offer-intake" element={<RequireAuth><GeniusOfferIntake /></RequireAuth>} />
                  <Route path="/admin/genius-offers" element={<RequireAuth><AdminGeniusOffers /></RequireAuth>} />
                  <Route path="/genius-admin" element={<RequireAuth><AdminGeniusOffers /></RequireAuth>} />
                  <Route path="/admin/mission-participants" element={<RequireAuth><AdminMissionParticipants /></RequireAuth>} />
                  <Route path="/admin/mission-sync" element={<RequireAuth><AdminMissionSync /></RequireAuth>} />
                  <Route path="/admin/content" element={<RequireAuth><AdminContentManager /></RequireAuth>} />
                  <Route path="/admin/return-report" element={<RequireAuth><ReturnReportPage /></RequireAuth>} />
                  <Route path="/admin/excalibur-readiness" element={<ExcaliburReadinessAdmin />} />
                  <Route path="/admin" element={<AdminPage />} />
                  <Route path="/admin/dashboard" element={<Navigate to="/admin" replace />} />
                  <Route path="/admin/grants" element={<Navigate to="/admin" replace />} />
                  <Route path="/founders" element={<FoundersIndex />} />
                  <Route path="/founders/:slug" element={<FounderDetail />} />
                  <Route path="/sandra" element={<RequireAuth><SandraIgnition /></RequireAuth>} />
                  <Route path="/sergey" element={<RequireAuth><SergeyIgnition /></RequireAuth>} />
                  <Route path="/oyi" element={<RequireAuth><OyiIgnition /></RequireAuth>} />
                  <Route path="/intelligences" element={<RequireAuth><MultipleIntelligences /></RequireAuth>} />
                  <Route path="/genius-layer-matching" element={<RequireAuth><GeniusLayerMatching /></RequireAuth>} />
                  {/* Game Routes */}
                  {/* /game is retired — always redirect to /game/journey (or just `/` landing) */}
                  <Route path="/game" element={<Navigate to="/game/journey" replace />} />
                  {/* Issue #250: where sign-in lands, the player's next move (src/pages/NextStep.tsx). */}
                  <Route path={NEXT_STEP_PATH} element={<NextStep />} />
                  {/* WP-11: the one Quest Board is /game/journey; the old next-move links keep working. */}
                  <Route path="/game/next-move" element={<Navigate to="/game/journey" replace />} />
                  <Route path="/game/next-move/*" element={<Navigate to="/game/journey" replace />} />
                  <Route path="/game/next-move-v2" element={<Navigate to="/game/journey" replace />} />
                  {/* ME Space (was Grow, was Profile) */}
                  {/* Day 47 late pass (Sasha): /game/me is now a single-focus
                      Top Talent view. No welcome landing page — users arrive
                      here post-auth (via magic link from save-result email)
                      and see their fuller Top Talent profile directly. */}
                  <Route path="/game/me" element={<Navigate to="/game/me/zone-of-genius" replace />} />
                  <Route path="/game/me/overview" element={<MeGate><ProfileOverview /></MeGate>} />
                  <Route path="/game/me/profile" element={<MeGate><ProfileSpaceHome /></MeGate>} />
                  {/* Legacy ME-space Profile Settings now redirects to the unified Settings. */}
                  <Route path="/game/me/settings" element={<Navigate to="/game/settings?tab=profile" replace />} />
                  <Route path="/game/me/mission" element={<MeGate><ProfileMissionSection /></MeGate>} />
                  <Route path="/game/me/assets" element={<MeGate><ProfileAssetsSection /></MeGate>} />
                  <Route path="/game/me/genius-business" element={<MeGate><GeniusBusiness /></MeGate>} />
                  <Route path="/game/me/genius-business/audience" element={<MeGate><GeniusBusinessAudience /></MeGate>} />
                  <Route path="/game/me/genius-business/promise" element={<MeGate><GeniusBusinessPromise /></MeGate>} />
                  <Route path="/game/me/genius-business/channels" element={<MeGate><GeniusBusinessChannels /></MeGate>} />
                  <Route path="/game/me/genius-business/vision" element={<MeGate><GeniusBusinessVision /></MeGate>} />
                  {/* Day 95 (Sasha 2026-06-13): deeper Top Talent view is
                      the paid $37 product. MeGate ensures auth; the inner
                      RequireDeeperAccess enforces the paywall (unactivated
                      authed users → /activate-top-talent) and completes
                      activation on post-payment / coupon arrival. The
                      first-level reveal (/zone-of-genius) stays free. */}
                  <Route path="/game/me/zone-of-genius" element={<MeGate><RequireDeeperAccess><ZoneOfGeniusOverview /></RequireDeeperAccess></MeGate>} />
                  <Route path="/game/me/zone-of-genius/:perspectiveId" element={<MeGate><RequireDeeperAccess><ZoGPerspectiveView /></RequireDeeperAccess></MeGate>} />
                  <Route path="/game/me/canvas" element={<MeGate><CanvasOverviewPage /></MeGate>} />
                  <Route path="/game/me/art" element={<MeGate><ArtPage /></MeGate>} />
                  {/* Legacy redirects */}
                  <Route path="/game/profile" element={<Navigate to="/game/me" replace />} />
                  <Route path="/game/profile/*" element={<Navigate to="/game/me" replace />} />
                  <Route path="/game/grow" element={<Navigate to="/game/me" replace />} />
                  <Route path="/game/grow/*" element={<Navigate to="/game/me" replace />} />
                  {/* JOURNEY Space */}
                  <Route path="/game/journey" element={<JourneyPage />} />
                  <Route path="/game/journey/start" element={<ZogEntryRedirect />} />
                  {/* WP-11: the real-world quests J10–J12 (Intro → task → «I did it» → Outro). A guest may read them. */}
                  <Route path="/game/journey/quest/:questId" element={<QuestModule />} />
                  {/* PLAYBOOK — Step 1 is at /playbook itself (no `/discover` slug).
                      Legacy /playbook/discover redirects to /playbook. */}
                  <Route path="/playbook" element={<PlaybookPage />} />
                  <Route path="/playbook/discover" element={<Navigate to="/playbook" replace />} />
                  <Route path="/playbook/:slug" element={<PlaybookPage />} />
                  {/* THE PATH — fully public one-page value ladder. No auth or ZoG prerequisite. */}
                  <Route path="/path" element={<PathPage />} />
                  {/* Roadmap 4.2: myth and mission as a rite (Вход · Порог · Возвращение). No shell: the screen is the door. */}
                  <Route path="/rite/:level" element={<RitePage />} />
                  {/* R4g: the one stone and the two rites, public, for a signed-out new player. */}
                  <Route path="/game/stone" element={<StonePage />} />
                  <Route path="/game/excalibur" element={<Navigate to="/game/stone" replace />} />
                  <Route path="/excalibur" element={<Navigate to="/game/stone" replace />} />
                  {/* R12 layer 2 (QA report fix 4): the short link `/stone` was a 404 for a new player. */}
                  <Route path="/stone" element={<Navigate to="/game/stone" replace />} />
                  {/* MY ARTIFACTS — user's unique-business artifacts grouped by step. RLS-scoped. */}
                  <Route path="/my-artifacts" element={<RequireAuth><MyArtifactsPage /></RequireAuth>} />
                  {/* LEARN Space (was Transformation) */}
                  {/* Issue #186: the Academy is open to a guest, who plays one module and is asked
                      for the account only at «Save». The sub-routes below still need it. */}
                  <Route path="/game/learn" element={<LearnSpace />} />
                  {/* C1: the five elements as a playable 3D model. Public, like /game/learn. */}
                  <Route path="/game/learn/courses" element={<CourseStorePage />} />
                  {/* Row 21: the skill trees, with every packaged course's shift on its line. Public: a guest sees the shifts. */}
                  <Route path="/game/learn/skill-trees" element={<SkillTreesPage embedded />} />
                  <Route path="/game/learn/elements" element={<ElementsModel />} />
                  <Route path="/game/learn/book" element={<InfographicBook />} />
                  {/* Book Wizard W3 (#646): read-only; not linked from the game, intro, reveal, themes, quiz or map. */}
                  <Route path="/book/wizard" element={<BookWizard />} />
                  <Route path="/game/learn/today" element={<Navigate to="/game/learn/library" replace />} />
                  <Route path="/game/learn/paths" element={<RequireAuth><TransformationGrowthPaths /></RequireAuth>} />
                  <Route path="/game/learn/path/:pathId" element={<RequireAuth><PathSection /></RequireAuth>} />
                  <Route path="/game/learn/library" element={<RequireAuth><TransformationPracticeLibrary /></RequireAuth>} />
                  <Route path="/game/learn/library/:stepId" element={<RequireAuth><TransformationPracticeLibrary /></RequireAuth>} />
                  <Route path="/game/learn/tests" element={<RequireAuth><TransformationPersonalityTests /></RequireAuth>} />
                  <Route path="/game/learn/qol-assessment" element={<RequireAuth><TransformationQolAssessment /></RequireAuth>} />
                  <Route path="/game/learn/qol-results" element={<RequireAuth><TransformationQolResults /></RequireAuth>} />
                  <Route path="/game/learn/genius-assessment" element={<RequireAuth><TransformationGeniusAssessment /></RequireAuth>}>
                    <Route index element={<Step1SelectTop10Talents />} />
                    <Route path="step-1" element={<Step1SelectTop10Talents />} />
                    <Route path="step-2" element={<Step2SelectTop3CoreTalents />} />
                    <Route path="step-3" element={<Step3OrderTalents />} />
                    <Route path="step-4" element={<Step4GenerateSnapshot />} />
                  </Route>
                  <Route path="/built-by-you/commercial-os" element={<MeGate><CommercialOS /></MeGate>} />
                  {/* Legacy redirects */}
                  <Route path="/game/transformation" element={<Navigate to="/game/learn" replace />} />
                  <Route path="/game/transformation/*" element={<Navigate to="/game/learn" replace />} />
                  {/* OFFER Space (was Marketplace) */}
                  {/* The Shop's hall is open to everyone (a visitor looks around first); only the draft lives on the device (Phase A, no storage). */}
                  <Route path="/game/marketplace/shop" element={<ShopHall />} />
                  {/* The word a player types for the Market: it lands in the Shop, the Market's door open to everyone (judge FAIL #3, row 4). */}
                  <Route path="/market" element={<Navigate to="/game/marketplace/shop" replace />} />
                  <Route path="/game/marketplace/shop/open" element={<ShopOpen />} />
                  <Route path="/game/marketplace" element={<RequireAuth closedPlace="market"><MarketplaceSpace /></RequireAuth>} />
                  <Route path="/game/marketplace/my-products" element={<RequireAuth><MyProductsPage /></RequireAuth>} />
                  <Route path="/game/marketplace/founders" element={<Navigate to="/game/marketplace" replace />} />
                  <Route path="/game/marketplace/browse" element={<Navigate to="/game/marketplace" replace />} />
                  <Route path="/game/marketplace/ignite" element={<RequireAuth><IgniteSession /></RequireAuth>} />
                  {/* COLLABORATE Space (was Teams/Discover) */}
                  {/* Day 65 (Sasha 2026-05-09): /game/collaborate landing
                      retired in favor of routing straight to /matches.
                      The TeamsSpace landing was a separate surface that
                      overlapped with the matches page and confused users.
                      Redirect preserves any direct links (rail chip,
                      bookmarks, /game/teams legacy redirect, etc.). The
                      CollaborateSpace component is kept imported but no
                      longer mounted — preserved as dead code in case we
                      revive a landing surface later. */}
                  <Route path="/game/collaborate" element={<Navigate to="/game/collaborate/matches" replace />} />
                  <Route path="/game/collaborate/matches" element={<RequireAuth><Matchmaking /></RequireAuth>} />
                  <Route path="/game/collaborate/connections" element={<RequireAuth><Connections /></RequireAuth>} />
                  <Route path="/game/collaborate/mission" element={<RequireAuth><MissionSelection /></RequireAuth>} />
                  <Route path="/game/collaborate/people" element={<RequireAuth><PeopleDirectory /></RequireAuth>} />
                  <Route path="/game/collaborate/messages" element={<RequireAuth><Messages /></RequireAuth>} />
                  <Route path="/game/collaborate/messages/:userId" element={<RequireAuth><Messages /></RequireAuth>} />
                  {/* Legacy redirects */}
                  <Route path="/game/messages" element={<Navigate to="/game/collaborate/messages" replace />} />
                  <Route path="/game/teams" element={<Navigate to="/game/collaborate" replace />} />
                  <Route path="/game/matches" element={<Navigate to="/game/collaborate/matches" replace />} />
                  <Route path="/connections" element={<Navigate to="/game/collaborate/connections" replace />} />
                  <Route path="/game/mission" element={<Navigate to="/game/collaborate/mission" replace />} />
                  <Route path="/community/people" element={<Navigate to="/game/collaborate/people" replace />} />
                  {/* MEET Space (was Events) */}
                  {/* Public: the Café's webinar + Mastermind cards must reach guests. Create / RSVPs stay behind sign-in. */}
                  <Route path="/game/meet" element={<MeetSpace />} />
                  <Route path="/game/meet/create" element={<RequireAuth><CreateEvent /></RequireAuth>} />
                  <Route path="/game/meet/my-rsvps" element={<RequireAuth><MyRsvps /></RequireAuth>} />
                  {/* Circles v1 (#384): "Host a circle" is also /new in the spec; the circle page is public so guests can browse. */}
                  <Route path="/game/meet/new" element={<Navigate to="/game/meet/create" replace />} />
                  <Route path="/game/meet/:id" element={<EventDetail />} />
                  <Route path="/game/meet/:id/edit" element={<RequireAuth><CreateEvent /></RequireAuth>} />
                  <Route path="/game/meet/:id/manage" element={<RequireAuth><ManageCircle /></RequireAuth>} />
                  <Route path="/game/meet/:id/came" element={<RequireAuth><MarkCame /></RequireAuth>} />
                  {/* Legacy redirects */}
                  <Route path="/game/events" element={<Navigate to="/game/meet" replace />} />
                  <Route path="/game/events/*" element={<Navigate to="/game/meet" replace />} />
                  {/* BUILD Space */}
                  {/* Day 52 (Sasha 2026-04-26): /game/build now redirects to
                      /ubb. UBB is the canonical BUILD experience; legacy
                      /game/build/{canvas,product-builder,my-business,refine}
                      remain reachable directly for back-compat. */}
                  <Route path="/game/build" element={<Navigate to="/ubb" replace />} />
                  <Route path="/game/build/canvas" element={<RequireAuth><BuildCanvasPage /></RequireAuth>} />
                  <Route path="/game/build/my-business" element={<RequireAuth><MyGeniusBusinessPage /></RequireAuth>} />
                  <Route path="/game/build/refine" element={<RequireAuth><RefineBusinessPage /></RequireAuth>} />
                  {/* Product Builder in GameShell */}
                  <Route path="/game/build/product-builder" element={<RequireAuth><ProductBuilderPage /></RequireAuth>}>
                    <Route index element={<ProductBuilderEntry />} />
                    <Route path="icp" element={<DeepICPScreen />} />
                    <Route path="pain" element={<DeepPainScreen />} />
                    <Route path="promise" element={<DeepTPScreen />} />
                    <Route path="landing" element={<LandingPageScreen />} />
                    <Route path="blueprint" element={<BlueprintScreen />} />
                    <Route path="cta" element={<CTAScreen />} />
                    <Route path="published" element={<PublishedScreen />} />
                  </Route>
                  {/* Unique Business Builder v2.0 — Day 52 (Sasha 2026-04-26):
                      UBB now lives inside GameShellV2 (BUILD space). Pane 2 owns
                      the 6 phase-group navigation; pane 3 hosts the artifacts +
                      wizards. UniqueBusinessLayout strips its own chrome
                      (header, progress bar, max-w wrapper) since the shell
                      provides those affordances.
                      Day 64 (Sasha 2026-05-07): gate switched from RequireAuth
                      to MeGate so the deeper-Top-Talent-view contract is
                      consistent end-to-end — same gate that opens /game/me/*.
                      RequireAuth bounced coupon-redeemers (unauthed +
                      sessionStorage `coupon_activated`) to /auth, breaking
                      the JOURNEY rail unlock for that path. MeGate honors
                      both the auth session AND the coupon flag, and falls
                      back to /zone-of-genius for unauthed-no-coupon visitors
                      (funnel-monogamy-aligned — they need the reveal first). */}
                  <Route path="/ubb" element={<MeGate><GameShellV2 hideLogo><UniqueBusinessLayout /></GameShellV2></MeGate>}>
                    <Route index element={<CanvasOverviewScreen />} />
                    <Route path="uniqueness" element={<GenericArtifactScreen />} />
                    <Route path="myth" element={<GenericArtifactScreen />} />
                    <Route path="tribe" element={<GenericArtifactScreen />} />
                    <Route path="pain" element={<GenericArtifactScreen />} />
                    <Route path="promise" element={<GenericArtifactScreen />} />
                    <Route path="lead-magnet" element={<GenericArtifactScreen />} />
                    <Route path="value-ladder" element={<GenericArtifactScreen />} />
                    <Route path="specificity-matrix" element={<GenericArtifactScreen />} />
                    <Route path="session" element={<CompoundScreen />} />
                    <Route path="marketing" element={<CompoundScreen />} />
                    <Route path="distribution" element={<CompoundScreen />} />
                    <Route path="communications" element={<CompoundScreen />} />
                    <Route path="landing-page" element={<UbbLandingPageScreen />} />
                    <Route path="dossier" element={<DossierScreen />} />
                  </Route>
                  {/* Town Hall v0 (WP-12): closed state for anyone without a first sale, never a redirect or an auth wall. */}
                  <Route path="/game/coop" element={<TownHallSpace />} />
                  {/* Legacy redirects */}
                  <Route path="/events" element={<Navigate to="/game/meet" replace />} />
                  <Route path="/events/:id" element={<RequireAuth><EventDetail /></RequireAuth>} />
                  <Route path="/events/community/:communityId" element={<RequireAuth><CommunityEvents /></RequireAuth>} />
                  {/* Row 35 (#960): open to guests too; answers stay on the device until a session can send them. */}
                  <Route path="/game/chest" element={<ChestKey />} />
                  <Route path="/game/snapshot" element={<RequireAuth><CharacterSnapshot /></RequireAuth>} />
                  <Route path="/game/path/:pathId" element={<RequireAuth><GrowthPathsPage /></RequireAuth>} />
                  <Route path="/game/test-nav" element={<RequireAuth><TestNavigation /></RequireAuth>} />
                  <Route path="/today" element={<Navigate to="/game/journey" replace />} />
                  <Route path="/character" element={<RequireAuth><Today /></RequireAuth>} />
                  {/* The old XP-based GameMap is unrouted; /map now opens the Digital Village. */}
                  <Route path="/map" element={<Navigate to="/village" replace />} />
                  {/* §14.13 keep-constraint: the pre-game next-move hub, the daily-loop page and
                      the classic map keep their own routes (their old URLs open the game). */}
                  <Route path="/next-move" element={<RequireAuth><CoreLoopHome /></RequireAuth>} />
                  <Route path="/next-move-v2" element={<RequireAuth><DailyLoopV2 /></RequireAuth>} />
                  <Route path="/map-classic" element={<RequireAuth><GameMap /></RequireAuth>} />
                  {/* Row 7: the forum is the Village's Project Forum door; /village/forum opens it, not the map. */}
                  <Route path="/village/forum" element={<Navigate to="/forum" replace />} />
                  <Route path="/village/collectives" element={<CollectiveRoom />} />
                  {/* One element for map and place so the two layers can crossfade. */}
                  {/* Row 8e, slice 2: the map and moon dial of a village a player, collective or author created. */}
                  <Route path="/village/of/:slug?" element={<VillageOf />} />
                  {/* Row 32 slice 3: the Town Hall pin opens its Hall of Fame; the slice 1 URL keeps working. */}
                  <Route path="/village/town-hall/hall-of-fame" element={<Navigate to="/village/town-hall" replace />} />
                  <Route path="/village/town-hall" element={<TownHallPage />} />
                  <Route path="/village/:place?" element={<><Village /><ChoiceFollowUp /></>} />
                  <Route path="/skills" element={<RequireAuth><GrowthPathsPage /></RequireAuth>} />
                  <Route path="/growth-paths" element={<RequireAuth><GrowthPathsPage /></RequireAuth>} />
                  <Route path="/resources/zog-intro-video" element={<RequireAuth><ResourcesZogIntroVideo /></RequireAuth>} />
                  <Route path="/resources/personality-tests" element={<RequireAuth><ResourcesPersonalityTests /></RequireAuth>} />
                  {/* Day 64 (Sasha 2026-05-07): /priorities and /growth-recipe
                      retired per the Results page revamp. The page components
                      (QualityOfLifePriorities, QualityOfLifeGrowthRecipe) are
                      preserved in src/pages/ as dead code — quick to revive
                      if the call is reversed. Old URL hits 404 (handled by
                      the catch-all <NotFound /> below); could be made into
                      redirects to /quality-of-life-map/results if Sasha sees
                      stale links in the wild. */}
                  <Route path="/quality-of-life-map" element={<QolLayout />}>
                    <Route path="assessment" element={<QualityOfLifeMapAssessment />} />
                    <Route path="results" element={<QualityOfLifeMapResults />} />
                  </Route>
                  {/* Day 64 (Sasha 2026-05-07): ME-space subpage rendering
                      the same Results component. Lets the user revisit their
                      latest snapshot from the ME pane any time. The QolLayout
                      wraps the route so QolAssessmentProvider mounts and the
                      latest snapshot loads from DB on entry. */}
                  <Route path="/game/me/quality-of-life" element={<RequireAuth><QolLayout /></RequireAuth>}>
                    <Route index element={<QualityOfLifeMapResults />} />
                  </Route>
                                    <Route path="/zone-of-genius/appleseed" element={<RequireAuth><AppleseedView /></RequireAuth>} />
                  {/* Public: a guest sees the same stone view, with a sign-in note (judge FAIL row 28, 2026-12-26). */}
                  <Route path="/zone-of-genius/excalibur" element={<ExcaliburView />} />
                  {/* WP-7a/7b (2026-10-28): the test is public. A guest plays it from the title
                      (NEW GAME → Reception → here); result first, account at «Save your
                      character»: the reveal shows right after the test, with
                      TopTalentAuthGate inline under it. Saving unlocks the full reading,
                      and its primary button «Enter the village» leads to /village. */}
                  {/* Issue #354: /result is the same page on the revealed card. Both paths sit under
                      one pathless layout route so the page keeps its state when the URL changes. */}
                  <Route element={<ZoneOfGeniusEntry />}>
                    <Route path="/zone-of-genius/entry" />
                    <Route path="/zone-of-genius/result" />
                  </Route>
                  {/* Day 47 (Sasha): assessment is now public — no login gate. Log-in
                      added friction AND showed the legacy shell; guests can now complete
                      the guided path and be offered to save on the result page. */}
                  <Route path="/zone-of-genius/assessment" element={<ZoneOfGeniusAssessmentLayout />}>
                    <Route index element={<Step1SelectTop10Talents />} />
                    <Route path="step-1" element={<Step1SelectTop10Talents />} />
                    <Route path="step-2" element={<Step2SelectTop3CoreTalents />} />
                    <Route path="step-3" element={<Step3OrderTalents />} />
                    <Route path="step-4" element={<Step4GenerateSnapshot />} />
                  </Route>
                  <Route path="/m/:slug" element={<RequireAuth><ModuleDetail /></RequireAuth>} />
                  <Route path="/modules" element={<RequireAdmin><HolonicModulesPage /></RequireAdmin>} />
                  <Route path="/modules/:slug" element={<RequireAdmin><ModuleLandingPage /></RequireAdmin>} />
                  {/* Mission Discovery
                      Day 65 wave 8 (Sasha 2026-05-15): wrapped in GameShellV2
                      so the SPACES rail + ME pane appear consistently with
                      the rest of the platform (was previously a full-bleed
                      orphan). activeSpaceId resolves to "grow" (ME) at
                      /mission-discovery* — see the path mapping in
                      GameShellV2's location-effect. JOURNEY pane item #8
                      links here too; the module itself lives under ME.

                      Day 66 wave M (Sasha 2026-05-16): the 4-column Wizard
                      retired — single paste-and-extract flow is the only
                      Mission Discovery surface now. The /wizard route
                      redirects to the landing so any legacy bookmarks or
                      deep links don't 404. The Wizard and CommitFlow
                      components were deleted (#639). */}
                  <Route path="/mission-discovery" element={<RequireAuth><GameShellV2 hideLogo><MissionDiscoveryLanding /></GameShellV2></RequireAuth>} />
                  <Route path="/mission-discovery/wizard" element={<Navigate to="/mission-discovery" replace />} />
                  {/* Asset Mapping */}
                  {/* Day 63 (Sasha 2026-05-07): wrapped in GameShellV2 so the
                      JOURNEY left rail + pane-2 nav appear consistently with
                      other in-shell pages. The page-level WASH_BG was also
                      removed from the inner components (shell provides the
                      cream wash). SiteLogo's hidden-paths list also updated
                      so the global top-center wordmark doesn't double-up
                      with the SpacesRail wordmark. */}
                  <Route path="/asset-mapping" element={<RequireAuth><GameShellV2><AssetMappingLanding /></GameShellV2></RequireAuth>} />
                  <Route path="/asset-mapping/wizard" element={<RequireAuth><GameShellV2><AssetMappingWizard /></GameShellV2></RequireAuth>} />
                  {/* Product Builder - Legacy redirect to GameShell version */}
                  <Route path="/product-builder" element={<Navigate to="/game/build/product-builder" replace />} />
                  <Route path="/product-builder/*" element={<Navigate to="/game/build/product-builder" replace />} />
                  {/* Public Creator Pages — already in public section above */}
                  <Route path="/my-page" element={<RequireAuth><PublicPageEditor /></RequireAuth>} />
                  {/* Art Gallery - Wrapped with persistent audio */}
                  <Route path="/art" element={<RequireAuth><ArtLayout /></RequireAuth>}>
                    <Route index element={<ArtGallery />} />
                    <Route path=":category" element={<ArtPortfolio />} />
                  </Route>
                  {/* Tools */}
                  <Route path="/transcriber" element={<RequireAuth><Transcriber /></RequireAuth>} />
                  {/* iPad clock stage (issue #575, Sasha 2026-11-26 17:45): /equilibrium is the full-screen
                      Biologic Clock. It was a redirect to /build/equilibrium (the product page, unchanged).
                      Public: a guest sees the real moon and week. The page mounts its own shell (holdout in
                      shellRoutes.ts) so the nav starts folded. */}
                  <Route path="/equilibrium" element={<ClockStagePage />} />
                  {/* Equilibrium v2 — Biologic Watch (platform-resident, BUILD space) */}
                  <Route path="/build/equilibrium" element={<MeGate><GameShellV2 hideLogo><EquilibriumV2Page /></GameShellV2></MeGate>} />
                  {/* Day 80 (Sasha 2026-05-23): Karime's offering page.
                      Public route — the component wraps itself in
                      GameShellV2, and the URL must be shareable cold
                      regardless of auth/unlock state. Sidebar
                      visibility gated separately in SectionsPanel. */}
                  <Route path="/build/karime" element={<KarimeOffer />} />
                  {/* Day 81 (Sasha 2026-05-23): Karime's prep page.
                      Public route. Sasha sends URL manually on WhatsApp
                      after initial inbound. No sidebar entry. */}
                  <Route path="/build/karime/intake" element={<KarimeIntake />} />
                  {/* Day 188 (Sasha + Karime 2026-09-29): the warm-referral
                      one-pager, built first for the Marianne Williamson
                      introduction. Public, no auth. Optional ?from=Name
                      renders the referrer line. /build/karime stays the cold
                      funnel front door; this is the high-trust introduction. */}
                  <Route path="/karima" element={<KarimeIntroduction />} />
                  <Route path="/karima/v0.9" element={<KarimeIntroductionV09 />} />
                  <Route path="/meet-karima" element={<Navigate to={`/karima${location.search}${location.hash}`} replace />} />
                  <Route path="/meet-karime" element={<Navigate to={`/karima${location.search}${location.hash}`} replace />} />
                  {/* Day 102 (Sasha): clean URL -> static Blue Lotus microsite (public/karime/bluelotus) */}
                  <Route path="/karime/bluelotus" element={<ExternalRedirect to="/karime/bluelotus/index.html" />} />
                  <Route path="/karime/bluelotus/*" element={<ExternalRedirect to="/karime/bluelotus/index.html" />} />
                  {/* TEMP: unguarded preview route for visual verification — REMOVE or convert to auth-gated after Sasha sign-off */}
                  <Route path="/preview/equilibrium-v2" element={<GameShellV2 hideLogo><EquilibriumV2Page /></GameShellV2>} />
                  {/* Row 19 (judge 2026-12-20): the profile's clock, signed out, because /game/me/overview is gated */}
                  <Route path="/preview/clock-profile" element={<ClockProfilePreview />} />
                  {/* MDLS Preview · /mdls-preview · 2026-05-18 · ungated.
                      Shows every MDLS primitive in isolation per the
                      equilibrium_mdls_style_guide.md spec. Dev-only — remove
                      or guard before public launch. */}
                  <Route path="/mdls-preview" element={<MdlsPreview />} />
                  {/* Planetary OS public 1-pager · /1-pager · standalone (no shell),
                      shareable. Copy locked from docs/02-strategy/planetary_os_1pager.md. */}
                  <Route path="/1-pager" element={<OnePager />} />
                  {/* The Uniqueness Economy thesis flag · /landing · standalone (no shell).
                      Upgrade of /1-pager into the thesis landing for sovereign builders.
                      Source of truth: docs/02-strategy/uniqueness_economy_thesis.md. */}
                  <Route path="/landing" element={<LandingThesis />} />
                  <Route path="/you" element={<YouBeOriginal />} />
                  <Route path="/web3" element={<Web3Commons />} />
                  {/* Founder trust page · /founder · standalone (no shell). Copy from Message Bank artifacts. */}
                  <Route path="/founder" element={<Founder />} />
                  <Route path="/about/meet-the-founder" element={<Founder />} />
                  {/* Sasha's public platform profile · /sasha · standalone (no shell).
                      "The platform's profile, in public." One CTA: create your own profile. */}
                  <Route path="/sasha" element={<GameShellV2 spaceOverride="grow" defaultRailMinimized defaultSectionsPanelClosed><AlexanderProfile /></GameShellV2>} />
                  <Route path="/aleksandr" element={<Navigate to="/sasha" replace />} />
                  <Route path="/alexander" element={<Navigate to="/sasha" replace />} />
                  <Route path="/integralevolution" element={<Navigate to="/sasha" replace />} />
                  {/* Public monetization explainer · /monetization · standalone (no shell),
                      radical-transparency framing, Liquid Glass register. */}
                  <Route path="/monetization" element={<Monetization />} />
                  {/* SOHN seminal note · /sohn · standalone, the abstract (seed) + a link to the live platform (the proof). */}
                  <Route path="/sohn" element={<Sohn />} />
                  {/* Founder-Market Fit — the free, ungated category surface (Tech 141) owns the canonical URL. */}
                  <Route path="/founder-market-fit" element={<FounderMarketFitCategory />} />
                  {/* Human-Market Fit — the paid diagnostic sales page, relocated here from /founder-market-fit.
                      Public (un-gated): a cold sales landing with a booking link should not sit behind auth.
                      /fmf kept pointing here to preserve existing shared/booking links. */}
                  <Route path="/human-market-fit" element={<FounderMarketFit />} />
                  <Route path="/fmf" element={<FounderMarketFit />} />
                  {/* Community Pages */}
                  <Route path="/the-originals" element={<RequireAuth><TheOriginalsPage /></RequireAuth>} />
                  {/* Venture Dashboard */}
                  <Route path="/dashboard" element={<GameShellV2><VentureDashboard /></GameShellV2>} />
                  <Route path="/holomap" element={<RequireAuth><MorphogeneticHolomap /></RequireAuth>} />
                  {/* Day 47 very-late-night (Sasha): skin preview route.
                      /preview forces the Navy+Gold skin while mounted, so
                      Sasha can test the alternate aesthetic without affecting
                      the shipped Aurora experience for anyone else.
                      Not linked from any nav — discoverable by URL only. */}
                  <Route path="/preview" element={<SkinPreview />} />
                  {/* Canonical public profiles live directly at /:username.
                      Explicit application routes above always win; reserved
                      slugs in the database prevent future route collisions. */}
                  <Route path="/:username" element={<PublicProfileRoute />} />
                  </Route>
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE.
                      Issue #270: the 404 sits OUTSIDE the shell layout, so an unknown path under
                      a shell prefix (/grow/xyz, /game/me/xyz) gets the one shell-less template
                      too: no rail, no music. */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </PageTransition>
            </Suspense>
          </ErrorBoundary>
          </SoundCloudPlayerProvider>
          </EntryPathProvider>
        </BrowserRouter>
      </TooltipProvider>
      </SkinProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
