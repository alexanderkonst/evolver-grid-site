import { useId } from "react";
import type { StoneView } from "@/lib/excaliburSignals";

/**
 * The stone of Excalibur: an old mossy boulder with a sword standing in it
 * (look: docs/specs/excalibur-stone/inspiration/README.md, "an old, living, quiet stone, not a
 * glossy fantasy rock"). Three cracks, one per signal A, B, C; with D the stone opens along its seam.
 * Unmarked cracks are faint scratches so the player sees where the next one will come.
 * Flat fills only: no glow, no sparkles, no animation beyond a short fade.
 */
interface Props {
  view: StoneView;
  alt: string;
  /** Sasha said «Да, готов»: the stone is open and the sword lies beside it, out of the stone (roadmap 4.1 5b). */
  drawn?: boolean;
}

const CRACK_A = "M158 82 L146 106 L151 126 L131 152 L135 178";
const CRACK_B = "M162 82 L176 108 L170 130 L192 154 L188 180";
const CRACK_C = "M166 92 L200 98 L230 91 L245 107";
const SEAM = "M154 64 L166 64 L172 200 L148 200 Z";

const crack = (on: boolean) => ({
  stroke: on ? "#171916" : "#2a2c27",
  strokeOpacity: on ? 0.95 : 0.35,
  strokeWidth: on ? 3.2 : 1.4,
  strokeDasharray: on ? undefined : "3 6",
});

const ExcaliburStone = ({ view, alt, drawn = false }: Props) => {
  const id = useId();
  const open = drawn ? { ...view.open, D: true } : view.open;
  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label={alt}
      className="w-full h-auto max-w-[360px] mx-auto block"
      data-stone-state={drawn ? "drawn" : view.state}
      data-cracks={view.cracks}
    >
      {/* ground shadow */}
      <ellipse cx="160" cy="203" rx="140" ry="9" fill="#1f211d" fillOpacity="0.28" />
      {/* Trace the lichen and carved relief in the photo's 320 × 426 coordinate space. */}
      <g transform="translate(16 -8) scale(.9 .56)">
        <defs>
          <clipPath id={`${id}-stone`}>
            <path d="M9 263 L17 201 44 153 Q46 146 58 143 L86 134 198 128 223 129 Q232 129 235 147 L247 181 270 217 299 289 304 305 286 320 263 360 231 377 187 384 112 385 91 380 46 351 28 320 Z" />
          </clipPath>
          <radialGradient id={`${id}-fade`} cx="50%" cy="40%" r="62%">
            <stop offset="65%" stopOpacity="0" />
            <stop offset="100%" stopColor="white" />
          </radialGradient>
          <mask id={`${id}-rim`}>
            <rect y="128" width="320" height="260" fill={`url(#${id}-fade)`} />
          </mask>
        </defs>
        <g clipPath={`url(#${id}-stone)`} style={{ isolation: "isolate" }}>
          <image href="/excalibur/pyramid-stone.webp" width="320" height="426" />
          <image
            href="/excalibur/neon-stone.webp" y="33" width="320" height="426"
            mask={`url(#${id}-rim)`}
            style={{ mixBlendMode: "hard-light", filter: "saturate(2)" }}
          />
        </g>
      </g>
      {/* seam (D): dark opening when the fourth mark is logged, a faint scratch before */}
      {open.D ? (
        <g>
          <path d={SEAM} fill="#1a1c18" />
          <path d="M160 66 L161 198" stroke="#d8d2b4" strokeOpacity="0.55" strokeWidth="1.2" fill="none" />
        </g>
      ) : (
        <path d="M160 66 L161 198" stroke="#2a2c27" strokeOpacity="0.3" strokeWidth="1.4" strokeDasharray="3 6" fill="none" />
      )}
      {/* cracks A, B, C */}
      <path d={CRACK_A} fill="none" strokeLinejoin="round" strokeLinecap="round" {...crack(open.A)} data-crack="A" data-open={open.A} />
      <path d={CRACK_B} fill="none" strokeLinejoin="round" strokeLinecap="round" {...crack(open.B)} data-crack="B" data-open={open.B} />
      <path d={CRACK_C} fill="none" strokeLinejoin="round" strokeLinecap="round" {...crack(open.C)} data-crack="C" data-open={open.C} />
      {/* the sword: point down in the stone, or lying on the ground once it is drawn */}
      <g transform={drawn ? "translate(0 142) rotate(-90 160 50)" : undefined} data-sword={drawn ? "out" : "in"}>
        <polygon points="155,36 165,36 163,86 160,92 157,86" fill="#aeb3b8" />
        <polygon points="160,36 165,36 163,86 160,92" fill="#8c9298" />
        <rect x="138" y="28" width="44" height="8" rx="2" fill="#8a7a4e" />
        <rect x="156" y="12" width="8" height="16" rx="2" fill="#3a2a1e" />
        <circle cx="160" cy="9" r="5" fill="#8a7a4e" />
      </g>
    </svg>
  );
};

export default ExcaliburStone;
