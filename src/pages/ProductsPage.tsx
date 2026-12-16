/**
 * /products: door 6 of the six (issue #699): etalons, phase-shift technologies and products as one
 * story (insight → shift → etalon → product → button), in the shape of meta-template §9a:
 * door (hero) → rabbit hole → the catalogue. /library is reached from inside the door; every old
 * route and product subroute is untouched. Catalogue below the hole: Ignite's editorial grammar.
 */
import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import { marketDoor } from "@/data/marketDoorCopy";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import Door from "@/components/doors/Door";
import RabbitHole, { type HoleNode } from "@/components/doors/RabbitHole";
import OtherDoors from "@/components/doors/OtherDoors";
import { useHoleLabels } from "@/components/doors/useHoleLabels";
import "@/components/doors/doors.css";
import { ProductCta, ProductEyebrow, ProductLanding } from "@/components/products/ProductLanding";
import { Ornament } from "@/lib/landingDesign";
import { cn } from "@/lib/utils";

const TELEGRAM_CONVERSATION = "https://t.me/integralevolution";

interface ProductLinkDef {
  href: string;
  external: boolean;
  ctaKey: "cta" | "cta2";
}

interface ProductCardDef {
  key: string;
  links: ProductLinkDef[];
}

// Order, names, prices and links follow docs/04-products/product_brief.md:
// the eight-step transformational path first, then the other offers. A card with no link has none in the brief.
const CARDS: ProductCardDef[] = [
  { key: "quiz", links: [{ href: "/quiz", external: false, ctaKey: "cta" }] },
  {
    key: "zog",
    links: [
      { href: "https://ancient-william-0f8.notion.site/THE-ZONE-OF-GENIUS-PROGRAM-10981c75c23680cdb971df7314d07eda", external: true, ctaKey: "cta" },
      { href: "https://nas.com/founder-academy/sessions/zone-of-genius-live-session", external: true, ctaKey: "cta2" },
    ],
  },
  {
    key: "fmf",
    links: [
      { href: "/ignite", external: false, ctaKey: "cta" },
      { href: "/build/fmf", external: false, ctaKey: "cta2" },
    ],
  },
  { key: "pmfCore", links: [{ href: "/products/pmf-core", external: false, ctaKey: "cta" }] },
  { key: "pmf", links: [{ href: "/products/pmf", external: false, ctaKey: "cta" }] },
  { key: "evolution", links: [{ href: "/products/crossing", external: false, ctaKey: "cta" }] },
  { key: "vector", links: [{ href: "/products/vector", external: false, ctaKey: "cta" }] },
  { key: "collective", links: [{ href: "/collective", external: false, ctaKey: "cta" }] },
  { key: "forClients", links: [] },
  { key: "license", links: [] },
  { key: "profile", links: [{ href: "/", external: false, ctaKey: "cta" }] },
  { key: "matchmaking", links: [{ href: "/game/collaborate/matches", external: false, ctaKey: "cta" }] },
  { key: "whiteLabel", links: [{ href: "/proposalforwegoodovahere", external: false, ctaKey: "cta" }] },
  { key: "aiTraining", links: [] },
  { key: "equilibrium", links: [{ href: "/build/equilibrium", external: false, ctaKey: "cta" }] },
  { key: "mystery", links: [{ href: "https://nas.com/founder-academy/products/pugb/view", external: true, ctaKey: "cta" }] },
  { key: "cockpit", links: [{ href: "/build/cockpit", external: false, ctaKey: "cta" }] },
];

// Products that were on /products before the brief and are not in it. Kept as-is, shown muted, no CTA.
const RD_CARDS: ProductCardDef[] = [
  { key: "card7", links: [] },
  { key: "card8", links: [] },
  { key: "card10", links: [] },
];

const ProductCard = ({ def, muted = false }: { def: ProductCardDef; muted?: boolean }) => {
  const { t, i18n } = useTranslation();
  const name = t(`products.${def.key}.name`);
  // Market door (2026-10-30): the promise is the shared experience; the method keeps its name.
  const line =
    def.key === "fmf" ? marketDoor("productsFmfLine", i18n.resolvedLanguage)
    : def.key === "pmf" ? marketDoor("productsPmfLine", i18n.resolvedLanguage)
    : t(`products.${def.key}.line`);

  return (
    <article
      className={cn("liquid-glass-strong rounded-[2.5rem] p-7 md:p-9 space-y-5", muted && "opacity-60")}
      aria-labelledby={`${def.key}-title`}
    >
      <div className="space-y-3">
        <ProductEyebrow>{t(`products.${def.key}.badge`)}</ProductEyebrow>
        <h2 id={`${def.key}-title`} className="product-title text-2xl sm:text-3xl">{name}</h2>
        <p className="product-body text-base italic">{line}</p>
      </div>
      <p className="product-body text-base">{t(`products.${def.key}.body`)}</p>
      {def.links.length > 0 && (
        <div className="pt-1 flex flex-wrap gap-3">
          {def.links.map(link => (
            <ProductCta key={link.ctaKey} href={link.href} external={link.external}>
              {t(`products.${def.key}.${link.ctaKey}`)}
            </ProductCta>
          ))}
        </div>
      )}
    </article>
  );
};

