import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GameShellV2 from "@/components/game/GameShellV2";
import ErrorBoundary from "@/components/ErrorBoundary";
import { PLACE_BACK_LINK_CLASS, PLACE_TITLE_CLASS } from "@/components/game/VillagePlaceHeader";
import CardLines from "@/components/CardLines";
import PriceSelect from "@/components/shop/PriceSelect";
import { cardLabel, type CardLine } from "@/lib/cardLines";
import { SHOP_ROUTE } from "@/data/placeRooms";
import {
  FOR_WHOM_MAX,
  HOW_MAX,
  LISTING_NAME_MAX,
  SHIFT_MAX,
  SHOP_HEADLINE_MAX,
  SHOP_NAME_MAX,
  loadDraft,
  saveDraft,
  type ShopDraft,
} from "@/lib/shopDraft";
import { PRICE_FIELD, PRICE_WAYS, checkPrices, formatPrice, visitorPrice, type PriceWay } from "@/lib/shopPrices";
import "./Shop.css";

/**
 * «Open my shop»: the owner's page (docs/specs/shop/editor.md §3, §4, §7 and the price dropdown of §10).
 * Phase A (§8): the draft stays on this device; there is no storage and no payment here (rule 7), so
 * nothing is written to the database and no migration is needed.
 *
 * One page, the preview first on a wide screen and under the form on a phone. Two groups: the sign
 * (name, headline) and the first listing (its name and the three prices).
 */
