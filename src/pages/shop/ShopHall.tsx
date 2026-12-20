import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import ErrorBoundary from "@/components/ErrorBoundary";
import { PLACE_BACK_LINK_CLASS, PLACE_TITLE_CLASS } from "@/components/game/VillagePlaceHeader";
import { SHOP_OPEN_ROUTE } from "@/data/placeRooms";
import CardLines from "@/components/CardLines";
import { cardLabel, shiftText, type CardLine } from "@/lib/cardLines";
import { EXAMPLE_PRICES, formatPrice } from "@/lib/shopPrices";
import "./Shop.css";

/**
 * The Shop: the hall where people's shops stand (docs/specs/shop/shop-of-shops.md, roadmap row 8).
 * It is the Market place deepened, reached by the «Shop» door in the Market's pane in the Village.
 *
 * Law S1: the hall adds nothing a shop does not need. Today no shop stands yet, so the hall is the
 * «empty wing» state of §5: one image, one sentence, one button. No invented shops and no invented
 * faces (law S2): a storefront appears here only when a real person has opened one.
 * The look is read from Sasha's photos (docs/specs/shop/inspiration/): whitewashed arches, blue niches,
 * the last gold light on the wall.
 */
/** The three lines of an example card (law L9): the words live in the catalog under `shop.hall.ways.<way>.*`. */
const exampleLines = (way: string, t: TFunction): CardLine[] => {
  const k = (part: string) => String(t(`shop.hall.ways.${way}.${part}`));
  return [
    { key: "forWhom", label: cardLabel("forWhom", t), text: k("forWhom") },
    { key: "how", label: cardLabel("how", t), text: k("how") },
    { key: "shift", label: cardLabel("shift", t), text: shiftText({ when: k("when"), before: k("before"), after: k("after") }, t) },
  ];
};

const ShopHall = () => {
  const { t } = useTranslation();
  return (
    <GameShellV2>
      <ErrorBoundary>
        <main className="shop shop--hall" aria-labelledby="shop-title">
          {/* pb: room under the last control for the «Chat with us» pill (--chat-clearance) */}
          <div className="shop__wrap">
            <header className="shop__head">
              <Link to="/village/market" className={PLACE_BACK_LINK_CLASS}>
                {t("shop.backMarket")}
              </Link>
              <h1 id="shop-title" className={`${PLACE_TITLE_CLASS} shop__title`}>
                {t("shop.title")}
              </h1>
              <p className="shop__ladder" data-testid="shop-ladder">{t("shop.hall.ladder")}</p>
            </header>

            <figure className="shop-arch" data-testid="shop-arch">
              <picture>
                <source srcSet="/game/shop/arch-640.webp" media="(max-width: 600px)" type="image/webp" />
                <img
                  className="shop-arch__img"
                  src="/game/shop/arch-960.webp"
                  width={960}
                  height={1200}
                  alt={t("shop.hall.imageAlt")}
                />
              </picture>
              <span className="shop-arch__light" aria-hidden="true" />
            </figure>

            <section className="shop__body" aria-label={t("shop.hall.wing")}>
              <h2 className="shop__headline">{t("shop.hall.headline")}</h2>
              <p className="shop-ways__cap" data-testid="shop-ways-cap">{t("shop.hall.example")}</p>
              <ul className="shop-ways" data-testid="shop-ways">
                {(["ai", "author", "container"] as const).map((way) => (
                  <li key={way} className="shop-ways__item">
                    <span className="shop-ways__name">{t(`shop.hall.ways.${way}.name`)}</span>
                    <span className="shop-ways__price" data-testid={`shop-example-${way}`}>
                      {EXAMPLE_PRICES[way] === 0 ? t("shop.preview.free") : formatPrice(EXAMPLE_PRICES[way])}
                    </span>
                    <CardLines
                      lines={exampleLines(way, t)}
                      testId={`shop-example-lines-${way}`}
                      className="shop-ways__lines"
                      rowClassName="shop-line"
                      labelClassName="shop-line__label"
                      textClassName="shop-line__text"
                    />
                  </li>
                ))}
              </ul>
              <div className="shop-bay" data-testid="shop-bay">
                <p className="shop-bay__line">{t("shop.hall.empty")}</p>
                <Link to={SHOP_OPEN_ROUTE} className="shop-btn shop-btn--gold">
                  {t("shop.hall.open")}
                </Link>
              </div>
            </section>
          </div>
        </main>
      </ErrorBoundary>
    </GameShellV2>
  );
};

export default ShopHall;
