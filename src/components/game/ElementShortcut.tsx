import { Link, useLocation } from "react-router-dom";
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
 * unchanged QuarterSign; the aria-label is «<Element>: <Place>».
 *
 * One name for every element: Ether, Air, Water, Fire, Earth (never «Aether»). The name is written
 * under the sign (`showName`) wherever there is room, from `instrument.body.<key>` (en, ru, es);
 * the collapsed rail has no room, so there the name is the tooltip and the aria-label only.
 *
 * Tap target: `hit` 44 (default) is 44×44 px; `hit` 24 is for the collapsed desktop rail, where a
 * 44 px target in the corner of a 48 px chip would cover the chip itself.
 *
 * On the page the address lands on, the link would point at the page you are already on and look
 * dead, so there it is the same sign and name without a link (`data-element-here`).
 */
export const elementShortcutLabel = (element: ElementKey, t?: Parameters<typeof tr>[0]): string => {
  const { name } = getVillageElement(element);
  return tr(t, `village.elementShortcut.${element}`, `${name}: ${ELEMENT_ROUTES[element].place}`);
};

/** The element's one visible name, in the player's language («Ether» / «Эфир» / «Éter»). */
export const elementName = (element: ElementKey, t?: Parameters<typeof tr>[0]): string =>
  tr(t, `instrument.body.${element}`, getVillageElement(element).name);

export const ElementShortcut = ({
  element,
  lit,
  size = 16,
  hit = 44,
  showName = true,
  nameClassName,
  className,
  signClassName,
  inert = false,
}: {
  element: ElementKey;
  lit: boolean;
  size?: number;
  hit?: 44 | 24;
  /** Write the element's name under the sign. False only where it cannot fit (collapsed rail). */
  showName?: boolean;
  nameClassName?: string;
  className?: string;
  signClassName?: string;
  /**
   * A sign with no link: a span, hidden from assistive tech, that takes no tap. Row 12 layer 3: in the collapsed
   * rail the 24 px link sat on the corner of the 48 px place chip and took the taps meant for it.
   */
  inert?: boolean;
}) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const label = elementShortcutLabel(element, t);
  const here = ELEMENT_ROUTES[element].here.includes(pathname.replace(/\/+$/, "") || "/");
  const classes = cn(
    "element-shortcut inline-flex flex-col items-center justify-center rounded-full flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]/60",
    hit === 44 ? "min-w-[44px] min-h-[44px]" : "min-w-[24px] min-h-[24px]",
    className,
  );
  const body = (
    <>
      <QuarterSign element={element} lit={lit} size={size} className={signClassName} />
      {showName ? (
        <span
          data-element-name={element}
          // The quarter's own accent (AA on the night scene and the rail), on a soft shadow so it reads over the map.
          style={{ color: getVillageElement(element).color, textShadow: "0 0 6px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)" }}
          className={cn("element-shortcut__name block text-[11px] leading-[1.1] tracking-[0.08em] uppercase whitespace-nowrap", nameClassName)}
        >
          {elementName(element, t)}
        </span>
      ) : null}
    </>
  );

  if (inert) {
    return (
      <span data-element-shortcut-inert={element} aria-hidden="true" className={cn(classes, "pointer-events-none")}>
        {body}
      </span>
    );
  }
  if (here) {
    return (
      <span data-element-shortcut-here={element} title={label} className={classes}>
        {body}
      </span>
    );
  }
  return (
    <Link
      to={ELEMENT_ROUTES[element].path}
      aria-label={label}
      title={label}
      data-element-shortcut={element}
      className={classes}
    >
      {body}
    </Link>
  );
};

export default ElementShortcut;
