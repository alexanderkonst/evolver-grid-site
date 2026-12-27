/**
 * /build/fmf — public landing for FMF: "Discover Founder-Market Fit in Three Days, Guaranteed"
 * (renamed from the Founder-Market Fit Discovery Mastermind, Sasha 2026-11-24).
 * One FMF per lunar cycle: live on the first Monday on/after the Fading Half moon (Planning, the
 * start of a new Equilibrium cycle) and the Wednesday after it. Dates: src/data/fmfSession.ts. /build/mastermind and /mastermind redirect here.
 *
 * Layout mirrors /ignite (parchment field, GameShellV2 with hideLogo,
 * Cormorant headline, house CTA grammar). Copy below is a DRAFT and will be
 * replaced after Sasha's infographics — all text, price and the CTA target
 * live in the constants block so the swap touches nothing else.
 *
 * The CTA goes to the Stripe payment link (MASTERMIND_CTA_URL). If that is ever emptied, the CTA
 * falls back to the J8 step «Know if you are ready for FMF» (the same link as the bridge line) and
 * the price block says "Registration opens soon". No link to Sasha's personal calendar (row 27).
 */
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PLACE_BACK_LINK_CLASS, PLACE_TITLE_CLASS } from "@/components/game/VillagePlaceHeader";
import { useTranslation } from "react-i18next";
import GameShellV2 from "../components/game/GameShellV2";
import SEO from "@/components/SEO";
import { Ornament } from "@/lib/landingDesign";
import { cn } from "@/lib/utils";
import { tr } from "@/lib/villageCopy";
import {
  FMF_DATES,
  FMF_PAGE_PATH,
  FMF_TAGLINE,
  formatFmfDates,
  nextFmfDates,
} from "@/data/fmfSession";
import KindCircles from "@/components/circles/KindCircles";
import type { CircleKind } from "@/lib/circles";
import type { CSSProperties } from "react";

/** Kinds of Café circle shown here (stable reference so the list loads once). */
const MASTERMIND_CIRCLE_KINDS: CircleKind[] = ["mastermind", "weekly_circle"];

/* ─── Constants: copy, price, CTA (single source of truth) ─── */
const MASTERMIND_PRICE = "$222";
/** Set to the checkout URL once decided. Empty → the J8 readiness step. */
// Stripe payment link from Sasha, 2026-10-30 (made for the Founder-Market Fit Mastermind, now FMF; $222, live mode).
const MASTERMIND_CTA_URL = "https://buy.stripe.com/14AcN5aIAbCr8idh1CdEs0I";

const NEXT_FMF = nextFmfDates();
/** The "Next dates" list: the next FMF and the two cycles after it. Only the later two are provisional. */
const LISTED_CYCLES = 3;
const UPCOMING_FMF = FMF_DATES.filter((d) => d.wednesday >= NEXT_FMF.wednesday).slice(0, LISTED_CYCLES);

const MASTERMIND_COPY = {
  eyebrow: `Live Room · ${FMF_TAGLINE}`,
  // Slogan headline removed (Sasha 2026-10-30 22:43); `title` is the name, used for og:title only.
  title: `Live Room: ${FMF_TAGLINE}`,
  /** The product/method name, for the event schema and anywhere a name (not a promise) is needed. */
  productName: "FMF",
  promise:
    "Three days in a small group, live on Monday and Wednesday. You find where your gift meets the people who need it, and leave with a clear offer for your first clients.",
  formatLabel: "Format",
  format: [
    "Small group, 3 days, $222",
    "2 × 90 min live: Monday and Wednesday",
    "7 days of integration in the group",
    "Recording of both sessions included.",
  ],
  datesLabel: "Next dates",
  datesNote: "One FMF per lunar cycle: it opens on the first Monday after the Last Quarter moon, when a new cycle begins. Mexico City time.",
  nextTag: "Next",
  provisionalTag: "provisional",
  forLabel: "Who it's for",
  forWho: "Healers, coaches, builders, hosts and storytellers who carry a gift and have no sharp offer yet. Founders too.",
  flowLabel: "How it flows",
  flow: [
    { name: "Uniqueness", text: "Articulate the layers." },
    { name: "Fit", text: "What lights up." },
    { name: "Focus and strategy", text: "" },
    { name: "Action", text: "Offer and first contacts." },
    { name: "Integration", text: "One week in the group." },
  ],
  priceLabel: "Group",
  priceNote: "Small group · 2 live sessions · recording included.",
  ctaLabel: "Reserve my place",
  /** Shown on the CTA while MASTERMIND_CTA_URL is empty. */
  ctaLabelPending: "Am I ready?",
  pendingNote: "Registration opens soon.",
  distinction:
    "This is the group (small group, 3 days, $222). Prefer 1:1? The Private Founder-Market Fit Session is 1:1, 2 hours, $555.",
  distinctionLink: "See the Private Session",
  bridgeLead: "Not sure yet?",
  bridgeLink: "Watch the short talk, ask My AI, and decide",
  seoTitle: `Live Room: ${FMF_TAGLINE} | Find Your Top Talent`,
  seoDescription: `${FMF_TAGLINE}. Next: ${formatFmfDates(NEXT_FMF)}. Two live 90-minute sessions plus a week of integration. Find where your uniqueness meets the market and leave with a clear offer for your first clients.`,
} as const;

