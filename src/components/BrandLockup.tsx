import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { VILLAGE_MAP_PATH, isGameScreen, isVillageMap } from "@/lib/returnToVillage";
import { tr } from "@/lib/villageCopy";
import { useTaglineLockups } from "@/lib/taglineLockups";

/**
 * BrandLockup: the site logo, Sasha's gold hand-drawn mark of the language (I / Я / YO), alone.
 *
 * Row 26, judge FAIL round 3 (docs/02-strategy/judge-verdicts.md#row-26; Sasha 2026-12-22 on #794: «hand-drawn
 * gold mark as the only logo»): the old geometric medallion that sat beside the mark is gone. Its job, the way
 * back to the village, moves into the mark: on a game screen the mark leads to the village map and is named
 * «Back to village» (M and Esc still do the same); on a public page it leads home. One mark, one link.
 *
 * `height` is the only size knob (the mark files are cropped to the glyph, so image height = cap height).
 */
type BrandLockupProps = {
  /** Mark height in px. */
  height: number;
  /** Tooltip side (game screens only). */
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
  /**
   * The shell (rail, phone top bar) sets this: its mark always leads to the village, even on pages that mount
   * their own shell and are not classed as game screens by path (/start, /equilibrium, /build/karime).
   */
  toVillage?: boolean;
  /** Needed where the logo is the page's only brand name (aria-label of the home link). */
  homeLabel?: string;
};

export const BrandLockup = ({ height, side = "bottom", className, toVillage, homeLabel }: BrandLockupProps) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { mark, alt } = useTaglineLockups();
  const inGame = toVillage ?? isGameScreen(pathname);
  const villageLabel = tr(t, "village.medallionBack", "Back to village");
  const homeName = homeLabel ?? t("spacesRail.homeAria", { brand: "Find Your Top Talent", defaultValue: "{{brand}} home" });
  const link = (
    <Link
      to={inGame ? VILLAGE_MAP_PATH : "/"}
      aria-label={inGame ? villageLabel : `${alt}: ${homeName}`}
      aria-current={inGame && isVillageMap(pathname) ? "page" : undefined}
      data-brand-lockup=""
      className={cn(
        "group flex-none inline-grid place-items-center min-w-[44px] min-h-[44px] transition-opacity hover:opacity-90",
        className,
      )}
    >
      <img
        src={mark}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
        style={{ height, filter: "drop-shadow(0 0 8px rgba(244, 212, 114, 0.3))" }}
      />
    </Link>
  );
  if (!inGame) return link;
  // Own provider: the mark renders in shells and tests that do not mount the app-wide one.
  return (
    <TooltipProvider delayDuration={250}>
      <Tooltip>
        <TooltipTrigger asChild>{link}</TooltipTrigger>
        <TooltipContent side={side}>{villageLabel}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default BrandLockup;
