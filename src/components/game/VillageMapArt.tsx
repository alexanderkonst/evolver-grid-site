/**
 * VillageMapArt — the village map's picture, with the light of the day (§14.11a).
 *
 * Four renders of one geometry: morning, day, golden hour and the night map (the current one, or the Lunar one).
 * Only the render for the player's local time loads. When the light changes the new render fades in over the old
 * one for 1.5 s (no fade under `prefers-reduced-motion`) and the old one leaves the page. Every render has the
 * same 1024×1024 frame as the night map, so the pins in `.vl-pins` (% of the frame) line up on all four.
 *
 * On every render the painted Town Hall and the painted Collective house (a palapa on the beach) are each their own
 * transparent layer over the map (and over the haze): nothing outside a layer's box differs from the render underneath
 * (scripts/village/check_town_hall_layer.py, check_collective_house_layer.py).
 *
 * The three new renders have no floating crystal, so the Aether crystal is laid over them at the night map's spot.
 * Colour is a Lunar CSS filter driven by `--lunar-dawn` (src/styles/lunar-world.css); this file only draws the images.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { LIGHT_FILES, LIGHT_RECHECK_MS, lightOfDay, lightOverride, type LightOfDay } from "@/lib/villageLight";
import { prefersReducedMotion } from "@/lib/motion";
import "./VillageMapArt.css";

/** How long a change of light cross-fades. */
export const LIGHT_FADE_MS = 1500;
/** The painted Town Hall, one transparent 1024×1024 layer per light (row 32 slice 4; box in public/game/village/town-hall-layer/box.json). */
export const townHallLayerSrc = (light: LightOfDay, nightSrc: string): string =>
  `/game/village/town-hall-layer/${light === "night" ? (nightSrc.includes("/lunar/") ? "lunar" : "night") : light}.webp`;
/** The painted Collective house, one transparent 1024×1024 layer per light (row 33 slice 4; box in public/game/village/collective-house-layer/box.json). */
export const collectiveHouseLayerSrc = (light: LightOfDay, nightSrc: string): string =>
  `/game/village/collective-house-layer/${light === "night" ? (nightSrc.includes("/lunar/") ? "lunar" : "night") : light}.webp`;
/** The crystal asset laid over the day renders; the night map has it painted in. */
export const MAP_CRYSTAL_SRC = "/game/gems/gem_dodeca.png";

/**
 * The light of the day right now, re-checked every 10 minutes and when the tab comes back.
 * A valid `?light=` URL override fixes it for this page view; `enabled` false otherwise means night.
 */
export const useLightOfDay = (enabled: boolean): LightOfDay => {
  const override = lightOverride(window.location.search);
  const [light, setLight] = useState<LightOfDay>(() => override ?? (enabled ? lightOfDay() : "night"));
  useEffect(() => {
    if (override) {
      setLight(override);
      return;
    }
    if (!enabled) {
      setLight("night");
      return;
    }
    const check = () => setLight(lightOfDay());
    check();
    const id = window.setInterval(check, LIGHT_RECHECK_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") check();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [enabled, override]);
  return light;
};

type LayerProps = {
  light: LightOfDay;
  nightSrc: string;
  alt: string;
  width: number;
  height: number;
  /** Fade this render in once its image has loaded (a change of light); false = shown at once (first paint). */
  fade: boolean;
  /** The render that is on screen: carries the alt text. The one underneath is decoration. */
  top: boolean;
  onShown: (light: LightOfDay) => void;
};

const Layer = ({ light, nightSrc, alt, width, height, fade, top, onShown }: LayerProps) => {
  const haze = light === "morning" || light === "golden" || light === "night" ? `/game/village/haze/${light}.png` : null;
  const [mapReady, setMapReady] = useState(false);
  const [hazeReady, setHazeReady] = useState(false);
  const shown = !fade || (mapReady && (!haze || hazeReady));
  const imgRef = useRef<HTMLImageElement>(null);
  const layerRef = useRef<HTMLSpanElement>(null);
  const reveal = useCallback(() => {
    // A cached image can load before the browser has painted the layer at opacity 0, and then there is nothing to fade
    // from. Reading the layout flushes that first style, so the change to "shown" always transitions.
    layerRef.current?.getBoundingClientRect();
    setMapReady(true);
  }, []);
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) reveal();
  }, [reveal]);
  useEffect(() => {
    if (shown && top) onShown(light);
    // onShown is stable; run when this render becomes the visible top one.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, top]);
  const src = light === "night" ? nightSrc : LIGHT_FILES[light];
  return (
    <span ref={layerRef} className="vl-light-layer" data-light={light} data-top={top ? "true" : "false"} data-shown={shown ? "true" : "false"} data-testid={`village-light-${light}`}>
      <img
        ref={imgRef}
        className="vl-map-img"
        src={src}
        alt={top ? alt : ""}
        aria-hidden={top ? undefined : true}
        width={width}
        height={height}
        decoding="async"
        onLoad={reveal}
        onError={reveal}
      />
      <span className="vl-map-surf" data-testid="village-map-surf" aria-hidden="true" />
      <span className="vl-coastal-spray" data-testid="village-coastal-spray" aria-hidden="true">
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i} className="vl-coastal-spray__puff" data-testid={`village-coastal-spray-${i}`} />
        ))}
      </span>
      {haze && (
        <img
          className="vl-map-haze"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          src={haze}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
          onLoad={() => setHazeReady(true)}
          onError={() => setHazeReady(true)}
        />
      )}
      {/* The painted Town Hall on the hill behind the compound; the pin from villagePlaces stays on top of it. */}
      <img
        className="vl-town-hall-layer"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        src={townHallLayerSrc(light, nightSrc)}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        decoding="async"
        data-testid={`village-town-hall-layer-${light}`}
      />
      {/* The painted Collective house, a triangular bamboo palapa on its beach at the left edge; its pin stays on top. */}
      <img
        className="vl-collective-house-layer"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        src={collectiveHouseLayerSrc(light, nightSrc)}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        decoding="async"
        data-testid={`village-collective-house-layer-${light}`}
      />
      <span className="vl-waterfall-spray" data-testid="village-waterfall-spray" aria-hidden="true">
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i} className="vl-waterfall-spray__blob" data-testid={`village-waterfall-spray-${i}`} />
        ))}
      </span>
      <span className="vl-palm-crowns" data-testid="village-palm-crowns" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} className="vl-palm-crown" data-testid={`village-palm-crown-${i}`} />
        ))}
      </span>
      {light === "night" ? (
        <span className="vl-palm-lights" data-testid="village-palm-lights" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="vl-palm-light" data-testid={`village-palm-light-${i}`} />
          ))}
        </span>
      ) : null}
      {light !== "night" ? (
        <img
          className="vl-map-crystal"
          src={MAP_CRYSTAL_SRC}
          alt=""
          aria-hidden="true"
          width={360}
          height={360}
          decoding="async"
          data-testid="village-map-crystal"
        />
      ) : null}
    </span>
  );
};

