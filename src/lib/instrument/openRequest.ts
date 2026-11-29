/**
 * Ask the carried instrument to open, from anywhere on the page (issue #562 item 6: the village's
 * «My AI» pin is the air quarter's door to it).
 *
 * `YourAiInstrument` listens while it is carried and answers by cancelling the event. A page that
 * gets no answer knows the instrument is not carried for this player yet, and says so (item 5):
 * a tap never ends in nothing.
 */
export const OPEN_INSTRUMENT_EVENT = "fytt:open-instrument";

/** True when a carried instrument took the request and is opening. */
export function requestInstrumentOpen(target: Pick<Window, "dispatchEvent"> = window): boolean {
  const ev = new CustomEvent(OPEN_INSTRUMENT_EVENT, { cancelable: true });
  // dispatchEvent returns false when a listener called preventDefault.
  return !target.dispatchEvent(ev);
}
