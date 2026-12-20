import type { CSSProperties } from "react";
import type { CardLine } from "@/lib/cardLines";

/**
 * The three lines of a product card (roadmap row 22): For whom · How it works · The shift.
 * Markup only; each surface passes its own classes and styles, so the course tile (Tailwind, Academy
 * register) and the shop listing card (src/pages/shop/Shop.css) keep their own look.
 */
const CardLines = ({
  lines,
  className,
  rowClassName,
  labelClassName,
  textClassName,
  labelStyle,
  textStyle,
  testId = "card-lines",
}: {
  lines: CardLine[];
  className?: string;
  rowClassName?: string;
  labelClassName?: string;
  textClassName?: string;
  labelStyle?: CSSProperties;
  textStyle?: CSSProperties;
  testId?: string;
}) => (
  <dl className={className} data-testid={testId}>
    {lines.map((line) => (
      <div key={line.key} className={rowClassName} data-line={line.key} data-muted={line.muted ? "true" : undefined}>
        <dt className={labelClassName} style={labelStyle}>{line.label}</dt>
        <dd className={textClassName} style={textStyle}>{line.text}</dd>
      </div>
    ))}
  </dl>
);

export default CardLines;
