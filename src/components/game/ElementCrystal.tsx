/**
 * ElementCrystal — Fire (tetrahedron), Water (icosahedron), Earth (cube), Aether (dodecahedron),
 * drawn live on one small 2D canvas, the same family as `AirOctahedron`. The look is the approved
 * reference page (docs/assets/infographics/solids/live/five-elements-live.html); the drawing is
 * `src/lib/elementCrystals.ts`, the pose, frame gate and `shouldAnimate` are `src/lib/airOctahedron.ts`.
 *
 * `spin={false}` draws one still frame at `STATIC_POSE` and runs no loop. `spin` turns the crystal with
 * `poseAt`, at most 30 fps, and stops while the tab is hidden. `prefers-reduced-motion` (`reduced`) is
 * always still. Textures load lazily on first mount; until then the crystal is drawn bare, in the same box.
 */
import { useEffect, useRef } from "react";
import { STATIC_POSE, frameGate, poseAt, shouldAnimate } from "@/lib/airOctahedron";
import { drawElementCrystal, textureReady, textureUrl, type CrystalElement, type CrystalTexture } from "@/lib/elementCrystals";

type Props = {
  element: CrystalElement;
  /** CSS pixels, square. */
  size: number;
  /** Turn slowly (one turn about 42 s). False: one still frame, no loop. */
  spin?: boolean;
  /** prefers-reduced-motion: always still. */
  reduced?: boolean;
  className?: string;
};

const loaded: Partial<Record<CrystalElement, CrystalTexture>> = {};
const loading: Partial<Record<CrystalElement, Promise<CrystalTexture | null>>> = {};

/** One download per element for the whole page; resolves to null if the image fails (the bare crystal stays). */
const loadTexture = (element: CrystalElement): Promise<CrystalTexture | null> =>
  (loading[element] ??= new Promise((resolve) => {
    if (typeof Image === "undefined") return resolve(null);
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      loaded[element] = img;
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = textureUrl(element);
  }));

const ElementCrystal = ({ element, size, spin = false, reduced = false, className }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** Accumulated spin in seconds, kept across pauses so the turn resumes where it stopped. */
  const spinRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);

    let tex: CrystalTexture | null = loaded[element] ?? null;
    let alive = true;
    let raf = 0;
    let last = 0;
    let running = false;

    const paint = (still: boolean) => {
      const seconds = still ? 0 : spinRef.current;
      drawElementCrystal(ctx, { element, pose: still ? STATIC_POSE : poseAt(seconds), seconds, texture: tex, dpr });
    };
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
      paint(false);
    };
    const sync = () => {
      if (spin && shouldAnimate({ hidden: document.hidden, panelOpen: false, reduced })) {
        if (running) return;
        running = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else {
        stop();
        // Not turning: the still pose. A hidden tab keeps the pose it stopped in.
        paint(!spin || reduced);
      }
    };

    sync();
    if (!textureReady(tex)) {
      void loadTexture(element).then((img) => {
        if (!alive || !img) return;
        tex = img;
        // A running loop picks the texture up on its next frame; a still crystal redraws once.
        if (!running) paint(!spin || reduced);
      });
    }
    document.addEventListener("visibilitychange", sync);
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", sync);
      stop();
    };
  }, [element, size, spin, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-element-crystal={element}
      data-spin={spin && !reduced ? "true" : "false"}
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size, display: "block" }}
    />
  );
};

export default ElementCrystal;
