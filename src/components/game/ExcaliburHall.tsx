import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import * as Dialog from "@radix-ui/react-dialog";
import { EXCALIBUR_BOOKING_HREF } from "@/data/excaliburBooking";
import type { HallState } from "@/hooks/useExcaliburHall";
import {
  EXCALIBUR_PAGE,
  HALL_SIGN_IN_HREF,
  STONE_PAGE,
  HALL_SPOT,
  SIGNAL_ORDER,
  hallLang,
  hallLetter,
  hallSignalName,
} from "@/lib/excaliburHall";
import { tr } from "@/lib/villageCopy";
import "./ExcaliburHall.css";

/**
 * The one closed hall on the Village map (roadmap Step 4, 4.5): the Excalibur circle with Sasha.
 *
 * Three pieces, placed by src/pages/Village.tsx: the pin on the map (a button on desktop, a dot on a phone), the row
 * in the phone's place list, and the door (a dialog) both open. The door says «Opens when the sword is drawn» and
 * shows the four signals of the 4.1 record with the player's own state; with D logged it opens onto the booking
 * (src/data/excaliburBooking.ts). Every other building keeps its own rule: the hall is not in VILLAGE_PLACES.
 *
 * Plain words, no points, no confetti. The dialog has no motion of its own beyond a short fade, off under reduced motion.
 */

export type { HallState } from "@/hooks/useExcaliburHall";

const useHallWords = () => {
  const { t, i18n } = useTranslation();
  const lang = hallLang(i18n?.resolvedLanguage ?? i18n?.language);
  const w = (key: string, english: string) => tr(t, `village.hall.${key}`, english);
  return {
    t,
    lang,
    name: w("name", "Excalibur circle"),
    inside: w("inside", "Your session with Sasha, group or one to one."),
    // The same sentence as the Uniqueness line on /path: one string, two surfaces.
    closed: tr(t, "pathPage.line.hallClosed", "Opens when the sword is drawn"),
    open: w("open", "The door is open. Book your session with Sasha."),
    tagOpen: w("tagOpen", "Door open"),
    tagClosed: w("tagClosed", "Closed"),
    signsTitle: w("signsTitle", "Your four signals"),
    marked: w("marked", "Marked"),
    notYet: w("notYet", "Not yet"),
    markThem: w("markThem", "Mark them on the Excalibur page"),
    signIn: w("signIn", "Sign in to mark them"),
    seeStone: w("seeStone", "See the stone and the two rites"),
    book: w("book", "Book the session"),
    close: w("close", "Close"),
    loading: w("loading", "Reading your signals…"),
    failed: w("failed", "Could not read your signals just now."),
    retry: w("retry", "Try again"),
  };
};

/**
 * The hall's state word tells the truth its door tells (judge FAIL #4, row 4): closed until signal D is logged
 * («Opens when the sword is drawn» inside), open after. The door itself can always be tapped, to see why.
 * No state while the first read runs (WP8-5); after it, a failed read stays closed, so the chip never vanishes.
 */
const stateOf = (hall: HallState) => (hall.status === "loading" ? undefined : hall.status === "ready" && hall.view.open ? "open" : "closed");

/** «Closed» until the sword is drawn, «Door open» after. Nothing until the signals are read. */
const HallTag = ({ hall, words }: { hall: HallState; words: ReturnType<typeof useHallWords> }) => {
  const state = stateOf(hall);
  if (!state) return null;
  return state === "open" ? (
    <span className="ps-tag ps-tag--open vl-hall-tag" data-tag="open">{words.tagOpen}</span>
  ) : (
    <span className="ps-tag ps-tag--closed vl-hall-tag" data-tag="closed">{words.tagClosed}</span>
  );
};

/** `onOpen` receives the button that was pressed, so the door can hand focus back to it on close. */
type OpenProps = { hall: HallState; onOpen: (opener: HTMLElement) => void };

