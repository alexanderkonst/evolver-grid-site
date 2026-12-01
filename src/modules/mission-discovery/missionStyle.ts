import type { CSSProperties } from "react";

/** Shared look of the Mission rite screens: the Top Talent reveal's grammar (RevealSequence). */
export const serif = "'Cormorant Garamond', serif";
export const bodyFont = "'Source Serif 4', Georgia, serif";
export const ink = "var(--skin-text-primary, #0a1628)";
export const muted = "var(--skin-text-muted, rgba(26,30,58,0.78))";
export const halo = "var(--skin-text-halo-deep, 0 0 28px rgba(255,255,255,0.85), 0 1px 2px rgba(255,255,255,0.95))";

export const pill: CSSProperties = {
  fontFamily: serif,
  color: "var(--skin-cta-text, rgba(245,245,250,0.98))",
  backgroundImage:
    "var(--skin-cta-bg, linear-gradient(135deg, rgba(10,22,40,0.72) 0%, rgba(26,30,58,0.62) 50%, rgba(10,22,40,0.72) 100%))",
  boxShadow: "var(--skin-cta-shadow, 0 0 18px -4px rgba(240,194,127,0.45), 0 10px 24px -10px rgba(10,22,40,0.5))",
};

export const field: CSSProperties = {
  fontFamily: bodyFont,
  color: ink,
  background: "var(--skin-input-fill, rgba(255,255,255,0.7))",
  border: "1px solid var(--skin-hairline, rgba(26,30,58,0.3))",
};

export const card: CSSProperties = {
  background: "rgba(var(--paper-rgb),0.84)",
  border: "1px solid var(--skin-hairline, rgba(26,30,58,0.2))",
};
