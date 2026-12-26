import { useState } from "react";
import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PLACE_ROOMS } from "@/data/placeRooms";
import type { VillagePlace } from "@/data/villagePlaces";
import { journeyOptionalWord } from "@/lib/journeyLabels";
import { placeRooms, QUEST_BOARD_KEY, type PlaceRoomRow } from "@/lib/placeRooms";
import type { NextMove, PlaceSave, PlaceStateName } from "@/lib/placeState";
import { placeName, stateWordText, tr } from "@/lib/villageCopy";

/**
 * The second pane of a place scene (GoBY §25.3): the scene and this pane stand together, and
 * the pane lists every room of the place at once, so a player takes in all options in one
 * glance. On the Quest Board it lists the order of quests instead (Journey J1–J7, then the
 * real-world quests J8–J12).
 *
 * It opens when the player enters a place (the parent keys it by place, so every entry starts
 * open on a wide screen) and when the player is looking at the quest order (also open on a
 * phone). A phone otherwise starts it closed behind one visible «Rooms» control.
 * Closed rooms are not links: `aria-disabled`, with the one line that says what opens them.
 *
 * One glow (§25.4 step 1): the row the player's next move leads to reads `next` (from the same
 * `nextMove` as the map card and the rail chip); no other row does.
 *
 * No text sits under a control (§25.3, Hark pass on #457): the title and the Hide button share a
 * fixed header row, and only the rows below it scroll. While the pane is closed it is not drawn,
 * so the «Rooms» control that reopens it covers nothing.
 */

type Props = {
  place: VillagePlace;
  save: PlaceSave;
  signedIn: boolean;
  /** Phone width: the pane is a bottom sheet and starts closed (except on the Quest Board). */
  mobile: boolean;
  /** The one next move (`nextMove`); null until the save has loaded. */
  move?: NextMove | null;
  /**
   * The save has loaded (`usePlaceStates().ready`). Until then the rows are neutral, with no lock and no state
   * word: they are read from an empty save, so «closed» would flash and then lift (#562 item 11).
   */
  ready?: boolean;
};

type Row = { id: string; name: string; line: string; state: PlaceStateName; to: string; no?: number; optional?: boolean };

const RoomRow = ({ row, t }: { row: Row; t: ReturnType<typeof useTranslation>["t"] }) => {
  const word = row.state === "closed" ? null : stateWordText(row.state, t);
  const body = (
    <>
      <span className="vl-rooms__name">
        {row.no ? <span className="vl-rooms__no" aria-hidden="true">{row.no}</span> : null}
        {/* One text item, so the space before «(optional)» is a real space, not flex gap. */}
        <span className="vl-rooms__label">
          {row.name}
          {row.optional ? <>{" "}<span className="vl-rooms__opt">({journeyOptionalWord(t)})</span></> : null}
        </span>
        {row.state === "closed" ? <Lock aria-hidden="true" className="vl-rooms__lock" size={13} strokeWidth={1.75} data-testid="room-lock" /> : null}
        {word ? <span className="vl-rooms__state">{word}</span> : null}
      </span>
      {row.line ? <span className="vl-rooms__line">{row.line}</span> : null}
    </>
  );
  return row.state === "closed" ? (
    <li className="vl-rooms__row is-closed" data-room-state="closed">
      <a role="link" aria-disabled="true" tabIndex={0}>{body}</a>
    </li>
  ) : (
    <li className="vl-rooms__row" data-room-state={row.state}>
      <Link to={row.to}>{body}</Link>
    </li>
  );
};

const PlaceRoomsPane = ({ place, save, signedIn, mobile, move = null, ready = true }: Props) => {
  const { t } = useTranslation();
  const questOrder = place.key === QUEST_BOARD_KEY;
  // A place with a door anyone may walk through (the Market's Shop) opens its pane on a phone too:
  // the tap on the map must end one tap from that door, not behind a «Rooms» control.
  const openDoor = (PLACE_ROOMS[place.key] ?? []).some((r) => r.alwaysOpen);
  const [open, setOpen] = useState(!mobile || questOrder || openDoor);
  const view = placeRooms(place, save, { t, signedIn, move });

  const rooms: Row[] = view.rooms.map((r: PlaceRoomRow) => ({ ...r }));
  const journey: Row[] = (view.order?.journey ?? []).map((r) => ({
    id: r.id,
    name: r.label,
    line: r.state === "closed" ? r.line : r.doneWhen,
    state: r.state,
    to: r.to,
    no: r.no,
    optional: r.optional,
  }));
  const world: Row[] = (view.order?.world ?? []).map((r) => ({
    id: r.id,
    name: r.title,
    line: r.line,
    state: r.state,
    to: r.to,
  }));

  if (move?.callId && move.place.key === place.key) {
    const row: Row = { id: move.callId, name: tr(t, "moonCall.eyebrow", "This moon's call"), line: move.title, state: "next", to: move.to };
    const index = journey.findIndex(r => r.to === move.to);
    if (index >= 0) journey[index] = row;
    else journey.unshift(row);
  }

  if (rooms.length === 0 && journey.length === 0) return null;

  if (!ready) {
    for (const row of [...rooms, ...journey, ...world]) {
      row.state = "open";
      row.line = "";
    }
  }

  const title = questOrder ? tr(t, "village.rooms.order", "Quest order") : tr(t, "village.rooms.title", "Rooms");
  const hideLabel = tr(t, "village.rooms.hide", "Hide");
  return (
    <>
      {open ? null : (
        <button
          type="button"
          className="vl-mono vl-rooms__toggle"
          aria-expanded={false}
          aria-controls="vl-rooms"
          onClick={() => setOpen(true)}
        >
          {title}
        </button>
      )}
      <aside
        id="vl-rooms"
        className={`vl-rooms${open ? " is-open" : ""}`}
        aria-label={`${placeName(place, t)}: ${title}`}
        aria-hidden={open ? undefined : true}
        // `inert` keeps focus and taps out of a closed pane (React 18 has no prop for it).
        ref={(el) => {
          if (!el) return;
          if (open) el.removeAttribute("inert");
          else el.setAttribute("inert", "");
        }}
      >
        <div className="vl-rooms__head">
          <p className="vl-mono vl-rooms__title">{title}</p>
          <button
            type="button"
            className="vl-mono vl-rooms__hide"
            aria-expanded={open}
            aria-controls="vl-rooms"
            onClick={() => setOpen(false)}
          >
            {hideLabel}
          </button>
        </div>
        <div className="vl-rooms__body">
          {rooms.length > 0 ? (
            <ul className="vl-rooms__list">
              {rooms.map((r) => <RoomRow key={r.id} row={r} t={t} />)}
            </ul>
          ) : null}
          {journey.length > 0 ? (
            <>
              <p className="vl-mono vl-rooms__group">{tr(t, "village.rooms.journey", "The Journey")}</p>
              <ol className="vl-rooms__list">
                {journey.map((r) => <RoomRow key={r.id} row={r} t={t} />)}
              </ol>
              <p className="vl-mono vl-rooms__group">{tr(t, "village.rooms.world", "In the world")}</p>
              <ul className="vl-rooms__list">
                {world.map((r) => <RoomRow key={r.id} row={r} t={t} />)}
              </ul>
            </>
          ) : null}
        </div>
      </aside>
    </>
  );
};

export default PlaceRoomsPane;