type Props = {
  /** The light to show (from `useLightOfDay`). */
  light: LightOfDay;
  /** The night map for the live skin (`useSceneSrc(VILLAGE_MAP.image)`). */
  nightSrc: string;
  alt: string;
  width: number;
  height: number;
};

const noop = () => {};

const VillageMapArt = ({ light, nightSrc, alt, width, height }: Props) => {
  const [layers, setLayers] = useState<{ now: LightOfDay; under: LightOfDay | null; fade: boolean }>({ now: light, under: null, fade: false });
  const [tabHidden, setTabHidden] = useState(() => document.visibilityState === "hidden");

  useEffect(() => {
    const syncVisibility = () => setTabHidden(document.visibilityState === "hidden");
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);
  // A new light puts the old render underneath; it leaves once the new one is fully in.
  if (light !== layers.now) setLayers({ now: light, under: layers.now, fade: true });

  const fadeTimer = useRef<number | undefined>(undefined);
  /** The light whose render last reported it is fully loaded and on top. */
  const shownLight = useRef<LightOfDay | null>(null);
  useEffect(() => () => window.clearTimeout(fadeTimer.current), []);

  // The old render may only leave once the render on top has loaded and had its full fade.
  const onNowShown = useCallback((l: LightOfDay) => {
    shownLight.current = l;
    window.clearTimeout(fadeTimer.current);
    const wait = prefersReducedMotion() ? 0 : LIGHT_FADE_MS;
    fadeTimer.current = window.setTimeout(
      () => setLayers((cur) => (cur.under && shownLight.current === cur.now ? { ...cur, under: null } : cur)),
      wait,
    );
  }, []);

  const common = { nightSrc, alt, width, height };
  // Stable order and key per light, so a layer that goes from top to underneath keeps its DOM node (no reload, no flicker);
  // the stacking is CSS (`data-top`).
  const lights = [layers.now, ...(layers.under ? [layers.under] : [])].sort();
  return (
    <>
      {/* The place pin from villagePlaces is canonical; the older custom overlay sits over empty jungle. */}
      <style>{".vl-pins > .vl-townhall-pin { display: none; }"}</style>
      <span className={`vl-light${tabHidden ? " vl-light--ambient-paused" : ""}`} data-light={layers.now} data-testid="village-map-art">
        {lights.map((l) => (
          <Layer key={l} light={l} fade={l === layers.now && layers.fade} top={l === layers.now} onShown={l === layers.now ? onNowShown : noop} {...common} />
        ))}
      </span>
    </>
  );
};

export default VillageMapArt;