const ShopOpen = () => {
  const { t } = useTranslation();
  const [draft, setDraft] = useState<ShopDraft>(() => loadDraft());
  const [saved, setSaved] = useState<"idle" | "saved" | "failed">("idle");

  const set = <K extends keyof ShopDraft>(key: K, value: ShopDraft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved("idle");
  };

  const problem = useMemo(
    () => checkPrices({ price_ai: draft.price_ai, price_author: draft.price_author, price_container: draft.price_container }),
    [draft.price_ai, draft.price_author, draft.price_container],
  );
  const errorFor = (way: PriceWay): string | undefined => {
    if (!("field" in problem) || problem.field !== way) return undefined;
    return problem.reason === "order"
      ? t("shop.price.errorOrder", { field: t(`shop.price.${way}.short`), other: t(`shop.price.${problem.other}.short`) })
      : t("shop.price.errorLadder", { field: t(`shop.price.${way}.short`) });
  };

  // Row 22: the listing card's three lines. An empty one shows its example in grey, so the card
  // always reads For whom · How it works · The shift (docs/specs/shop/concept.md law L9).
  const lines: CardLine[] = [
    { key: "forWhom", label: cardLabel("forWhom", t), text: draft.forWhom.trim() || t("shop.preview.forWhomPlaceholder"), muted: !draft.forWhom.trim() },
    { key: "how", label: cardLabel("how", t), text: draft.how.trim() || t("shop.preview.howPlaceholder"), muted: !draft.how.trim() },
    { key: "shift", label: cardLabel("shift", t), text: draft.shift.trim() || t("shop.preview.shiftPlaceholder"), muted: !draft.shift.trim() },
  ];

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Rule 2: a choice that breaks the order is refused; the message already stands under the field.
    if (!problem.ok) return;
    setSaved(saveDraft(draft) ? "saved" : "failed");
  };

  const shown = (n: number | null): string => {
    switch (visitorPrice(n)) {
      case "not-offered":
        return t("shop.preview.notOffered");
      case "free":
        return t("shop.preview.free");
      case "opens-later":
        return t("shop.preview.opensLater");
      default:
        return formatPrice(n as number);
    }
  };

  return (
    <GameShellV2>
      <ErrorBoundary>
        <main className="shop shop--open" aria-labelledby="shop-open-title">
          <div className="shop__wrap shop__wrap--open">
            <header className="shop__head">
              <Link to={SHOP_ROUTE} className={PLACE_BACK_LINK_CLASS}>
                {t("shop.backShop")}
              </Link>
              <h1 id="shop-open-title" className={`${PLACE_TITLE_CLASS} shop__title`}>
                {t("shop.open.title")}
              </h1>
              <p className="shop__sub">{t("shop.open.sub")}</p>
            </header>

            <form className="shop-form" onSubmit={onSubmit} noValidate>
              <fieldset className="shop-group">
                <legend className="shop-group__legend">{t("shop.open.signGroup")}</legend>
                <div className="shop-field">
                  <label className="shop-field__label" htmlFor="shop-name">{t("shop.open.name")}</label>
                  <input
                    id="shop-name"
                    className="shop-input"
                    type="text"
                    maxLength={SHOP_NAME_MAX}
                    autoComplete="off"
                    value={draft.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                  <p className="shop-field__hint">{t("shop.open.nameHint", { max: SHOP_NAME_MAX })}</p>
                </div>
                <div className="shop-field">
                  <label className="shop-field__label" htmlFor="shop-headline">{t("shop.open.headline")}</label>
                  <input
                    id="shop-headline"
                    className="shop-input"
                    type="text"
                    maxLength={SHOP_HEADLINE_MAX}
                    autoComplete="off"
                    value={draft.headline}
                    onChange={(e) => set("headline", e.target.value)}
                  />
                  <p className="shop-field__hint">{t("shop.open.headlineHint", { max: SHOP_HEADLINE_MAX })}</p>
                </div>
              </fieldset>

              <fieldset className="shop-group">
                <legend className="shop-group__legend">{t("shop.open.listingGroup")}</legend>
                <div className="shop-field">
                  <label className="shop-field__label" htmlFor="shop-listing">{t("shop.open.listing")}</label>
                  <input
                    id="shop-listing"
                    className="shop-input"
                    type="text"
                    maxLength={LISTING_NAME_MAX}
                    autoComplete="off"
                    value={draft.listing}
                    onChange={(e) => set("listing", e.target.value)}
                  />
                  <p className="shop-field__hint">{t("shop.open.listingHint")}</p>
                </div>

                <div className="shop-field">
                  <label className="shop-field__label" htmlFor="shop-for-whom">{t("shop.open.forWhom")}</label>
                  <input
                    id="shop-for-whom"
                    className="shop-input"
                    type="text"
                    maxLength={FOR_WHOM_MAX}
                    autoComplete="off"
                    value={draft.forWhom}
                    onChange={(e) => set("forWhom", e.target.value)}
                  />
                  <p className="shop-field__hint">{t("shop.open.forWhomHint", { max: FOR_WHOM_MAX })}</p>
                </div>
                <div className="shop-field">
                  <label className="shop-field__label" htmlFor="shop-how">{t("shop.open.how")}</label>
                  <input
                    id="shop-how"
                    className="shop-input"
                    type="text"
                    maxLength={HOW_MAX}
                    autoComplete="off"
                    value={draft.how}
                    onChange={(e) => set("how", e.target.value)}
                  />
                  <p className="shop-field__hint">{t("shop.open.howHint", { max: HOW_MAX })}</p>
                </div>
                <div className="shop-field">
                  <label className="shop-field__label" htmlFor="shop-shift">{t("shop.open.shift")}</label>
                  <textarea
                    id="shop-shift"
                    className="shop-input shop-input--area"
                    rows={3}
                    maxLength={SHIFT_MAX}
                    value={draft.shift}
                    onChange={(e) => set("shift", e.target.value)}
                  />
                  <p className="shop-field__hint">{t("shop.open.shiftHint", { max: SHIFT_MAX })}</p>
                </div>

                {PRICE_WAYS.map((way) => (
                  <PriceSelect
                    key={way}
                    way={way}
                    value={draft[PRICE_FIELD[way]]}
                    onChange={(next) => set(PRICE_FIELD[way], next as never)}
                    error={errorFor(way)}
                  />
                ))}
              </fieldset>

              <div className="shop-actions">
                <button type="submit" className="shop-btn shop-btn--gold" disabled={!problem.ok}>
                  {t("shop.open.keep")}
                </button>
                <p className="shop-actions__status" role="status" aria-live="polite">
                  {saved === "saved" ? t("shop.open.savedLine") : saved === "failed" ? t("shop.open.failedLine") : ""}
                </p>
                <p className="shop-actions__note">{t("shop.open.draftNote")}</p>
              </div>
            </form>

            <aside className="shop-preview" aria-label={t("shop.preview.label")} data-testid="shop-preview">
              <p className="shop-preview__cap">{t("shop.preview.label")}</p>
              <div className="shop-card">
                <p className="shop-card__name">{draft.name.trim() || t("shop.preview.namePlaceholder")}</p>
                <p className="shop-card__headline">{draft.headline.trim() || t("shop.preview.headlinePlaceholder")}</p>
                <div className="shop-card__listing">
                  <p className="shop-card__listing-name">{draft.listing.trim() || t("shop.preview.listingPlaceholder")}</p>
                  <CardLines
                    lines={lines}
                    testId="shop-card-lines"
                    className="shop-card__lines"
                    rowClassName="shop-card__line"
                    labelClassName="shop-card__line-label"
                    textClassName="shop-card__line-text"
                  />
                  <ul className="shop-card__ways">
                    {PRICE_WAYS.map((way) => (
                      <li key={way} data-way={way}>
                        <span>{t(`shop.price.${way}.short`)}</span>
                        <span>{shown(draft[PRICE_FIELD[way]])}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </ErrorBoundary>
    </GameShellV2>
  );
};

export default ShopOpen;
