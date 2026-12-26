import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FONTS_HREF } from "@/lib/gameFonts";
import { getVillageSky, villageSkyMood } from "@/lib/villageSky";
import VillageMapArt, { useLightOfDay } from "@/components/game/VillageMapArt";
import MoonDial from "@/components/game/MoonDial";
import { MAP_STAGE, SkyMoon, SkyVeil, skyVars } from "@/pages/Village";
import { getVillagePlace } from "@/data/villagePlaces";
import { isLightSkin, useDocumentSkin, useSceneSrc } from "@/lib/sceneSrc";
import { placeName, tr } from "@/lib/villageCopy";
import {
  VILLAGE_LINE_MAX,
  VILLAGE_NAME_MAX,
  createVillage,
  enabledPlaces,
  loadVillage,
  loadVillages,
  saveVillage,
  slugFromName,
  villageIssues,
  type VillageCreatorType,
  type VillageRecord,
} from "@/lib/villageCreate";
import "./Village.css";

/**
 * VillageOf — the map and the moon dial of a village a player, a collective or an author has created
 * (roadmap row 8e, slice 2; schema: docs/specs/village/create-schema.md).
 *
 * `/village/of` is the small create form and the list of this device's villages; `/village/of/:slug` opens one village:
 * the same map frame as the Village, only its enabled places as pins, and the one real moon dial (the sky is shared,
 * never a copy of its own). The page reuses the Village's map art, sky and dial; it does not fork them.
 */

const CREATORS: { value: VillageCreatorType; label: string }[] = [
  { value: "player", label: "A player" },
  { value: "collective", label: "A collective" },
  { value: "author", label: "An author with a shop" },
];

const useVillageChrome = () => {
  const { t } = useTranslation();
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTS_HREF;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);
  return t;
};

const CreateForm = () => {
  const t = useVillageChrome();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [line, setLine] = useState("");
  const [creator, setCreator] = useState<VillageCreatorType>("player");
  const [error, setError] = useState<string | null>(null);
  const villages = useMemo(() => loadVillages(), []);
  const slug = slugFromName(name);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const input = { name, line, creator_type: creator };
    const issues = villageIssues({ ...input, slug });
    if (issues.length > 0) {
      setError(
        issues.includes("slug-reserved")
          ? tr(t, "village.of.error.reserved", "This address belongs to the Village. Try another name.")
          : tr(t, "village.of.error.invalid", "Give the village a name of 1 to 40 letters or digits."),
      );
      return;
    }
    const record = createVillage({ ...input, slug });
    if (!record || !saveVillage(record)) {
      setError(tr(t, "village.of.error.taken", "A village with this address already exists on this device."));
      return;
    }
    navigate(`/village/of/${record.slug}`);
  };

  return (
    <div className="vl-root" data-view="map" style={{ padding: "clamp(28px, 5vh, 64px) clamp(24px, 4vw, 64px)" }}>
      <main style={{ maxWidth: 480 }}>
        <p className="vl-mono">{tr(t, "village.of.eyebrow", "A village of your own")}</p>
        <h1>{tr(t, "village.of.create", "Create a village")}</h1>
        <form onSubmit={submit} noValidate>
          <p>
            <label>
              {tr(t, "village.of.name", "Village name")}
              <br />
              <input value={name} maxLength={VILLAGE_NAME_MAX} onChange={(e) => setName(e.target.value)} required />
            </label>
          </p>
          <p>
            <label>
              {tr(t, "village.of.line", "Short line (optional)")}
              <br />
              <input value={line} maxLength={VILLAGE_LINE_MAX} onChange={(e) => setLine(e.target.value)} />
            </label>
          </p>
          <p>
            <label>
              {tr(t, "village.of.creator", "Who creates it")}
              <br />
              <select value={creator} onChange={(e) => setCreator(e.target.value as VillageCreatorType)}>
                {CREATORS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {tr(t, `village.of.creator.${c.value}`, c.label)}
                  </option>
                ))}
              </select>
            </label>
          </p>
          {error && <p role="alert">{error}</p>}
          <button type="submit">{tr(t, "village.of.submit", "Create the village")}</button>
        </form>
        {villages.length > 0 && (
          <>
            <h2>{tr(t, "village.of.yours", "Villages on this device")}</h2>
            <ul>
              {villages.map((v) => (
                <li key={v.slug}>
                  <Link to={`/village/of/${v.slug}`}>{v.name}</Link>
                </li>
              ))}
            </ul>
          </>
        )}
        <p>
          <Link to="/village">{tr(t, "village.of.back", "← The Digital Village")}</Link>
        </p>
      </main>
    </div>
  );
};