/** The pin, in the map's `.vl-pins` list. Desktop: a 44×44 door that opens the dialog. Phone: a dot only. */
export const ExcaliburHallPin = ({ hall, onOpen, mobile, active, onSelect, buttonRef }: OpenProps & { mobile: boolean; active?: boolean; onSelect?: () => void; buttonRef?: (el: HTMLButtonElement | null) => void }) => {
  const words = useHallWords();
  const style = { left: `${HALL_SPOT.x}%`, top: `${HALL_SPOT.y}%` } as CSSProperties;
  return (
    <li className={`vl-pin vl-hall-pin${active ? " is-active" : ""}`} data-booking-open={hall.view.open} data-place-state={stateOf(hall)} data-testid="hall-pin" style={style}>
      {mobile ? (
        <span className="vl-pin__link" aria-hidden="true">
          <span className="vl-dot vl-hall-dot" />
        </span>
      ) : (
        <button type="button" ref={buttonRef} onMouseEnter={onSelect} onFocus={onSelect} className="vl-pin__link vl-hall-pin__door" aria-haspopup="dialog" onClick={(e) => onOpen(e.currentTarget)} data-testid="hall-door">
          <span className="vl-dot vl-hall-dot" aria-hidden="true" />
          <span className="vl-pin__name">{words.name}</span>
          <HallTag hall={hall} words={words} />
        </button>
      )}
    </li>
  );
};

/** The hall's row in the phone's place list, after the places. The whole row is the door. */
export const ExcaliburHallRow = ({ hall, onOpen }: OpenProps) => {
  const words = useHallWords();
  return (
    <li className="vl-hall-row" data-place-state={stateOf(hall)} data-testid="hall-row">
      <button type="button" className="vl-hall-row__door" aria-haspopup="dialog" onClick={(e) => onOpen(e.currentTarget)}>
        <span className="vl-list__name">{words.name}</span>
        <HallTag hall={hall} words={words} />
        {hall.status === "loading" ? null : <span className="vl-list__line">{stateOf(hall) === "open" ? words.open : words.closed}</span>}
      </button>
    </li>
  );
};

/** The door: what opens the hall, the four signals with the player's own state, and the one way on. */
export const ExcaliburHallDoor = ({
  hall,
  open,
  onOpenChange,
  returnFocusTo,
}: {
  hall: HallState;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The pin or row that opened the door. Neither is a Dialog.Trigger, so focus is handed back by hand. */
  returnFocusTo?: { current: HTMLElement | null };
}) => {
  const words = useHallWords();
  const isOpen = hall.view.open;
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {/* No portal: the dialog stays inside the village root, so it reads the village's colours and skin. */}
      <Dialog.Overlay className="vl-hall-veil" />
      <Dialog.Content className="vl-hall" data-hall-state={isOpen ? "open" : "closed"} data-testid="hall-dialog"
        onCloseAutoFocus={(e) => {
          const opener = returnFocusTo?.current;
          if (opener?.isConnected) {
            e.preventDefault();
            opener.focus();
          }
        }}
      >
        <Dialog.Title className="vl-hall__name">{words.name}</Dialog.Title>
        <p className="vl-hall__inside">{words.inside}</p>
        <Dialog.Description className="vl-hall__line">{isOpen ? words.open : words.closed}</Dialog.Description>

        <h3 className="vl-hall__signs-title" id="vl-hall-signs">{words.signsTitle}</h3>
        {hall.status === "error" ? (
          <div className="vl-hall__failed" role="alert">
            <p>{words.failed}</p>
            <button type="button" className="vl-hall__retry" onClick={() => hall.reload()}>
              {words.retry}
            </button>
          </div>
        ) : null}
        <ul className="vl-hall__signs" aria-labelledby="vl-hall-signs" aria-busy={hall.status === "loading"}>
          {SIGNAL_ORDER.map((key) => {
            const logged = hall.view.marks[key];
            return (
              <li key={key} className="vl-hall__sign" data-signal={key} data-logged={logged ? "true" : "false"}>
                <span className="vl-hall__mark" aria-hidden="true">{hallLetter(key, words.lang)}</span>
                <span className="vl-hall__sign-name">{hallSignalName(key, words.lang)}</span>
                <span className="vl-hall__sign-state">
                  {hall.status === "loading" ? words.loading : logged ? words.marked : words.notYet}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="vl-hall__go">
          {isOpen ? (
            <a className="vl-enter vl-hall__enter" href={EXCALIBUR_BOOKING_HREF} target="_blank" rel="noopener noreferrer">
              {words.book}
            </a>
          ) : hall.signedIn ? (
            <Link className="vl-enter vl-hall__enter" to={EXCALIBUR_PAGE}>
              {words.markThem}
            </Link>
          ) : (
            <>
              <Link className="vl-enter vl-hall__enter" to={STONE_PAGE} data-testid="hall-stone-link">
                {words.seeStone}
              </Link>
              <Link className="vl-enter vl-hall__enter" to={HALL_SIGN_IN_HREF}>
                {words.signIn}
              </Link>
            </>
          )}
        </div>

        <Dialog.Close className="vl-hall__close" aria-label={words.close}>
          <span aria-hidden="true">×</span>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  );
};
