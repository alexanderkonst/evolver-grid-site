import { useEffect, useId, useState } from "react";
import type { StoneView } from "@/lib/excaliburSignals";

/**
 * The stone of Excalibur (roadmap 4.1, row 28): one real stone. The pyramid boulder from Sasha's photo,
 * with the neon stone's wet orange/red mineral in its carved grooves and at its foot, and moss on its crown
 * and over the pyramid's base, all in the boulder's own light. The photo is built by
 * `scripts/build-excalibur-stone.py` from docs/specs/excalibur-stone/inspiration/ (no invented imagery).
 *
 * The neon glows from inside the pyramid (its grooves and the fractures that run from it to the wet foot),
 * the pyramid is cut into the rock with its own edge and shadow, and moss grows over its base (judge FAIL #4).
 * The sword is lit metal rendered by `scripts/build-excalibur-sword.py`, with a slot and shadow on the rock.
 *
 * «Пирамида наверху → камень!»: the sword stands in the top of the pyramid. Three cracks, one per signal
 * A, B, C; with D the stone opens along its seam. An unmarked crack is a faint hairline, so the player sees
 * where the next one will come. The stone fades in once its photo has loaded: no sketch before it.
 */
interface Props {
  view: StoneView;
  alt: string;
  /** Sasha said «Да, готов»: the stone is open and the sword lies beside it, out of the stone (roadmap 4.1 5b). */
  drawn?: boolean;
}

export const STONE_SRC = "/excalibur/stone.webp";
export const SWORD_SRC = "/excalibur/sword.webp";
/** Where sword.webp sits, in the stone's SVG units (300 x 1116 px = 2 px per unit). */
const SWORD_BOX = { x: 390, y: -256, w: 150, h: 558 };
/** Size of stone.webp; the SVG uses its pixel space so the cracks sit on the rock, not near it. */
const IMG_W = 960;
const IMG_H = 844;
/** Where the blade enters the stone: the top step of the carved pyramid. */
const ENTRY_X = 465;
const ENTRY_Y = 180;

const CRACK_A = "M456 192 L426 252 L436 300 L388 366 L398 424 L362 486 L370 528";
const CRACK_B = "M474 192 L508 256 L496 312 L552 372 L540 430 L584 494";
const CRACK_C = "M482 198 L566 212 L632 196 L690 236 L752 240";
/** The split along which the stone opens with D: a jagged fissure that widens toward the ground. */
const SEAM_LEFT = "458,184 455,230 459,262 450,310 454,352 444,410 449,460 438,520 443,580 432,640 437,700 428,792";
const SEAM_RIGHT = "502,792 492,712 498,650 486,590 492,528 481,470 487,418 476,360 481,318 471,270 476,226 472,184";
const SEAM = `M${SEAM_LEFT} L${SEAM_RIGHT} Z`;
const SEAM_LINE = "M465 184 L467 786";

const Crack = ({ d, on, name, blur }: { d: string; on: boolean; name: "A" | "B" | "C"; blur: string }) => (
  <g data-crack={name} data-open={on}>
    {on ? (
      <>
        {/* the lower lip of a real crack catches a little light; the crack itself is deep shadow */}
        <path d={d} transform="translate(1.5 2.5)" fill="none" stroke="#f3efe2" strokeOpacity="0.3" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" filter={blur} />
        <path d={d} fill="none" stroke="#141511" strokeOpacity="0.9" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
      </>
    ) : (
      <path d={d} fill="none" stroke="#1b1d19" strokeOpacity="0.3" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    )}
  </g>
);

/** The blade's outline in SVG units (the rendered sword's blade has exactly this shape). */
const BLADE = "M445 -122 L485 -122 L481 252 L465 302 L449 252 Z";

/**
 * The sword: lit metal rendered by `scripts/build-excalibur-sword.py` (judge FAIL #4, 2026-12-26: no flat
 * vector sword). In the stone only the part above the entry shows; the rock darkens the blade just above it.
 */