const CATALOGUE_ID = "products-catalogue";

const ProductsPage = () => {
  const { t } = useTranslation();
  const holeLabels = useHoleLabels();

  const hole: HoleNode = {
    title: t("productsDoor.holeTitle"),
    cards: [
      {
        title: t("productsDoor.cards.insight.title"),
        body: t("productsDoor.cards.insight.body"),
        action: { label: t("productsDoor.cards.insight.action"), href: "/library" },
      },
      {
        title: t("productsDoor.cards.shift.title"),
        body: t("productsDoor.cards.shift.body"),
        action: { label: t("productsDoor.cards.shift.action"), href: "/library" },
      },
      {
        title: t("productsDoor.cards.etalon.title"),
        body: t("productsDoor.cards.etalon.body"),
        action: { label: t("productsDoor.cards.etalon.action"), href: `#${CATALOGUE_ID}` },
      },
      {
        title: t("productsDoor.cards.product.title"),
        body: t("productsDoor.cards.product.body"),
        action: { label: t("productsDoor.cards.product.action"), href: `#${CATALOGUE_ID}` },
      },
    ],
  };

  return (
    <>
      <SEO title={t("products.title")} description={t("products.seoDescription")} path="/products" />
      <ProductLanding
        className="door6-page"
        before={
          <div className="door6">
            <Door
              name={t("productsDoor.name")}
              fn={t("productsDoor.fn")}
              action={{ label: t("productsDoor.cta"), href: `#${CATALOGUE_ID}` }}
              holeId="products-hole"
              arrowLabel={t("productsDoor.arrow")}
              image="orb"
            />
            <RabbitHole id="products-hole" root={hole} labels={holeLabels} />
          </div>
        }
      >
        <header id={CATALOGUE_ID} className="text-center space-y-4 pt-4 scroll-mt-6">
          <ProductEyebrow>{t("products.eyebrow")}</ProductEyebrow>
          <h2 className="product-title text-3xl sm:text-4xl">{t("products.title")}</h2>
          <p className="product-body text-base sm:text-lg italic max-w-md mx-auto">{t("products.intro")}</p>
          <Ornament />
        </header>

        <section className="text-center space-y-4 max-w-lg mx-auto" aria-labelledby="products-summary">
          <ProductEyebrow>{t("products.summaryEyebrow")}</ProductEyebrow>
          <details className="group liquid-glass rounded-2xl text-left">
            <summary className="product-summary cursor-pointer list-none p-5 rounded-2xl">
              <h2 id="products-summary" className="product-title text-2xl flex items-center justify-between gap-4">
                {t("products.summaryHeading")}
                <ChevronDown className="w-4 h-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </h2>
            </summary>
            <p className="product-body text-base px-5 pb-5">{t("products.summaryBody")}</p>
          </details>
        </section>

        <Ornament />

        <div className="space-y-6 md:space-y-8">
          {CARDS.map(def => (
            <Fragment key={def.key}>
              <ProductCard def={def} />
              {def.key === "profile" && (
                <p className="product-body text-sm italic max-w-md mx-auto text-center">
                  <span className="font-semibold not-italic">{t("products.aiCreditsHeading")}.</span> {t("products.aiCreditsBody")}
                </p>
              )}
            </Fragment>
          ))}
        </div>

        <section className="space-y-6 md:space-y-8" aria-labelledby="products-rd">
          <div className="text-center space-y-3">
            <ProductEyebrow>{t("products.rdEyebrow")}</ProductEyebrow>
            <h2 id="products-rd" className="product-title text-3xl">{t("products.rdHeading")}</h2>
            <p className="product-body text-base italic max-w-md mx-auto">{t("products.rdIntro")}</p>
          </div>
          {RD_CARDS.map(def => <ProductCard key={def.key} def={def} muted />)}
        </section>

        <section className="text-center space-y-4" aria-labelledby="products-library">
          <ProductEyebrow>{t("library.growthSequence")}</ProductEyebrow>
          <h2 id="products-library" className="product-title text-2xl">{t("productsDoor.library.heading")}</h2>
          <p className="product-body text-base italic max-w-md mx-auto">{t("library.indexIntro")}</p>
          <div>
            <Link to="/library" className="product-quiet-link text-sm">{t("productsDoor.library.link")}</Link>
          </div>
        </section>

        <OtherDoors current="shifts" />

        <footer className="text-center space-y-6 pb-8">
          <Ornament />
          <p className="product-body text-sm italic max-w-md mx-auto">
            {t("products.closingBefore")}
            <a href={TELEGRAM_CONVERSATION} target="_blank" rel="noopener noreferrer" className="product-quiet-link">
              {t("products.closingLink")}
            </a>
            {t("products.closingAfter")}
          </p>
        </footer>
      </ProductLanding>
    </>
  );
};

export default ProductsPage;
