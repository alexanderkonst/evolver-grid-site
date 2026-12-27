import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import MoonMedallion from "@/components/game/MoonMedallion";
import { useTaglineLockups } from "@/lib/taglineLockups";

/**
 * BrandLockup — the site logo as ONE lockup: the village medallion and the gold hand-drawn mark
 * of the language (I / Я / YO), on one optical height and one centre line.
 *
 * Row 26 (Sasha 2026-12-20 13:09 MST, on the live header: «Слишком большая буква и маленькое лого,
 * негармонично»): the medallion's diameter equals the letter's height (the mark files are cropped
 * to the glyph, so image height = cap height), the gap is a quarter of that height. `height` is the
 * only size knob; nothing else here is a magic number.
 *
 * The mark leads home, the medallion leads to the village (its own control, as before).
 */
export const LOCKUP_GAP = 0.25; // gap = 0.25 of the height
/** R12 layer 2 (QA report fix 1): both controls are at least 44 × 44 px. The mark is a narrow letter, so its link gets a 44 px floor in width too. */
export const LOCKUP_MIN_TAP = 44;

type BrandLockupProps = {
  /** Shared height in px: medallion diameter = letter height. */
  height: number;
  /** "row": medallion, then the letter. "column": the letter over the medallion (the 72 px rail). */
  layout?: "row" | "column";
  /** Tooltip side of the medallion. */
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
  /** Needed where the logo is the page's only brand name (aria-label of the home link). */
  homeLabel?: string;
};

export const BrandLockup = ({ height, layout = "row", side = "bottom", className, homeLabel }: BrandLockupProps) => {
  const { t } = useTranslation();
  const { mark, alt } = useTaglineLockups();
  const size = Math.max(height, LOCKUP_MIN_TAP);
  const gap = Math.round(size * LOCKUP_GAP);
  const label = homeLabel ?? t("spacesRail.homeAria", { brand: "Find Your Top Talent", defaultValue: "{{brand}} home" });
  const markLink = (
    <Link
      to="/"
      aria-label={`${alt}: ${label}`}
      className="group flex-none grid place-items-center transition-opacity hover:opacity-90"
      style={{ height: size, minWidth: LOCKUP_MIN_TAP }}
    >
      <img
        src={mark}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
        style={{ height: size, filter: "drop-shadow(0 0 8px rgba(244, 212, 114, 0.3))" }}
      />
    </Link>
  );
  const medallion = <MoonMedallion size={size} side={side} />;
  return (
    <div
      data-brand-lockup=""
      className={cn(layout === "row" ? "flex flex-row items-center" : "flex flex-col items-center", className)}
      style={{ gap }}
    >
      {layout === "row" ? (
        <>
          {medallion}
          {markLink}
        </>
      ) : (
        <>
          {markLink}
          {medallion}
        </>
      )}
    </div>
  );
};

export default BrandLockup;
