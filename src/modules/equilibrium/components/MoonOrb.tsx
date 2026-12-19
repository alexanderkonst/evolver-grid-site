import { useId } from "react";

/**
 * Real photographic moon at any phase, rendered as an SVG inside an
 * orb (suitable for use within the CycleEnergyBar's per-segment liquid
 * glass shell).
 *
 * Approach (Sasha 2026-05-18 brief):
 *   • ONE moon photo (the Galileo full-moon composite) stored at
 *     /public/assets/equilibrium/moon-full.jpg.
 *   • A geometric SVG `<clipPath>` carves out the LIT portion per phase.
 *   • Two `<image>` elements stacked:
 *       1. dim base — the full moon photo at ~18% brightness, clipped
 *          to the moon's full circle. This is "earthshine" — the moon's
 *          surface faintly visible in the shadow side.
 *       2. lit overlay — the same photo at full brightness, clipped to
 *          only the lit portion of the current phase.
 *
 * The terminator (boundary between lit and dark) is computed
 * geometrically per phase: an ellipse arc whose horizontal radius
 * = R · |cos(2π · phaseIndex / 8)|. Sweep flags determine whether the
 * arc bulges into or out of the disc.
 *
 * Phase index is ASTRONOMICAL (matches MOON_PHASES order):
 *   0 New Moon, 1 Waxing Crescent, 2 First Quarter, 3 Waxing Gibbous,
 *   4 Full Moon, 5 Waning Gibbous, 6 Last Quarter, 7 Waning Crescent.
 */

const MOON_PHOTO_URL = "/assets/equilibrium/moon-full.jpg";

interface MoonOrbProps {
  /** Astronomical phase index (0–7), from `getLunarState().segmentIndex`. Draws that phase's icon (the eight 45° steps). */
  phaseIndex: number;
  /**
   * The true Sun–Moon elongation in degrees (`getLunarState().progress * 360`). When given it wins over `phaseIndex`:
   * the picture shows the real illumination and the waxing or waning side now. Pass it for the CURRENT moon only.
   */
  elongationDeg?: number;
  /** Orb diameter in pixels. */
  size?: number;
}

/**
 * SVG path for the LIT region of the moon at the given phase, in ABSOLUTE
 * coordinates centered at (cx, cy) with radius r.
 *
 * The coordinates are baked in on purpose: an earlier version returned the
 * path around (0,0) and re-centered it with a `transform` attribute on the
 * `<clipPath>` element. iOS/Safari WebKit mishandles `transform` on
 * `<clipPath>` — it dropped the clip entirely, so the full-brightness lit
 * `<image>` showed unclipped and every phase rendered as a full moon on
 * mobile (desktop Chromium honored the transform, so it looked correct
 * there). Emitting absolute path data removes the transform and renders the
 * same on every engine.
 *
 *   • New Moon (0): empty path (no lit area).
 *   • Full Moon (4): the full circle.
 *   • Other phases: two arcs — moon's outer edge on the lit side +
 *     terminator ellipse arc closing back.
 */
export function getLitRegionPath(phaseIndex: number, r: number, cx: number, cy: number): string {
  return getLitRegionPathAt(phaseIndex * 45, r, cx, cy);
}

/**
 * The same lit region for ANY true Sun–Moon elongation (degrees, 0 = new, 90 = first quarter, 180 = full, 270 = last
 * quarter), so the picture of the current moon is the sky's, not its phase's icon (issue #653): at 306° the Moon is a
 * waning crescent about 21% lit, though the window it is in (Fading Half) is drawn as a half.
 *
 * Terminator: an ellipse of horizontal radius r · |cos e|; lit side right while waxing (e < 180), left while waning;
 * a crescent (cos e > 0) carves in, a gibbous (cos e < 0) bulges out. At the eight 45° steps this is exactly the old
 * per-phase path.
 */
