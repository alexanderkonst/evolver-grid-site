import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  J8_ASK_PATH,
  J8_GROUP_CALL,
  J8_TALK,
  clearNotYet,
  notYetHolds,
  readNotYetUntil,
  readWatched,
  retryDay,
  saveNotYet,
  saveWatched,
} from "@/data/j8Readiness";
import { tr } from "@/lib/villageCopy";

/**
 * ReadyForFmf — the task of J8, «Before FMF: video, questions, ready?» (roadmap row 27).
 * Design: docs/02-strategy/j8-open-fire-architecture-2026-12.md §5. No Sasha in the loop.
 *
 *   A. one short talk (poster first, the player presses play) → «I watched it»
 *   B. «Ask My AI» is always one tap away; never required
 *   C. a group call, only when a host other than Sasha exists (`J8_GROUP_CALL`); otherwise nothing is drawn
 *   D. after the talk: «Am I ready to commit to FMF?»  Yes → `onYes` (the quest records the victory)
 *      Not yet → the door stays open and the question comes back on the next moon (this device).
 */

type Props = {
  /** The label of «Yes» (the quest's `didIt`). */
  yesLabel: string;
  onYes: () => void;
};

const KEY = "village.module.webinar.ready";

const ReadyForFmf = ({ yesLabel, onYes }: Props) => {
  const { t, i18n } = useTranslation();
  const [playing, setPlaying] = useState(false);
  const [watched, setWatched] = useState(readWatched);
  const [until, setUntil] = useState<string | null>(() => {
    const saved = readNotYetUntil();
    return notYetHolds(saved) ? saved : null;
  });
  const title = tr(t, `${KEY}.videoTitle`, "Why this game exists and what FMF changes");

  return (
    <div className="mf__ready" data-testid="j8-ready">
      <div className="mf__video">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${J8_TALK.youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="mf__video-play"
            onClick={() => setPlaying(true)}
            aria-label={`${tr(t, `${KEY}.play`, "Play the talk")}: ${title}`}
          >
            <img src={`https://i.ytimg.com/vi/${J8_TALK.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="mf__video-mark" aria-hidden="true">
              ▶
            </span>
          </button>
        )}
      </div>
      <p className="mf__video-cap">
        {title} · {t(`${KEY}.minutes`, { n: J8_TALK.minutes, defaultValue: "{{n}} min" })}
      </p>

      <p className="mf__fact">
        <Link to={J8_ASK_PATH}>{tr(t, `${KEY}.ask`, "Ask My AI anything about FMF")} →</Link>
      </p>

      {J8_GROUP_CALL ? (
        <p className="mf__fact" data-testid="j8-group-call">
          <a href={J8_GROUP_CALL.joinUrl} target="_blank" rel="noopener noreferrer">
            {t(`${KEY}.group`, {
              host: J8_GROUP_CALL.host,
              minutes: J8_GROUP_CALL.minutes,
              defaultValue: "Free group call with {{host}}, {{minutes}} min, optional",
            })}{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </p>
      ) : null}

      {until ? (
        <div className="mf__ready-q" role="status" data-testid="j8-not-yet">
          <p className="mf__ready-line">
            {t(`${KEY}.notYet`, {
              date: retryDay(until, i18n.language),
              defaultValue: "The door stays open. Come back on {{date}}, when the next moon starts, and answer again.",
            })}
          </p>
          <button
            type="button"
            className="mf__choice-btn"
            onClick={() => {
              clearNotYet();
              setUntil(null);
            }}
          >
            {tr(t, `${KEY}.changed`, "Answer again")}
          </button>
        </div>
      ) : !watched ? (
        <button
          type="button"
          className="mf__go"
          onClick={() => {
            saveWatched();
            setWatched(true);
          }}
        >
          {tr(t, `${KEY}.watched`, "I watched it")} <span aria-hidden="true">→</span>
        </button>
      ) : (
        <div className="mf__ready-q" role="group" aria-labelledby="j8-ready-q">
          <p className="mf__ready-line" id="j8-ready-q">
            {tr(t, `${KEY}.question`, "Am I ready to commit to FMF?")}
          </p>
          <div className="mf__ready-actions">
            <button type="button" className="mf__go" data-testid="j8-yes" onClick={onYes}>
              {yesLabel} <span aria-hidden="true">→</span>
            </button>
            <button
              type="button"
              className="mf__choice-btn"
              data-testid="j8-not-yet-btn"
              onClick={() => setUntil(saveNotYet())}
            >
              {tr(t, `${KEY}.no`, "Not yet")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReadyForFmf;