/** The J8 step: a short talk, questions to My AI, «ready for FMF?». Nobody books Sasha to enter. */
const READY_STEP_PATH = "/game/journey/quest/webinar";
const MASTERMIND_CTA_HREF = MASTERMIND_CTA_URL || READY_STEP_PATH;
const CTA_IS_PENDING = !MASTERMIND_CTA_URL;
const CTA_OPENS_NEW_TAB = !!MASTERMIND_CTA_URL;

const SERIF = { fontFamily: "'Cormorant Garamond', serif" } as const;
const BODY_SERIF = {
  fontFamily: "'Source Serif 4', serif",
  color: "var(--text-secondary)",
} as const;

/** Gradient text in the skin's accent (theme-tokens.css `--label-ink-*`; Lunar, Lapis, Aurum, The Dao each their own). */
const LABEL_TEXT_STYLE: CSSProperties = {
  backgroundImage: "var(--label-ink-bg)",
  filter: "var(--label-ink-glow)",
  textShadow: "none",
};

const SectionLabel = ({ children }: { children: string }) => (
  <p
    className="text-[10px] uppercase tracking-[0.28em] text-center font-bold bg-clip-text text-transparent"
    style={LABEL_TEXT_STYLE}
  >
    {children}
  </p>
);

/**
 * The page's words in the reader's language. The English above is the source and the fallback;
 * `fmfPage.*` in src/locales/<lng>/common.json carries RU and ES (row 27: the body of this page was English in both).
 */
const useFmfCopy = () => {
  const { t, i18n } = useTranslation();
  const en = MASTERMIND_COPY;
  const f = (key: string, english: string, params?: Record<string, string>): string =>
    String(t(`fmfPage.${key}`, { defaultValue: english, ...params }));
  const room = String(t("village.place.fire-circle.name", { defaultValue: "Live Room" }));
  const tagline = f("tagline", FMF_TAGLINE);
  const dates = (d: (typeof FMF_DATES)[number]) => formatFmfDates(d, i18n.language);
  return {
    dates,
    eyebrow: `${room} · ${tagline}`,
    title: `${room}: ${tagline}`,
    productName: en.productName,
    promise: f("promise", en.promise),
    formatLabel: f("formatLabel", en.formatLabel),
    format: en.format.map((item, i) => f(`format.${i}`, item)),
    datesLabel: f("datesLabel", en.datesLabel),
    datesNote: f("datesNote", en.datesNote),
    nextTag: f("nextTag", en.nextTag),
    provisionalTag: f("provisionalTag", en.provisionalTag),
    forLabel: f("forLabel", en.forLabel),
    forWho: f("forWho", en.forWho),
    flowLabel: f("flowLabel", en.flowLabel),
    flow: en.flow.map((step, i) => ({ name: f(`flow.${i}.name`, step.name), text: step.text ? f(`flow.${i}.text`, step.text) : "" })),
    priceLabel: f("priceLabel", en.priceLabel),
    priceNote: f("priceNote", en.priceNote),
    pendingNote: f("pendingNote", en.pendingNote),
    distinction: f("distinction", en.distinction),
    distinctionLink: f("distinctionLink", en.distinctionLink),
    bridgeLead: f("bridgeLead", en.bridgeLead),
    bridgeLink: f("bridgeLink", en.bridgeLink),
    circlesHeading: f("circlesHeading", "Peer circles in the Café"),
    seoTitle: f("seoTitle", en.seoTitle, { tagline }),
    seoDescription: f("seoDescription", en.seoDescription, { tagline, dates: dates(NEXT_FMF) }),
  };
};

