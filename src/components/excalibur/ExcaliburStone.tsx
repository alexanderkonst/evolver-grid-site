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
const CRACK_C = "M166 92 L200 98 L230 91 L264 112";
const SEAM = "M154 64 L166 64 L172 200 L148 200 Z";

const crack = (on: boolean) => ({
  stroke: on ? "#171916" : "#2a2c27",
  strokeOpacity: on ? 0.95 : 0.35,
  strokeWidth: on ? 3.2 : 1.4,
  strokeDasharray: on ? undefined : "3 6",
});

const ExcaliburStone = ({ view, alt, drawn = false }: Props) => {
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
      {/* the boulder */}
      <path
        d="M20 192 C8 130 50 72 130 64 C190 57 272 72 301 130 C315 160 311 188 290 197 C230 207 90 207 20 192 Z"
        fill="#6a6d65"
      />
      <path
        d="M20 192 C90 207 230 207 290 197 C311 188 315 160 301 130 C300 150 290 176 260 186 C200 198 100 198 40 184 Z"
        fill="#4c4f48"
      />
      {/* moss on top */}
      <path
        d="M46 114 C68 80 118 66 160 64 C222 61 272 78 294 120 C272 102 246 98 220 106 C200 94 170 102 148 96 C120 104 80 100 46 114 Z"
        fill="#5d7a3c"
      />
      <path
        d="M60 108 C90 92 130 86 160 86 C190 86 232 90 270 106 C240 96 210 100 190 96 C160 104 120 96 60 108 Z"
        fill="#4a6330"
        fillOpacity="0.8"
      />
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