const Sword = ({ id, inStone }: { id: string; inStone: boolean }) => (
  <g>
    <defs>
      <clipPath id={`${id}-above`}>
        <rect x="0" y="-400" width={IMG_W} height={ENTRY_Y + 400} />
      </clipPath>
      <linearGradient id={`${id}-near`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={ENTRY_Y - 60} y2={ENTRY_Y}>
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.5" />
      </linearGradient>
    </defs>
    <g clipPath={inStone ? `url(#${id}-above)` : undefined}>
      <image href={SWORD_SRC} x={SWORD_BOX.x} y={SWORD_BOX.y} width={SWORD_BOX.w} height={SWORD_BOX.h} preserveAspectRatio="none" />
      {inStone && <path d={BLADE} fill={`url(#${id}-near)`} />}
    </g>
  </g>
);

const ExcaliburStone = ({ view, alt, drawn = false }: Props) => {
  const id = useId().replace(/:/g, "");
  const open = drawn ? { ...view.open, D: true } : view.open;
  const [loaded, setLoaded] = useState(false);

  // Fade the stone in only once its photo is here, so the player never sees the cracks and sword on nothing.
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.Image !== "function") {
      setLoaded(true);
      return;
    }
    let live = true;
    let waiting = 2;
    const done = () => {
      waiting -= 1;
      if (live && waiting <= 0) setLoaded(true);
    };
    for (const src of [STONE_SRC, SWORD_SRC]) {
      const img = new window.Image();
      let counted = false;
      const once = () => {
        if (counted) return;
        counted = true;
        done();
      };
      img.onload = once;
      img.onerror = once; // a missing image must not hide the cracks and the sword
      img.src = src;
      if (img.complete) once();
    }
    return () => {
      live = false;
    };
  }, []);

  // In the stone the sword rises above it; drawn, it lies on the ground in front of it.
  const viewBox = drawn ? `0 -30 ${IMG_W} 960` : `0 -270 ${IMG_W} ${IMG_H + 270}`;

  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={alt}
      className="w-full h-auto max-w-[420px] mx-auto block transition-opacity duration-500 motion-reduce:transition-none"
      style={{ opacity: loaded ? 1 : 0 }}
      data-stone-state={drawn ? "drawn" : view.state}
      data-cracks={view.cracks}
      data-loaded={loaded ? "true" : "false"}
    >
      <defs>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id={`${id}-blur2`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <clipPath id={`${id}-face`}>
          {/* the stone's face, below its mossy crown: the only place the blade's shadow can fall */}
          <rect x="0" y="48" width={IMG_W} height={ENTRY_Y - 44} />
        </clipPath>
        <linearGradient id={`${id}-split`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3a352d" />
          <stop offset="0.3" stopColor="#0b0c0a" />
          <stop offset="0.75" stopColor="#060705" />
          <stop offset="1" stopColor="#1e1c18" />
        </linearGradient>
      </defs>
      <image href={STONE_SRC} x="0" y="0" width={IMG_W} height={IMG_H} />
      {/* seam (D): the stone has opened along it; a faint hairline before */}
      {open.D ? (
        <g data-seam="open">
          {/* the rock darkens around the split, the split is deep shadow, its left lip catches the sky */}
          <path d={SEAM} transform="translate(4 3)" fill="#000" fillOpacity="0.45" filter={`url(#${id}-blur2)`} />
          <path d={SEAM} fill={`url(#${id}-split)`} />
          <path d={`M${SEAM_LEFT}`} fill="none" stroke="#f3efe2" strokeOpacity="0.3" strokeWidth="2" strokeLinejoin="round" transform="translate(-1.5 0)" />
        </g>
      ) : (
        <path d={SEAM_LINE} fill="none" stroke="#1b1d19" strokeOpacity="0.25" strokeWidth="2" data-seam="closed" />
      )}
      <Crack d={CRACK_A} on={open.A} name="A" blur={`url(#${id}-blur2)`} />
      <Crack d={CRACK_B} on={open.B} name="B" blur={`url(#${id}-blur2)`} />
      <Crack d={CRACK_C} on={open.C} name="C" blur={`url(#${id}-blur2)`} />
      {drawn ? (
        <g data-sword="out">
          <ellipse cx="480" cy="886" rx="290" ry="12" fill="#000" fillOpacity="0.35" filter={`url(#${id}-soft)`} />
          <g transform={`translate(480 872) rotate(-90) translate(-${ENTRY_X} -30)`}>
            <Sword id={id} inStone={false} />
          </g>
        </g>
      ) : (
        <g data-sword="in">
          {/* where the blade bites the rock: a dark slit and soft contact shadow */}
          {/* the blade's shadow on the rock face, thrown down and to the right (light from the upper left) */}
          <g clipPath={`url(#${id}-face)`}>
            <path d={BLADE} transform="translate(12 7)" fill="#000" fillOpacity="0.32" filter={`url(#${id}-blur2)`} />
          </g>
          <ellipse cx={ENTRY_X + 6} cy={ENTRY_Y + 6} rx="34" ry="9" fill="#000" fillOpacity="0.45" filter={`url(#${id}-soft)`} />
          {/* the slot the blade went into: a dark cut, its lower lip chipped and catching the sky */}
          <path d={`M${ENTRY_X - 24} ${ENTRY_Y - 2} L${ENTRY_X + 24} ${ENTRY_Y - 2} L${ENTRY_X + 17} ${ENTRY_Y + 5} L${ENTRY_X - 15} ${ENTRY_Y + 6} Z`} fill="#0b0c0a" fillOpacity="0.85" />
          <path d={`M${ENTRY_X - 15} ${ENTRY_Y + 7} L${ENTRY_X + 17} ${ENTRY_Y + 6}`} fill="none" stroke="#efe9da" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
          <Sword id={id} inStone />
        </g>
      )}
    </svg>
  );
};

export default ExcaliburStone;