export function getLitRegionPathAt(elongationDeg: number, r: number, cx: number, cy: number): string {
  const top = cy - r;
  const bottom = cy + r;
  const e = ((elongationDeg % 360) + 360) % 360;
  const rad = (e * Math.PI) / 180;
  const lit = (1 - Math.cos(rad)) / 2;
  if (lit < 0.0005) return "";
  if (lit > 0.9995) {
    return `M ${cx} ${top} A ${r} ${r} 0 1 1 ${cx} ${bottom} A ${r} ${r} 0 1 1 ${cx} ${top} Z`;
  }

  const cos = Math.cos(rad);
  const terminatorRx = r * Math.abs(cos);
  const isWaxing = e < 180;
  const isCrescent = cos > 1e-9;

  // Outer arc sweep: 1 = right side (waxing); 0 = left side (waning).
  const outerSweep = isWaxing ? 1 : 0;

  // Terminator inner-arc sweep:
  //   waxing crescent → 0 (bulges right, carves IN to a thin crescent)
  //   waxing gibbous  → 1 (bulges left, extends OUT past half)
  //   waning gibbous  → 0 (mirror of waxing gibbous)
  //   waning crescent → 1 (mirror of waxing crescent)
  // At the quarters rx = 0: the terminator is a vertical line, either flag gives the same line.
  const innerSweep = isWaxing ? (isCrescent ? 0 : 1) : isCrescent ? 1 : 0;

  return `M ${cx} ${top} A ${r} ${r} 0 0 ${outerSweep} ${cx} ${bottom} A ${terminatorRx} ${r} 0 0 ${innerSweep} ${cx} ${top} Z`;
}

export const MoonOrb = ({ phaseIndex, elongationDeg, size = 44 }: MoonOrbProps) => {
  const uid = useId().replace(/:/g, "");
  const moonClipId = `moon-circle-${uid}`;

  const r = (size * 0.46) / 1; // moon radius slightly smaller than the orb radius
  const cx = size / 2;
  const cy = size / 2;
  const top = cy - r;
  const bottom = cy + r;

  // iOS/WebKit does NOT reliably apply a PATH-based <clipPath> to an
  // <image> (the circle clip works — the disc renders round — but the
  // lit-region path clip was silently dropped, so the full bright photo
  // showed and every phase looked like a full moon on mobile; desktop
  // Chromium clipped correctly). So we no longer clip an image to the lit
  // path. Instead: paint ONE full-bright moon (circle clip only, which
  // iOS honors), then lay the shadow over the unlit side as a plain
  // filled <path> — the full disc with the lit region punched out via
  // fill-rule evenodd. A filled path needs no clipPath and no filter, so
  // it renders identically on every engine.
  const fullCircle = `M ${cx} ${top} A ${r} ${r} 0 1 1 ${cx} ${bottom} A ${r} ${r} 0 1 1 ${cx} ${top} Z`;
  const e = elongationDeg ?? phaseIndex * 45;
  const litPath = getLitRegionPathAt(e, r, cx, cy);
  // Shadow = full circle MINUS lit region. evenodd makes the lit sub-path
  // a hole. New moon: litPath is "" → whole disc shadowed. Full moon:
  // litPath === fullCircle → the two cancel → no shadow. Both fall out of
  // the same expression, no special-casing needed.
  const shadowPath = `${fullCircle} ${litPath}`.trim();

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width={size}
      height={size}
      className="block select-none"
      aria-hidden="true"
    >
      <defs>
        {/* Circular clip for the full moon disc. */}
        <clipPath id={moonClipId}>
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
      </defs>

      {/* Full-brightness moon, clipped to the disc. */}
      <image
        href={MOON_PHOTO_URL}
        xlinkHref={MOON_PHOTO_URL}
        x={cx - r}
        y={cy - r}
        width={r * 2}
        height={r * 2}
        clipPath={`url(#${moonClipId})`}
        style={{ filter: "brightness(1.05) contrast(1.05)" }}
        preserveAspectRatio="xMidYMid slice"
      />

      {/* Shadow over the unlit side — a filled path (no clipPath). Kept
          semi-transparent so the surface stays faintly visible in shadow
          (earthshine), matching the prior look. */}
      {litPath !== fullCircle && (
        <path d={shadowPath} fillRule="evenodd" fill="rgba(7, 9, 18, 0.86)" />
      )}
    </svg>
  );
};

export default MoonOrb;
