import { useEffect, useId, useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import { ForumError, type VoteValue } from "@/lib/forum/ForumSource";
import { useForumSource } from "@/lib/forum/useForumSource";

/**
 * Forum controls (issue #714, Phase B; docs/templates/forum.md W4, FP10): ▲ score ▼, the
 * Best / New toggle and the composer. They follow the source's capabilities: with the static
 * source they render disabled with «Opens soon»; with the live source they work. No local-only
 * votes and no fake posts.
 */

const NAME_KEY = "etalon-forum-name";

function rememberedName(): string {
  try {
    return window.localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

function rememberName(name: string) {
  try {
    window.localStorage.setItem(NAME_KEY, name);
  } catch {
    /* private mode */
  }
}

export function forumErrorText(t: TFunction, e: unknown): string {
  const code = e instanceof ForumError ? e.code : "network";
  switch (code) {
    case "rate-limit":
      return t("etalonPage.forum.errors.rate");
    case "circle":
      return t("etalonPage.forum.errors.circle");
    case "too-long":
      return t("etalonPage.forum.errors.tooLong");
    case "empty":
      return t("etalonPage.forum.errors.empty");
    case "own-item":
      return t("etalonPage.forum.errors.own");
    default:
      return t("etalonPage.forum.errors.generic");
  }
}

export type OrderKey = "best" | "newest";

export function OrderToggle({ value, onChange }: { value: OrderKey; onChange: (o: OrderKey) => void }) {
  const { t } = useTranslation();
  const options: [OrderKey, string][] = [
    ["best", t("etalonPage.forum.best")],
    ["newest", t("etalonPage.forum.new")],
  ];
  return (
    <div className="et-order" role="group" aria-label={t("etalonPage.forum.order")}>
      {options.map(([key, label]) => (
        <button key={key} type="button" aria-pressed={value === key} onClick={() => onChange(key)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export function VoteControl({
  itemId,
  score = 0,
  myVote = 0,
  canVote,
}: {
  itemId: string;
  score?: number;
  myVote?: VoteValue;
  canVote: boolean;
}) {
  const { t } = useTranslation();
  const source = useForumSource();
  const [state, setState] = useState({ score, myVote });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => setState({ score, myVote }), [score, myVote]);

  const cast = async (v: 1 | -1) => {
    const value: VoteValue = state.myVote === v ? 0 : v;
    setBusy(true);
    setError("");
    try {
      const r = await source.vote({ itemId, value });
      setState({ score: r.score, myVote: r.myVote });
    } catch (e) {
      setError(forumErrorText(t, e));
    } finally {
      setBusy(false);
    }
  };

  const off = !canVote || busy;
  const hint = canVote ? undefined : t("etalonPage.forum.opensSoon");
  return (
    <div className="et-vote">
      <button
        type="button"
        aria-label={t("etalonPage.forum.up")}
        aria-pressed={state.myVote === 1}
        title={hint ?? t("etalonPage.forum.up")}
        disabled={off}
        onClick={() => cast(1)}
      >
        ▲
      </button>
      <span className="et-vote-score" aria-label={t("etalonPage.forum.score", { score: state.score })}>
        {state.score}
      </span>
      <button
        type="button"
        aria-label={t("etalonPage.forum.down")}
        aria-pressed={state.myVote === -1}
        title={hint ?? t("etalonPage.forum.down")}
        disabled={off}
        onClick={() => cast(-1)}
      >
        ▼
      </button>
      {error && (
        <span className="et-vote-error" role="status">
          {error}
        </span>
      )}
    </div>
  );
}

export interface ComposerValues {
  name: string;
  title: string;
  text: string;
  website: string;
}

export function Composer({
  kind,
  canPost,
  onSubmit,
}: {
  kind: "thread" | "reply";
  canPost: boolean;
  onSubmit: (v: ComposerValues) => Promise<void>;
}) {
  const { t } = useTranslation();
  const id = useId();
  const [name, setName] = useState(rememberedName);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canPost || busy) return;
    setBusy(true);
    setError("");
    try {
      await onSubmit({ name: name.trim(), title: title.trim(), text: text.trim(), website });
      rememberName(name.trim());
      setTitle("");
      setText("");
    } catch (err) {
      setError(forumErrorText(t, err));
    } finally {
      setBusy(false);
    }
  };

  const heading = kind === "thread" ? t("etalonPage.forum.composer.newThread") : t("etalonPage.forum.composer.reply");
  const button = !canPost
    ? t("etalonPage.forum.opensSoon")
    : busy
      ? t("etalonPage.forum.composer.posting")
      : t("etalonPage.forum.composer.post");

  return (
    <form className="et-composer" onSubmit={submit} aria-labelledby={`${id}-h`}>
      <p id={`${id}-h`} className="et-label">
        {heading}
      </p>
      <fieldset disabled={!canPost || busy}>
        <label htmlFor={`${id}-name`}>{t("etalonPage.forum.composer.name")}</label>
        <input id={`${id}-name`} className="et-input" value={name} maxLength={60} autoComplete="nickname" required onChange={(e) => setName(e.target.value)} />
        {kind === "thread" && (
          <>
            <label htmlFor={`${id}-title`}>{t("etalonPage.forum.composer.title")}</label>
            <input id={`${id}-title`} className="et-input" value={title} maxLength={140} required onChange={(e) => setTitle(e.target.value)} />
          </>
        )}
        <label htmlFor={`${id}-text`}>{t("etalonPage.forum.composer.text")}</label>
        <textarea id={`${id}-text`} className="et-input" rows={kind === "thread" ? 6 : 4} value={text} maxLength={4000} required onChange={(e) => setText(e.target.value)} />
        {/* Honeypot: people never see it; bots fill it and the API refuses the post. */}
        <div className="et-hp" aria-hidden="true">
          <label htmlFor={`${id}-website`}>Website</label>
          <input id={`${id}-website`} tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
      </fieldset>
      <div>
        <button type="submit" className="et-btn" disabled={!canPost || busy}>
          {button}
        </button>
      </div>
      {error && (
        <p className="et-note et-error" role="status">
          {error}
        </p>
      )}
    </form>
  );
}
