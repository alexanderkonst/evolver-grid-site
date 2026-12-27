import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FONTS_HREF } from "@/lib/gameFonts";
import { getVillageSky, villageSkyMood } from "@/lib/villageSky";
import VillageMapArt, { useLightOfDay } from "@/components/game/VillageMapArt";
import MoonDial from "@/components/game/MoonDial";
import { MAP_STAGE, SkyMoon, SkyVeil, skyVars } from "@/pages/Village";
import { VILLAGE_MAP, getVillagePlace, type VillagePlace } from "@/data/villagePlaces";
import { isLightSkin, useDocumentSkin, useSceneSrc } from "@/lib/sceneSrc";
import { placeName, tr } from "@/lib/villageCopy";
import { useCharacterSheet } from "@/hooks/useCharacterSheet";
import { PlaceState, PlaceStateTag } from "@/components/game/PlaceState";
import { openDoorOf } from "@/lib/placeRooms";
import { hasGuestTopTalentResult } from "@/lib/firstVisit";
import { placeSaveFromSheet, placeState, type PlaceStateName } from "@/lib/placeState";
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
import "./VillageOf.css";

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
  const bg = useSceneSrc(VILLAGE_MAP.image);
  const slug = slugFromName(name);
  const nameLength = name.trim().length;
  const tooLong = nameLength > VILLAGE_NAME_MAX;
  // The limit is shown the moment it is passed, not only on submit (judge row 8e, second pass: "60 / 40" with no error).
  const longMessage = String(
    t("village.of.error.long", { length: nameLength, max: VILLAGE_NAME_MAX, defaultValue: "The name can be {{max}} characters at most. Yours has {{length}}." }),
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const input = { name, line, creator_type: creator };
    const issues = villageIssues({ ...input, slug });
    if (issues.length > 0) {
      setError(
        issues.includes("slug-reserved")
          ? tr(t, "village.of.error.reserved", "This address belongs to the Village. Try another name.")
          : tooLong
          ? longMessage
          : nameLength < 1
          ? tr(t, "village.of.error.empty", "Give the village a name.")
          : tr(t, "village.of.error.slug", "The address needs at least 3 Latin letters or digits from the name. Add a name in Latin letters."),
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
    <div className="vl-root vo-page" data-view="map" data-testid="village-of-create">
      <img className="vo-bg" src={bg} alt="" aria-hidden="true" width={VILLAGE_MAP.width} height={VILLAGE_MAP.height} />
      <div className="vo-shade" aria-hidden="true" />
      <main className="vo-main">
        <header className="vl-head vl-intro vo-head">
          <p className="vl-mono">{tr(t, "village.of.eyebrow", "A village of your own")}</p>
          <h1>{tr(t, "village.of.create", "Create a village")}</h1>
        </header>
        <form className="vo-form" onSubmit={submit} noValidate>
          <label className="vo-field">
            <span className="vl-mono">{tr(t, "village.of.name", "Village name")}</span>
            <input
              className="vo-input"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              aria-invalid={tooLong || undefined}
              aria-describedby={tooLong ? "vo-name-count vo-name-error" : "vo-name-count"}
              autoComplete="off"
            />
            <span id="vo-name-count" className={`vl-mono vo-count${tooLong ? " is-over" : ""}`}>
              {nameLength} / {VILLAGE_NAME_MAX}
            </span>
            {tooLong && (
              <span id="vo-name-error" className="vo-error" role="alert">
                {longMessage}
              </span>
            )}
          </label>
          <label className="vo-field">
            <span className="vl-mono">{tr(t, "village.of.line", "Short line (optional)")}</span>
            <input className="vo-input" value={line} maxLength={VILLAGE_LINE_MAX} onChange={(e) => setLine(e.target.value)} autoComplete="off" />
          </label>
          <label className="vo-field">
            <span className="vl-mono">{tr(t, "village.of.creator", "Who creates it")}</span>
            <select className="vo-input vo-select" value={creator} onChange={(e) => setCreator(e.target.value as VillageCreatorType)}>
              {CREATORS.map((c) => (
                <option key={c.value} value={c.value}>
                  {tr(t, `village.of.who.${c.value}`, c.label)}
                </option>
              ))}
            </select>
          </label>
          {error && !(tooLong && error === longMessage) && (
            <p className="vo-error" role="alert">
              {error}
            </p>
          )}
          <button className="vl-enter vo-submit" type="submit" aria-disabled={tooLong || undefined}>
            {tr(t, "village.of.submit", "Create the village")}
          </button>
        </form>
        {villages.length > 0 && (
          <section className="vo-list" aria-label={tr(t, "village.of.yours", "Villages on this device")}>
            <h2 className="vl-mono">{tr(t, "village.of.yours", "Villages on this device")}</h2>
            <ul>
              {villages.map((v) => (
                <li key={v.slug}>
                  <Link to={`/village/of/${v.slug}`}>{v.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p className="vl-mono vo-back">
          <Link className="vo-link" to="/village">
            {tr(t, "village.of.back", "← The Digital Village")}
          </Link>
        </p>
      </main>
    </div>
  );
};

/**
 * The state of each place of a created village, read from the same save and the same rules as the Village.
 * A place the player has not opened stays closed here too (judge 2026-12-26, row 8e). Until the save loads, every place draws open.
 */
const usePlaceStates = (places: VillagePlace[]): PlaceStateName[] => {
  const sheet = useCharacterSheet();
  const ready = !sheet.isLoading;
  const guestResult = !sheet.userId && hasGuestTopTalentResult();
  const save = placeSaveFromSheet(sheet, new Date(), { "guest-result": guestResult });
  return places.map((p) => (ready ? placeState(p, save) : "open"));
};

/** Where a tap on a place leads: a closed place with an open door goes through the door; My AI goes to its own page (the Village opens it as an instrument). */
const hrefOf = (p: VillagePlace, state: PlaceStateName): string =>
  (state === "closed" ? openDoorOf(p)?.to : undefined) ?? (p.key === "oracle" ? p.to : `/village/${p.key}`);

/** The map and the moon dial of one created village. */
export const VillageMap = ({ village }: { village: VillageRecord }) => {
  const t = useVillageChrome();
  const sky = useMemo(() => getVillageSky(), []);
  const skinName = useDocumentSkin();
  const light = useLightOfDay(!isLightSkin(skinName));
  const mapSrc = useSceneSrc(village.map.night_image);
  const entries = enabledPlaces(village);
  const shown = usePlaceStates(entries.map((e) => getVillagePlace(e.place_key)).filter((p): p is VillagePlace => !!p));
  // the places the template knows, each with its entry (pin, element) and its state on this player's save
  const places = entries.flatMap((entry) => {
    const place = getVillagePlace(entry.place_key);
    return place ? [{ entry, place }] : [];
  }).map((x, i) => ({ ...x, state: shown[i] }));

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
    <div className="vl-root vo-map" data-view="map" data-testid="village-of" data-village={village.slug} style={skyVars(sky)}>
      <main>
        <section className="vl-layer vl-map is-on" aria-label={`${village.name}: ${tr(t, "village.mapAria", "Digital Village map")}`}>
          <header className="vl-head vl-intro vo-head">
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
                    {places.map(({ entry, place, state }, i) => {
                      const style = { left: `${entry.pin_x}%`, top: `${entry.pin_y}%`, "--vl-d": `${-i * 0.55}s`, "--vl-ly": `${place.labelDy ?? 0}px` } as CSSProperties;
                      const locked = state === "closed" && !openDoorOf(place);
                      return (
                        // Same pin as the Village: PlaceState gives it data-place-state, which the Lunar skin needs to lift the label above the map image.
                        <PlaceState
                          key={entry.place_key}
                          as="li"
                          state={state}
                          className={`vl-pin${place.side === "left" ? " vl-pin--left" : ""} vl-light--quiet`}
                          style={style}
                          tag={false}
                          disabled={state === "closed" && openDoorOf(place) ? false : undefined}
                        >
                          <span className="vl-window" aria-hidden="true" />
                          {locked ? (
                            <a className="vl-pin__link is-locked" role="link" aria-disabled="true" tabIndex={0} data-place={entry.place_key} data-element={entry.element}>
                              <span className="vl-dot ps-fade" aria-hidden="true" />
                              <span className="vl-pin__name">{placeName(place, t)}</span>
                              <PlaceStateTag state={state} />
                            </a>
                          ) : (
                            <Link className="vl-pin__link" to={hrefOf(place, state)} data-place={entry.place_key} data-element={entry.element}>
                              <span className="vl-dot ps-fade" aria-hidden="true" />
                              <span className="vl-pin__name">{placeName(place, t)}</span>
                              <PlaceStateTag state={state} />
                            </Link>
                          )}
                        </PlaceState>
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
              {places.map(({ entry, place, state }) => (
                <PlaceState key={entry.place_key} as="li" state={state} tag={false} disabled={state === "closed" && openDoorOf(place) ? false : undefined}>
                  {state === "closed" && !openDoorOf(place) ? (
                    <a role="link" aria-disabled="true" tabIndex={0} className="is-locked" data-place={entry.place_key}>
                      <span className="vl-list__name">{placeName(place, t)}</span>
                      <PlaceStateTag state={state} />
                    </a>
                  ) : (
                    <Link to={hrefOf(place, state)} data-place={entry.place_key}>
                      <span className="vl-list__name">{placeName(place, t)}</span>
                      <PlaceStateTag state={state} />
                    </Link>
                  )}
                </PlaceState>
              ))}
            </ul>
          </nav>
          <Link className="vl-mono vl-corner" to="/village" aria-label={tr(t, "village.of.backAria", "Back to the Digital Village")}>
            <span className="vl-corner__full">{tr(t, "village.of.back", "← The Digital Village")}</span>
            <span className="vl-corner__icon" aria-hidden="true">←</span>
          </Link>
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
      <div className="vl-root vo-page" data-view="map">
        <div className="vo-shade" aria-hidden="true" />
        <main className="vo-main">
          <header className="vl-head vl-intro vo-head">
            <h1>{tr(t, "village.of.missing", "This village is not on this device")}</h1>
          </header>
          <p className="vl-mono vo-back">
            <Link className="vo-link" to="/village/of">
              {tr(t, "village.of.create", "Create a village")}
            </Link>
          </p>
        </main>
      </div>
    );
  }
  return <VillageMap village={village} />;
};

export default VillageOf;
