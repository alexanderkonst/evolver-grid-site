import { useCallback, type ReactNode } from "react";
import { Link } from "react-router-dom";

/**
 * Door: the hero of an entry door, one screen (meta-template §9a, v3.5).
 * Parts: animated image · one-word name · function in one line · one action button naming the
 * shift · arrow into the rabbit hole. The reference rendering is docs/specs/door-rabbit-hole/demo.html.
 */

export type DoorImage = "hexagram" | "orb";

export function DoorImageArt({ kind }: { kind: DoorImage }) {
  if (kind === "hexagram") {
    // Two interlocked triangles (the merkaba of docs/core/etalon.md), counter-rotating,
    // inside a slowly breathing circle.
    return (
      <svg className="door-art door-art--hexagram" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
        <circle className="door-art__ring" cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="1" />
        <g className="door-art__tri door-art__tri--a">
          <polygon points="100,22 167.5,139 32.5,139" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </g>
        <g className="door-art__tri door-art__tri--b">
          <polygon points="100,178 32.5,61 167.5,61" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </g>
        <circle className="door-art__core" cx="100" cy="100" r="5" fill="currentColor" />
      </svg>
    );
  }
  return <div className="door-art door-art--orb" aria-hidden="true" />;
}

interface DoorProps {
  /** One word. */
  name: string;
  /** What it does, one line. */
  fn: string;
  /** One button; its words name the transformational shift. */
  action: { label: string; href: string; external?: boolean };
  /** id of the rabbit-hole section the arrow scrolls to. */
  holeId: string;
  arrowLabel: string;
  image?: DoorImage;
  /** The tiny line above the name (optional; keeps the hero to one screen). */
  children?: ReactNode;
}

export default function Door({ name, fn, action, holeId, arrowLabel, image = "orb", children }: DoorProps) {
  const scrollToHole = useCallback(() => {
    const el = document.getElementById(holeId);
    if (!el) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [holeId]);

  return (
    <section className="door" aria-labelledby={`${holeId}-name`}>
      <DoorImageArt kind={image} />
      <h1 id={`${holeId}-name`} className="door__name">{name}</h1>
      <p className="door__fn">{fn}</p>
      {children}
      {action.external || action.href.startsWith("#") ? (
        <a
          className="door__cta"
          href={action.href}
          {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {action.label}
        </a>
      ) : (
        <Link className="door__cta" to={action.href}>{action.label}</Link>
      )}
      <button type="button" className="door__arrow" aria-label={arrowLabel} onClick={scrollToHole}>
        <span aria-hidden="true">↓</span>
      </button>
    </section>
  );
}
