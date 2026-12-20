import { useEffect, useState } from "react";
import { useClockFinishValue } from "@/components/game/BiologicClock";
import { STAGE_BGS, STAGE_BG_PLACEHOLDER, stageBgFor, stageBgSources, type StageBg } from "@/lib/clockStage";
import "./ClockBackdrop.css";

/**
 * The three background pictures around the dial (§0 L-2, Clock D), as a layer that fills its parent (the parent is `position: relative`, the clock sits
 * above it). One per theme: the picture follows the dial's finish (the crown), with a
 * 400 ms cross-fade. Used on the stage `/equilibrium` and the product `/build/equilibrium` only; the Village never mounts it (its map is the
 * background), so the village clock stays bare. Only the pictures shown so far are loaded (the first one at once, each other on its first use),
 * as a portrait / landscape `w` srcset, so a phone never fetches the iPad's file.
 */
export const ClockBackdrop = ({ place, sizes = "100vw" }: { place: "stage" | "product"; /** The picture's drawn width, for the `w` srcset (the product block is narrower than the window). */ sizes?: string }) => {
  const finish = useClockFinishValue();
  const bg = stageBgFor(finish);
  const [seen, setSeen] = useState<readonly StageBg[]>([bg]);
  useEffect(() => { setSeen((s) => (s.includes(bg) ? s : [...s, bg])); }, [bg]);
  const shown = seen.includes(bg) ? seen : [...seen, bg]; // the very render that changes the finish already has its picture
  return (
    <div className="clock-backdrop" data-bg={bg} data-finish={finish} data-place={place} style={{ backgroundColor: STAGE_BG_PLACEHOLDER[bg] }}>
      {STAGE_BGS.map((b) => {
        const src = stageBgSources(b);
        return (
          <picture key={b} className="clock-backdrop__bg" data-bg-layer={b} data-on={b === bg ? "true" : "false"} aria-hidden="true">
            {shown.includes(b) && (
              <>
                <source media="(orientation: portrait)" type="image/webp" srcSet={src.portrait} sizes={sizes} />
                <source type="image/webp" srcSet={src.landscape} sizes={sizes} />
                <img src={src.fallback} alt="" draggable={false} decoding="async" />
              </>
            )}
          </picture>
        );
      })}
    </div>
  );
};

export default ClockBackdrop;
