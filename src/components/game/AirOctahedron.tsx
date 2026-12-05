/**
 * AirOctahedron — the carried object, drawn as a clear octahedron of air
 * (docs/specs/your-ai-instrument/sow.md D1; reference docs/assets/your-ai/octahedron_reference.png).
 *
 * One small 2D canvas, no WebGL, no library. Only the front faces are painted, each a sky-tone gradient
 * (lighter toward the upper left light, deeper below) with a pale cloud on the brightest one, near-opaque
 * so nothing behind shows. Back edges are not drawn. Front edges are hairline seams. No shadowBlur,
 * no halo, no additive glow (Sasha's etalon, 2026-11-29).
 *
 * Performance budget: rAF capped at ~30fps; the loop is not running when the tab is hidden, when the
 * panel is open, or under prefers-reduced-motion (a still view is drawn instead).
 */
import { useEffect, useRef } from "react";
import {
  EDGE_ALPHA_FRONT,
  EDGE_WIDTH_FRONT,
  FACE_ALPHA,
  OCTAHEDRON_SIZE_FACTOR,
  STATIC_POSE,
  frameGate,
  poseAt,
  projectEdges,
  projectFaces,
  shouldAnimate,
  skyToneAt,
  type Pose,
} from "@/lib/airOctahedron";

type Props = {
  /** CSS pixels, square. */
  size: number;
  /** The panel is open (or the caller wants a still view): draw once, run no loop. */
  still: boolean;
  /** prefers-reduced-motion. */
  reduced: boolean;
};

const EDGE = "232,244,252";
/** Light from the upper left, a little toward the viewer. */
const LIGHT: [number, number, number] = (() => {
  const v: [number, number, number] = [-0.45, 0.6, 0.66];
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
})();

const hexA = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};

/**
 * Paint the crystal. `scale` is pixels per unit of r (default: the box less a 3px margin, times
 * `OCTAHEDRON_SIZE_FACTOR` = 0.75, issue #653); `clear: false` lets the instrument glyph paint the ring and inner bodies on the same canvas.
 */
export const drawOctahedron = (ctx: CanvasRenderingContext2D, size: number, pose: Pose, scale = (size / 2 - 3) * OCTAHEDRON_SIZE_FACTOR, clear = true) => {
  const c = size / 2;
  if (clear) ctx.clearRect(0, 0, size, size);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Only the faces turned to the viewer, far to near. A convex solid: they cover the whole silhouette,
  // so the back faces and back edges are never seen and are not painted.
  const front = projectFaces(pose, scale, c, c).filter((f) => f.normal[2] > 0);
  let brightest = front[0];
  let brightestLit = -1;
  for (const f of front) {
    // 0 = turned from the light, 1 = facing it.
    const lit = Math.max(0, f.normal[0] * LIGHT[0] + f.normal[1] * LIGHT[1] + f.normal[2] * LIGHT[2]);
    const tone = skyToneAt(lit);
    const [p, q, s] = f.points;
    // The face brightens along the line from the light-facing corner to the far side.
    const grad = ctx.createLinearGradient(p[0], p[1], (q[0] + s[0]) / 2, (q[1] + s[1]) / 2);
    grad.addColorStop(0, hexA(tone.from, FACE_ALPHA));
    grad.addColorStop(1, hexA(tone.to, FACE_ALPHA));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    ctx.lineTo(q[0], q[1]);
    ctx.lineTo(s[0], s[1]);
    ctx.closePath();
    ctx.fill();
    if (lit > brightestLit) {
      brightestLit = lit;
      brightest = f;
    }
  }

  // A pale cloud reflection on the face that faces the light most: a soft white spot, clipped to the face.
  if (brightest) {
    const [p, q, s] = brightest.points;
    const gx = (p[0] + q[0] + s[0]) / 3;
    const gy = (p[1] + q[1] + s[1]) / 3;
    const cloud = ctx.createRadialGradient(gx - scale * 0.06, gy - scale * 0.08, 0, gx, gy, scale * 0.34);
    cloud.addColorStop(0, "rgba(255,255,255,0.5)");
    cloud.addColorStop(1, "rgba(255,255,255,0)");
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    ctx.lineTo(q[0], q[1]);
    ctx.lineTo(s[0], s[1]);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = cloud;
    ctx.fillRect(gx - scale, gy - scale, scale * 2, scale * 2);
    ctx.restore();
  }

  // Seams: only edges that border a front face, hairline and faint.
  ctx.strokeStyle = `rgba(${EDGE},${EDGE_ALPHA_FRONT})`;
  ctx.lineWidth = EDGE_WIDTH_FRONT;
  for (const e of projectEdges(pose, scale, c, c)) {
    if (!e.front) continue;
    ctx.beginPath();
    ctx.moveTo(e.from[0], e.from[1]);
    ctx.lineTo(e.to[0], e.to[1]);
    ctx.stroke();
  }
};

const AirOctahedron = ({ size, still, reduced }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** Accumulated spin in seconds. Kept across pauses so the turn resumes where it stopped. */
  const spinRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let last = 0;
    let running = false;

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const tick = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      const next = frameGate(now, last);
      if (next === null) return;
      // First frame after a start or a pause: no jump, however long we were stopped.
      const dt = last === 0 ? 0 : Math.min((next - last) / 1000, 0.1);
      last = next;
      spinRef.current += dt;
      drawOctahedron(ctx, size, poseAt(spinRef.current));
    };
    const sync = () => {
      if (shouldAnimate({ hidden: document.hidden, panelOpen: still, reduced })) {
        if (running) return;
        running = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else {
        stop();
        // Still view: the pose the object was in when it stopped, except reduced motion, which always shows the same view.
        drawOctahedron(ctx, size, reduced ? STATIC_POSE : poseAt(spinRef.current));
      }
    };

    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      stop();
    };
  }, [size, still, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="your-ai-octahedron-canvas"
      width={size}
      height={size}
      style={{ width: size, height: size, display: "block" }}
    />
  );
};

export default AirOctahedron;
