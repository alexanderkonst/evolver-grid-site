/**
 * The Console dial: five stations on one engraved ring and a needle on the one lit next move.
 * Spec: docs/specs/console/visual-design-v0.md §6 (slice 1); the form is Δ5 of
 * docs/02-strategy/research/your-ai-interface/cult-synthesis-v0.md (the alethiometer read as a dial).
 *
 * It answers one question, «where am I and what is next». The picture is hidden from assistive tech and
 * its words are the caption. Slice 4 (spec §6c) makes each station a door: a 44 px button laid over the
 * station that asks the list below to scroll to that row (`onStation`). The doors run nothing; the five
 * real buttons stay in the list. A door is named by its place («Step 3 of 5: …»), never by the button's label, so a name lookup finds one button, not two. Three shapes, one per state (filled = in hand, ringed with the needle = next, dashed = closed), so
 * colour never carries the meaning alone. No glow, no halo (canon §5): light is shown by fill.
 */
import { useTranslation } from "react-i18next";
import { dialModel, stationAngle, stationPoint } from "@/lib/console/dial";
import { buttonOf, type ButtonId, type ChainState, type ConsoleLocale } from "@/lib/console/phoenixChain";
import { ACCENT, HAIRLINE, INK, MUTED, PANEL, SERIF, SUBHEAD } from "./consoleTheme";

// Judge 2026-12-21 06:20 MST, fix 4: the drawn station is about the size of its 44 px door (148 px dial: 1 unit = 1.23 px,
// so r 15 = 37 px and r 17 = 42 px; on desktop 160 px: 40 and 45 px). What is drawn is what is pressed.
const SIZE = "h-[148px] w-[148px] sm:h-[160px] sm:w-[160px]";

const C = 60; // centre of the 120 × 120 viewBox
const RING = 44; // radius the stations sit on
const NEEDLE = 24; // the needle stops short of the lit station's ring (44 - 17 = 27 from the centre, minus a gap)

type Props = { chain: ChainState; locale: ConsoleLocale; onStation?: (id: ButtonId, pointer: boolean) => void; flash?: ButtonId | null };

const ConsoleDial = ({ chain, locale, onStation, flash = null }: Props) => {
  const { t } = useTranslation();
  const m = dialModel(chain);
  const label = buttonOf(m.current).label[locale];

  return (
    <div className="flex items-center gap-4" data-testid="console-dial" data-current={m.current} data-done={m.done}>
      <div className={`relative shrink-0 ${SIZE}`}>
        <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false" data-testid="console-dial-ring" className="h-full w-full">
          {/* The bezel and the track: two hairlines, nothing else. */}
          <circle cx={C} cy={C} r={56} fill="none" stroke={HAIRLINE} strokeWidth={1} />
          <circle cx={C} cy={C} r={RING} fill="none" stroke={HAIRLINE} strokeWidth={1} />

          {m.stations.map((s) => {
            const p = stationPoint(s.id, C, C, RING);
            return (
              <g key={s.id} data-station-state={s.state}>
                {s.state === "done" && <circle cx={p.x} cy={p.y} r={15} fill={ACCENT} />}
                {s.state === "current" && (
                  <>
                    <circle cx={p.x} cy={p.y} r={16.5} fill={PANEL} stroke={ACCENT} strokeWidth={2} />
                    <circle cx={p.x} cy={p.y} r={5} fill={ACCENT} />
                  </>
                )}
                {s.state === "closed" && (
                  <circle cx={p.x} cy={p.y} r={15} fill="none" stroke={MUTED} strokeWidth={1.25} strokeDasharray="3 3.4" />
                )}
              </g>
            );
          })}

          {/* The needle turns to the next move; it holds still under reduced motion. */}
          {/* Judge 2026-12-21, fix 5: the tapped station wears one accent ring for a moment, the size of its door. */}
          {flash !== null && (
            <circle
              data-testid="console-dial-flash"
              data-station={flash}
              cx={stationPoint(flash, C, C, RING).x}
              cy={stationPoint(flash, C, C, RING).y}
              r={20}
              fill="none"
              stroke={ACCENT}
              strokeWidth={1.5}
            />
          )}

          <g
            className="transition-transform duration-[600ms] ease-out motion-reduce:transition-none"
            style={{ transform: `rotate(${stationAngle(m.current)}deg)`, transformOrigin: `${C}px ${C}px` }}
          >
            <line x1={C} y1={C} x2={C} y2={C - NEEDLE} stroke={ACCENT} strokeWidth={2} strokeLinecap="round" />
          </g>
          <circle cx={C} cy={C} r={4} fill={ACCENT} />
        </svg>

        {onStation &&
          m.stations.map((s) => {
            const p = stationPoint(s.id, C, C, RING);
            return (
              <button
                key={s.id}
                type="button"
                data-testid={`console-dial-station-${s.id}`}
                {...(flash === s.id ? { "data-flash": "true" } : {})}
                aria-label={t("yourAiConsole.dial.go", { n: s.id, state: t(`yourAiConsole.dial.state.${s.state}`) })}
                onClick={(event) => onStation(s.id, event.detail > 0)}
                className="absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-[#bcd7e6]"
                style={{ left: `${(p.x / 120) * 100}%`, top: `${(p.y / 120) * 100}%` }}
              />
            );
          })}
      </div>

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
