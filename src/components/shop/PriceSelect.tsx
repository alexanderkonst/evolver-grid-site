import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import { PRICE_LADDER, formatPrice, isPriceStep, optionLabel, type PriceWay } from "@/lib/shopPrices";

/**
 * One price dropdown of a listing (docs/specs/shop/editor.md §10): a native select of the Fibonacci
 * ladder, nothing typed. `value` null = the way is not offered. A price off the ladder (a live 555,
 * 1,111 …) is shown read-only with «Choose a step»; nothing changes until the owner chooses (rule 5).
 */
type Props = {
  way: PriceWay;
  value: number | null;
  onChange: (next: number | null) => void;
  /** The one sentence naming what to change (rule 2), shown under the field. */
  error?: string;
};

const PriceSelect = ({ way, value, onChange, error }: Props) => {
  const { t } = useTranslation();
  const id = useId();
  const [choosing, setChoosing] = useState(false);
  const legacy = value !== null && !isPriceStep(value) && !choosing;
  const describedBy = [`${id}-hint`, `${id}-note`, error ? `${id}-error` : null].filter(Boolean).join(" ");

  return (
    <div className="shop-field" data-way={way} data-invalid={error ? "true" : undefined}>
      <label className="shop-field__label" htmlFor={id}>
        {t(`shop.price.${way}.label`)}
      </label>

      {legacy ? (
        <div className="shop-legacy" id={id} role="group" aria-describedby={describedBy}>
          <p className="shop-legacy__now">{t("shop.price.legacy", { price: formatPrice(value) })}</p>
          <button type="button" className="shop-btn shop-btn--quiet" onClick={() => setChoosing(true)}>
            {t("shop.price.chooseStep")}
          </button>
        </div>
      ) : (
        <div className="shop-select">
          <select
            id={id}
            className="shop-select__control"
            value={value === null ? "" : String(value)}
            onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
          >
            {/* The AI way is always offered (free by default); the other two can be switched off. */}
            {way !== "ai" && <option value="">{t("shop.price.notOffered")}</option>}
            {PRICE_LADDER.map((n) => (
              <option key={n} value={n}>
                {optionLabel(n, t("shop.price.free0"))}
              </option>
            ))}
          </select>
          <span className="shop-select__chevron" aria-hidden="true" />
        </div>
      )}

      <p className="shop-field__hint" id={`${id}-hint`}>
        {t(`shop.price.${way}.hint`)}
      </p>
      <p className="shop-field__note" id={`${id}-note`}>
        {t("shop.price.currencyNote")}
      </p>
      {error ? (
        <p className="shop-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default PriceSelect;
