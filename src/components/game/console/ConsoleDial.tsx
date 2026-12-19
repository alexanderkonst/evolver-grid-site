/**
 * The Console dial: five stations on one engraved ring and a needle on the one lit next move.
 * Spec: docs/specs/console/visual-design-v0.md §6 (slice 1); the form is Δ5 of
 * docs/02-strategy/research/your-ai-interface/cult-synthesis-v0.md (the alethiometer read as a dial).
 *
 * It answers one question, «where am I and what is next», and adds no control: the five real buttons
 * stay in the list below it, so the dial is hidden from assistive tech and its words are the caption.
 * Three shapes, one per state (filled = in hand, ringed with the needle = next, dashed = closed), so
 * colour never carries the meaning alone. No glow, no halo (canon §5): light is shown by fill.
 */
import { useTranslation } from "react-i18next";
import { dialModel, stationAngle, stationPoint } from "@/lib/console/dial";
import { buttonOf, type ChainState, type ConsoleLocale } from "@/lib/console/phoenixChain";
import { ACCENT, HAIRLINE, INK, MUTED, PANEL, SERIF, SUBHEAD } from "./consoleTheme";

const C = 60; // centre of the 120 × 120 viewBox
const RING = 44; // radius the stations sit on
const NEEDLE = 29; // the needle stops short of the lit station's ring

type Props = { chain: ChainState; locale: ConsoleLocale };

const ConsoleDial = ({ chain, locale }: Props) => {
  const { t } = useTranslation();
  const m = dialModel(chain);
  const label = buttonOf(m.current).label[locale];

  return (
    <div className="flex items-center gap-4" data-testid="console-dial" data-current={m.current} data-done={m.done}>
      <svg
        viewBox="0 0 120 120"
        aria-hidden="true"
        focusable="false"
        data-testid="console-dial-ring"
        className="h-[104px] w-[104px] shrink-0 sm:h-[128px] sm:w-[128px]"
      >
        {/* The bezel and the track: two hairlines, nothing else. */}
        <circle cx={C} cy={C} r={56} fill="none" stroke={HAIRLINE} strokeWidth={1} />
        <circle cx={C} cy={C} r={RING} fill="none" stroke={HAIRLINE} strokeWidth={1} />

        {m.stations.map((s) => {
          const p = stationPoint(s.id, C, C, RING);
          return (
            <g key={s.id} data-station-state={s.state}>
              {s.state === "done" && <circle cx={p.x} cy={p.y} r={6.5} fill={ACCENT} />}
              {s.state === "current" && (
                <>
                  <circle cx={p.x} cy={p.y} r={9} fill={PANEL} stroke={ACCENT} strokeWidth={2} />
                  <circle cx={p.x} cy={p.y} r={3} fill={ACCENT} />
                </>
              )}
              {s.state === "closed" && (
                <circle cx={p.x} cy={p.y} r={6} fill="none" stroke={MUTED} strokeWidth={1.25} strokeDasharray="2 2.6" />
              )}
            </g>
          );
        })}

        {/* The needle turns to the next move; it holds still under reduced motion. */}
        <g
          className="transition-transform duration-[600ms] ease-out motion-reduce:transition-none"
          style={{ transform: `rotate(${stationAngle(m.current)}deg)`, transformOrigin: `${C}px ${C}px` }}
        >
          <line x1={C} y1={C} x2={C} y2={C - NEEDLE} stroke={ACCENT} strokeWidth={2} strokeLinecap="round" />
        </g>
        <circle cx={C} cy={C} r={4} fill={ACCENT} />
      </svg>

      <div className="min-w-0 space-y-1" aria-live="polite">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em]" style={{ color: SUBHEAD }} data-testid="console-lap">
          {t("yourAiConsole.dial.eyebrow", { n: chain.lap, done: m.done })}
        </p>
        <h3
          className="text-[20px] leading-tight sm:text-[22px]"
          style={{ fontFamily: SERIF, fontWeight: 600, color: INK }}
          data-testid="console-dial-title"
        >
          {m.complete ? t("yourAiConsole.dial.whole") : label}
        </h3>
        <p className="text-[13px] leading-snug" style={{ color: MUTED }}>
          {m.complete ? t("yourAiConsole.dial.wholeLine") : t("yourAiConsole.dial.nextMove")}
        </p>
      </div>
    </div>
  );
};

export default ConsoleDial;
