import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import { getVillageElement, type ElementKey } from "@/data/villagePlaces";
import { ELEMENT_ROUTES } from "@/data/elementRoutes";
import { tr } from "@/lib/villageCopy";
import QuarterSign from "@/components/game/QuarterSign";

/**
 * The element sign as a one-tap link to its short address (row 8c slice 1): `/ether` `/air`
 * `/water` `/fire` `/earth`, each a redirect to the element's main place. Always a sibling of a
 * place's own link or button, never inside it (a link in a link is invalid). The drawing is the
 * unchanged QuarterSign; the only new text is the aria-label «<Element>: <Place>».
 *
 * Tap target: `hit` 44 (default) is 44×44 px; `hit` 24 is for the collapsed desktop rail, where a
 * 44 px target in the corner of a 48 px chip would cover the chip itself.
 */
export const elementShortcutLabel = (element: ElementKey, t?: Parameters<typeof tr>[0]): string => {
  const { name } = getVillageElement(element);
  return tr(t, `village.elementShortcut.${element}`, `${name}: ${ELEMENT_ROUTES[element].place}`);
};

export const ElementShortcut = ({
  element,
  lit,
  size = 16,
  hit = 44,
  className,
  signClassName,
}: {
  element: ElementKey;
  lit: boolean;
  size?: number;
  hit?: 44 | 24;
  className?: string;
  signClassName?: string;
}) => {
  const { t } = useTranslation();
  return (
    <Link
      to={ELEMENT_ROUTES[element].path}
      aria-label={elementShortcutLabel(element, t)}
      data-element-shortcut={element}
      className={cn(
        "element-shortcut inline-flex items-center justify-center rounded-full flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]/60",
        hit === 44 ? "min-w-[44px] min-h-[44px]" : "min-w-[24px] min-h-[24px]",
        className,
      )}
    >
      <QuarterSign element={element} lit={lit} size={size} className={signClassName} />
    </Link>
  );
};

export default ElementShortcut;
