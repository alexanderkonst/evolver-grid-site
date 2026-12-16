import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/**
 * RabbitHole: «Hero's Journey to <the shift>» as a stack of cards hung on the screen
 * (meta-template §9a, v3.5; reference rendering docs/specs/door-rabbit-hole/demo.html).
 *
 * - All card contents are heavily blurred: only the layout reads. The top card carries «tap to open».
 * - Up to four cards show in the stack. Tapping opens the top card only; each next tap opens the next.
 * - Nesting = depth: a card may open into its own stack (`kids`). Depth is how far we go into detail
 *   and embodiment, never a score or a level of the person (map 2.9).
 * - Every card at depth n links to its stack at depth n+1 (`kids`) or to the button that does it (`action`).
 */

export interface HoleCard {
  title: string;
  /** What the card shows once opened: a line or two. */
  body?: string;
  /** Deeper stack: how this step is done. */
  kids?: HoleNode;
  /** The button that does it (depth ≥ 1 leaf). */
  action?: { label: string; href: string; external?: boolean };
}

export interface HoleNode {
  title: string;
  cards: HoleCard[];
}

export interface HoleLabels {
  tapToOpen: string;
  cardOf: (i: number, n: number) => string;
  deeper: string;
  openedCount: (opened: number, n: number) => string;
  nextHint: (i: number, n: number) => string;
  lastHint: string;
  back: string;
}

export const EN_LABELS: HoleLabels = {
  tapToOpen: "Tap to open",
  cardOf: (i, n) => `Card ${i} of ${n}`,
  deeper: "Go deeper ↓",
  openedCount: (o, n) => `${o} of ${n} opened`,
  nextHint: (i, n) => `Tap the card for the next one · ${i} of ${n}`,
  lastHint: "Last card · tap to start over",
  back: "Back",
};

const VISIBLE = 4;

export default function RabbitHole({ id, root, labels = EN_LABELS }: { id: string; root: HoleNode; labels?: HoleLabels }) {
  const [path, setPath] = useState<HoleNode[]>([root]);
  const [top, setTop] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const topRef = useRef<HTMLButtonElement>(null);
  const moved = useRef(false);

  const node = path[path.length - 1];
  const n = node.cards.length;

  // After a tap or a change of depth, keep keyboard focus on the new top card.
  useEffect(() => {
    if (moved.current) topRef.current?.focus({ preventScroll: true });
  }, [top, isOpen, path]);

  const go = (next: HoleNode[]) => {
    moved.current = true;
    setPath(next);
    setTop(0);
    setIsOpen(false);
  };

  const tap = () => {
    moved.current = true;
    if (!isOpen) setIsOpen(true);
    else if (top < n - 1) { setTop(top + 1); setIsOpen(false); }
    else { setTop(0); setIsOpen(false); }
  };

  const status = isOpen
    ? top < n - 1 ? labels.nextHint(top + 1, n) : labels.lastHint
    : labels.openedCount(top, n);

  return (
    <section className="hole" id={id} aria-label={root.title}>
      <h2 className="hole__title">{root.title}</h2>
      <nav className="hole__crumbs" aria-label="Depth">
        {path.map((p, i) =>
          i < path.length - 1 ? (
            <span key={i}>
              <button type="button" className="hole__crumb" onClick={() => go(path.slice(0, i + 1))}>
                {i === 0 ? labels.back : p.title}
              </button>
              <span aria-hidden="true"> › </span>
            </span>
          ) : (
            <span key={i} aria-current="step">{i === 0 ? "" : p.title}</span>
          ),
        )}
      </nav>

      <div className="hole__stack">
        {node.cards.map((c, i) => {
          const k = i - top;
          const opened = i < top || (i === top && isOpen);
          const isTop = k === 0;
          const style: React.CSSProperties =
            k < 0
              ? { opacity: 0, pointerEvents: "none", transform: "translateX(-120%) rotate(-8deg)", zIndex: 0 }
              : {
                  zIndex: 100 - k,
                  opacity: k < VISIBLE ? 1 : 0,
                  transform: k === 0 ? "none" : `translateY(${k * 14}px) scale(${1 - k * 0.05}) rotate(${k % 2 ? 1.5 : -1.5}deg)`,
                };
          return (
            <div
              key={`${path.length}-${i}`}
              className={`hole__card${opened ? " is-open" : ""}`}
              style={style}
              aria-hidden={!isTop || undefined}
            >
              <div className="hole__c">
                <span className="hole__tag">{labels.cardOf(i + 1, n)}</span>
                <h3>{c.title}</h3>
                <div className="hole__img" aria-hidden="true" />
                {c.body ? <p className="hole__body">{c.body}</p> : <><div className="hole__ln" /><div className="hole__ln hole__ln--s" /></>}
                {opened && isTop && c.action && (
                  c.action.external || c.action.href.startsWith("#") ? (
                    <a
                      className="hole__act"
                      href={c.action.href}
                      {...(c.action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {c.action.label}
                    </a>
                  ) : (
                    <Link className="hole__act" to={c.action.href}>{c.action.label}</Link>
                  )
                )}
                {opened && isTop && c.kids && (
                  <button type="button" className="hole__deeper" onClick={() => go([...path, c.kids!])}>
                    {labels.deeper}
                  </button>
                )}
              </div>
              {isTop && !isOpen && <span className="hole__pill" aria-hidden="true">{labels.tapToOpen}</span>}
              {isTop && (
                <button
                  type="button"
                  ref={topRef}
                  className="hole__tap"
                  onClick={tap}
                  aria-label={isOpen ? (top < n - 1 ? labels.nextHint(top + 1, n) : labels.lastHint) : `${labels.tapToOpen}: ${c.title}`}
                />
              )}
            </div>
          );
        })}
      </div>
      <p className="hole__count" aria-live="polite">{status}</p>
    </section>
  );
}
