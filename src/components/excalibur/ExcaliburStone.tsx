import { useEffect, useId, useState } from "react";
import type { StoneView } from "@/lib/excaliburSignals";

/**
 * The stone of Excalibur (roadmap 4.1, row 28): one real stone. The pyramid boulder from Sasha's photo,
 * with the neon stone's wet orange/red mineral in its carved grooves and at its foot, and moss on its crown
 * and over the pyramid's base, all in the boulder's own light. The photo is built by
 * `scripts/build-excalibur-stone.py` from docs/specs/excalibur-stone/inspiration/ (no invented imagery).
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

/** A steel sword lit from above-left, like the stone: bevelled blade with a fuller, guard, wrapped grip, pommel. */
const Sword = ({ id, inStone }: { id: string; inStone: boolean }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-blade`} x1="0" x2="1" y1="0" y2="0">
        {/* two bevels meeting at a dark ridge, each catching sky on one side and forest on the other */}
        <stop offset="0" stopColor="#5e676d" />
        <stop offset="0.1" stopColor="#f4f7f8" />
        <stop offset="0.3" stopColor="#bcc5ca" />
        <stop offset="0.46" stopColor="#6f7a72" />
        <stop offset="0.5" stopColor="#2c3330" />
        <stop offset="0.54" stopColor="#8d979c" />
        <stop offset="0.75" stopColor="#d2d9dc" />
        <stop offset="0.92" stopColor="#7c868b" />
        <stop offset="1" stopColor="#3d4448" />
      </linearGradient>
      <linearGradient id={`${id}-sheen`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
        <stop offset="0.3" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="0.62" stopColor="#ffffff" stopOpacity="0.18" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="0.75" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.35" />
      </linearGradient>
      <linearGradient id={`${id}-guard`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#d9c38a" />
        <stop offset="0.45" stopColor="#9b8248" />
        <stop offset="1" stopColor="#4d3f20" />
      </linearGradient>
      <linearGradient id={`${id}-grip`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#5a3c28" />
        <stop offset="0.4" stopColor="#3b2617" />
        <stop offset="1" stopColor="#1c120b" />
      </linearGradient>
      <radialGradient id={`${id}-pommel`} cx="0.35" cy="0.3" r="0.75">
        <stop offset="0" stopColor="#f1e2b4" />
        <stop offset="0.45" stopColor="#a68b4e" />
        <stop offset="1" stopColor="#3f331a" />
      </radialGradient>
      <clipPath id={`${id}-above`}>
        <rect x="0" y="-400" width={IMG_W} height={ENTRY_Y + 400} />
      </clipPath>
    </defs>
    {/* blade: tip at y 300, so in the stone only the part above the entry shows */}
    <g clipPath={inStone ? `url(#${id}-above)` : undefined}>
      <path d="M445 -122 L485 -122 L481 252 L465 302 L449 252 Z" fill={`url(#${id}-blade)`} />
      <path d="M445 -122 L485 -122 L481 252 L465 302 L449 252 Z" fill={`url(#${id}-sheen)`} />
      <path d="M445 -122 L485 -122 L481 252 L465 302 L449 252 Z" fill={`url(#${id}-fade)`} />
      <path d="M445 -122 L485 -122 L481 252 L465 302 L449 252 Z" fill="none" stroke="#22272a" strokeOpacity="0.5" strokeWidth="1.5" />
    </g>
    {/* guard */}
    <path d="M392 -146 Q465 -156 538 -146 L540 -128 Q465 -118 390 -128 Z" fill={`url(#${id}-guard)`} />
    <path d="M396 -144 Q465 -153 534 -144" fill="none" stroke="#f6ebc8" strokeOpacity="0.55" strokeWidth="2" />
    {/* grip with its leather wrap */}
    <rect x="453" y="-222" width="24" height="78" rx="4" fill={`url(#${id}-grip)`} />
    {[-214, -202, -190, -178, -166, -154].map((y) => (
      <path key={y} d={`M453 ${y + 8} L477 ${y}`} stroke="#120b06" strokeOpacity="0.6" strokeWidth="2" />
    ))}
    {/* pommel */}
    <circle cx="465" cy="-238" r="18" fill={`url(#${id}-pommel)`} />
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
    const img = new window.Image();
    const done = () => live && setLoaded(true);
    img.onload = done;
    img.onerror = done; // a missing photo must not hide the cracks and the sword
    img.src = STONE_SRC;
    if (img.complete) done();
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
          <ellipse cx={ENTRY_X + 6} cy={ENTRY_Y + 6} rx="34" ry="9" fill="#000" fillOpacity="0.45" filter={`url(#${id}-soft)`} />
          <Sword id={id} inStone />
          <path d={`M${ENTRY_X - 20} ${ENTRY_Y} Q${ENTRY_X} ${ENTRY_Y + 7} ${ENTRY_X + 20} ${ENTRY_Y}`} fill="none" stroke="#0d0e0b" strokeOpacity="0.85" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export default ExcaliburStone;