/** The map and the moon dial of one created village. */
export const VillageMap = ({ village }: { village: VillageRecord }) => {
  const t = useVillageChrome();
  const sky = useMemo(() => getVillageSky(), []);
  const skinName = useDocumentSkin();
  const light = useLightOfDay(!isLightSkin(skinName));
  const mapSrc = useSceneSrc(village.map.night_image);
  const places = enabledPlaces(village);

  useEffect(() => {
    const prev = document.title;
    const own = `${village.name} · ${tr(t, "village.tabTitle", "The Digital Village · FindYourTopTalent")}`;
    document.title = own;
    return () => {
      if (document.title === own) document.title = prev;
    };
  }, [t, village.name]);

  const stage = {
    ...MAP_STAGE,
    "--vl-ar": `${village.map.frame_width} / ${village.map.frame_height}`,
    "--vl-ratio": village.map.frame_width / village.map.frame_height,
    "--vl-fx": `${village.map.focus_x}%`,
    "--vl-fy": `${village.map.focus_y}%`,
  } as CSSProperties;

  return (
    <div className="vl-root" data-view="map" data-testid="village-of" data-village={village.slug} style={skyVars(sky)}>
      <main>
        <section className="vl-layer vl-map is-on" aria-label={`${village.name}: ${tr(t, "village.mapAria", "Digital Village map")}`}>
          <header className="vl-head vl-intro">
            <p className="vl-mono">{tr(t, "village.of.eyebrow", "A village of your own")}</p>
            <h1>{village.name}</h1>
            {village.line && <p className="vl-mono">{village.line}</p>}
            <p className="vl-mono vl-moonline">{villageSkyMood(sky.phase, t)}</p>
          </header>
          <div className="vl-frame" style={stage}>
            <div className="vl-cover">
              <div className="vl-zoom">
                <div className="vl-drift">
                  <VillageMapArt
                    light={light}
                    nightSrc={mapSrc}
                    alt={tr(t, "village.map.alt", "The Digital Village from above at dusk")}
                    width={village.map.frame_width}
                    height={village.map.frame_height}
                  />
                  <SkyVeil light={light} />
                  <ul className="vl-pins">
                    {places.map((entry, i) => {
                      const place = getVillagePlace(entry.place_key);
                      if (!place) return null;
                      const style = { left: `${entry.pin_x}%`, top: `${entry.pin_y}%`, "--vl-d": `${-i * 0.55}s`, "--vl-ly": `${place.labelDy ?? 0}px` } as CSSProperties;
                      return (
                        <li key={entry.place_key} className={`vl-pin${place.side === "left" ? " vl-pin--left" : ""}`} style={style} data-place={entry.place_key} data-element={entry.element}>
                          <Link className="vl-pin__link" to={`/village/${entry.place_key}`}>
                            <span className="vl-dot" aria-hidden="true" />
                            <span className="vl-pin__name">{placeName(place, t)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
            <div className="vl-vignette" aria-hidden="true" />
            <SkyMoon sky={sky} />
            {village.moon_dial.enabled && <MoonDial className="vl-watch" />}
          </div>
          {/* Phone (≤767px): the imported Village.css turns the pins' links off (pointer-events: none) and the list is the menu,
              exactly as in the Village. Hidden on desktop by `.vl-list { display: none }`. Rows are ≥44px tall (18px padding + the name). */}
          <nav className="vl-list" aria-label={tr(t, "village.placesNav", "Places")} data-testid="village-of-list">
            <ul>
              {places.map((entry) => {
                const place = getVillagePlace(entry.place_key);
                if (!place) return null;
                return (
                  <li key={entry.place_key} data-place={entry.place_key}>
                    <Link to={`/village/${entry.place_key}`}>
                      <span className="vl-list__name">{placeName(place, t)}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <p className="vl-mono" style={{ position: "absolute", zIndex: 3, left: "clamp(24px, 4vw, 64px)", bottom: 24 }}>
            <Link to="/village">{tr(t, "village.of.back", "← The Digital Village")}</Link>
          </p>
        </section>
      </main>
    </div>
  );
};

const VillageOf = () => {
  const { slug } = useParams<{ slug?: string }>();
  const t = useVillageChrome();
  const village = useMemo(() => loadVillage(slug), [slug]);
  if (!slug) return <CreateForm />;
  if (!village) {
    return (
      <div className="vl-root" data-view="map" style={{ padding: "clamp(28px, 5vh, 64px) clamp(24px, 4vw, 64px)" }}>
        <main>
          <h1>{tr(t, "village.of.missing", "This village is not on this device")}</h1>
          <p>
            <Link to="/village/of">{tr(t, "village.of.create", "Create a village")}</Link>
          </p>
        </main>
      </div>
    );
  }
  return <VillageMap village={village} />;
};

export default VillageOf;