const Mastermind = () => {
  const c = useFmfCopy();
  const { t } = useTranslation();

  return (
    <>
      <SEO
        title={c.seoTitle}
        description={c.seoDescription}
        path={FMF_PAGE_PATH}
        ogTitle={c.title}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: c.productName,
          description: c.promise,
          startDate: NEXT_FMF.monday,
          endDate: NEXT_FMF.wednesday,
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          organizer: { "@type": "Person", name: "Aleksandr Konstantinov" },
          offers: {
            "@type": "Offer",
            price: MASTERMIND_PRICE.replace(/[^0-9.]/g, ""),
            priceCurrency: "USD",
          },
        }}
      />
      <GameShellV2 hideLogo>
        <div
          // -mt-4 cancels the shell's pane-3 `pt-4` (desktop and mobile <main>)
          // so the card starts flush at the top of the pane, no beige strip.
          className="relative min-h-dvh overflow-x-hidden font-sans -mt-4"
          id="mastermind-page"
          style={{
            background:
              "var(--surface-page)",
          }}
        >
          <div className="relative z-10 max-w-2xl mx-auto px-4 md:px-6 pt-8 pb-16 space-y-12">
            <Link
              to="/village"
              className={PLACE_BACK_LINK_CLASS}
            >
              {tr(t, "village.backVillage", "← Village")}
            </Link>
            {/* HERO */}
            <header className="text-center space-y-6 pb-2">
              {/* Issue #443 (A6): no second «YOU» emblem here; the shell's rail and top bar already carry it. */}
              {/* Sasha 2026-10-30 22:43: slogan headline removed, no replacement; the name is the h1. */}
              <h1 className={PLACE_TITLE_CLASS}>{c.eyebrow}</h1>
              <p
                className="text-base sm:text-lg italic max-w-md mx-auto leading-relaxed"
                style={BODY_SERIF}
              >
                {c.promise}
              </p>
              <Ornament className="my-1" />
              <div className="flex justify-center pt-2">
                <MastermindCta id="mastermind-cta-hero" />
              </div>
            </header>

            {/* FORMAT + AUDIENCE */}
            <section className="space-y-5 max-w-md mx-auto" aria-label={c.formatLabel}>
              <SectionLabel>{c.formatLabel}</SectionLabel>
              <ul className="space-y-2.5 text-left">
                {c.format.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-sm bg-clip-text text-transparent" style={LABEL_TEXT_STYLE}>→</span>
                    <span
                      className="text-sm sm:text-base leading-relaxed"
                      style={{ color: "var(--skin-text-primary, #0a1628)" }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <SectionLabel>{c.forLabel}</SectionLabel>
              <p className="text-sm sm:text-base text-center leading-relaxed" style={BODY_SERIF}>
                {c.forWho}
              </p>
            </section>

            <Ornament />

            {/* DATES: one FMF per lunar cycle (src/data/fmfSession.ts) */}
            <section className="space-y-5 max-w-md mx-auto" aria-label={c.datesLabel} id="fmf-dates">
              <SectionLabel>{c.datesLabel}</SectionLabel>
              <ul className="space-y-2.5 text-left">
                {UPCOMING_FMF.map((d) => (
                  <li key={d.monday} className="flex items-baseline gap-2.5">
                    <span className="text-sm bg-clip-text text-transparent" style={LABEL_TEXT_STYLE}>→</span>
                    <span
                      className="text-sm sm:text-base leading-relaxed"
                      style={{ color: "var(--skin-text-primary, #0a1628)" }}
                    >
                      {c.dates(d)}
                      {d.monday === NEXT_FMF.monday ? (
                        <strong className="font-semibold"> · {c.nextTag}</strong>
                      ) : (
                        <span className="text-xs italic text-muted-foreground" data-testid="fmf-provisional">
                          {" "}
                          · {c.provisionalTag}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-center leading-relaxed" style={BODY_SERIF}>
                {c.datesNote}
              </p>
            </section>

            <Ornament />

            {/* FLOW */}
            <section className="space-y-5 max-w-md mx-auto" aria-label={c.flowLabel}>
              <SectionLabel>{c.flowLabel}</SectionLabel>
              <ol className="space-y-3 text-left">
                {c.flow.map((step, i) => (
                  <li key={step.name} className="flex items-baseline gap-3">
                    <span
                      className="text-lg font-bold bg-clip-text text-transparent shrink-0"
                      style={{ ...SERIF, ...LABEL_TEXT_STYLE }}
                    >
                      {i + 1}
                    </span>
                    <span
                      className="text-sm sm:text-base leading-relaxed"
                      style={{ color: "var(--skin-text-primary, #0a1628)" }}
                    >
                      <strong className="font-semibold">{step.name}</strong>
                      {step.text ? `: ${step.text}` : ""}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <Ornament />

            {/* PRICE + CTA */}
            <section className="text-center space-y-4" aria-label={c.priceLabel}>
              <SectionLabel>{c.priceLabel}</SectionLabel>
              <p
                className="font-serif"
                style={{
                  ...SERIF,
                  fontSize: "clamp(2.4rem, 8vw, 3.4rem)",
                  fontWeight: 700,
                  color: "var(--skin-text-primary, #0a1628)",
                }}
              >
                {MASTERMIND_PRICE}
              </p>
              <p className="text-sm italic" style={BODY_SERIF}>
                {c.priceNote}
              </p>
              {CTA_IS_PENDING && (
                <p className="text-sm font-semibold" style={{ color: "var(--skin-text-primary, #0a1628)" }}>
                  {c.pendingNote}
                </p>
              )}
              <div className="flex justify-center pt-2">
                <MastermindCta id="mastermind-cta-price" />
              </div>
            </section>

            {/* PRIVATE vs GROUP */}
            <p className="text-center text-sm leading-relaxed max-w-md mx-auto" style={BODY_SERIF}>
              {c.distinction}{" "}
              <a href="/ignite" className="underline underline-offset-4">
                {c.distinctionLink}
              </a>
              .
            </p>

            {/* Circles hosted by villagers: the Café's mastermind-kind and Weekly circles (circles spec §9.1). Renders nothing until one exists. */}
            <KindCircles kinds={MASTERMIND_CIRCLE_KINDS} heading={c.circlesHeading} />

            {/* BRIDGE */}
            <p className="text-center text-sm italic leading-relaxed" style={BODY_SERIF}>
              {c.bridgeLead}{" "}
              <Link to={READY_STEP_PATH} className="underline underline-offset-4">
                {c.bridgeLink}
              </Link>
              .
            </p>
          </div>
        </div>
      </GameShellV2>
    </>
  );
};

/* Same classes/styles as IgniteSession's primary CTA anchor. */
const MastermindCta = ({ id }: { id: string }) => {
  const { t } = useTranslation();
  return (
  <a
    href={MASTERMIND_CTA_HREF}
    id={id}
    {...(CTA_OPENS_NEW_TAB ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    className={cn(
      "group liquid-glass-dark cta-breath rounded-full",
      "inline-flex items-center justify-center gap-2",
      "px-6 sm:px-7 py-3.5 max-w-full",
      "text-sm sm:text-base font-semibold",
      "transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]",
      "focus-visible:ring-2 focus-visible:ring-white/40 outline-none",
    )}
    style={{
      ...SERIF,
      color: "var(--skin-cta-text, rgba(245,245,250,0.98))",
      backgroundImage:
        "var(--skin-cta-bg, linear-gradient(135deg, rgba(10,22,40,0.72) 0%, rgba(26,30,58,0.62) 50%, rgba(10,22,40,0.72) 100%))",
      boxShadow:
        "var(--skin-cta-shadow, 0 0 18px -4px rgba(240,194,127,0.45), 0 10px 24px -10px rgba(10,22,40,0.5))",
      textShadow:
        "var(--skin-cta-text-shadow, 0 0 16px rgba(240,194,127,0.25), 0 1px 2px rgba(0,0,0,0.35))",
    }}
  >
    <span style={{ textTransform: "uppercase", letterSpacing: "0.12em", fontSize: "0.88em" }}>
      {CTA_IS_PENDING
        ? tr(t, "fmfPage.ctaLabelPending", MASTERMIND_COPY.ctaLabelPending)
        : tr(t, "fmfPage.ctaLabel", MASTERMIND_COPY.ctaLabel)}
    </span>
    <ArrowRight
      className="w-4 h-4 ml-0.5 transition-transform duration-300 group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  </a>
  );
};

export default Mastermind;
