import { useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import { ETALON_FACETS, getFacet, getModule, pick } from "@/data/etalonFacets";
import { LEADERSHIP_CIRCLE_BOARD } from "@/data/forumBoards";
import { boardText } from "@/data/forumBoardText";
import type { ForumBoard } from "@/lib/forum/ForumSource";
import { useForumRead, useForumSource } from "@/lib/forum/useForumSource";
import { EtalonShell, formatDate } from "./EtalonShell";
import { Composer, OrderToggle, VoteControl, type ComposerValues, type OrderKey } from "./ForumControls";

/**
 * Forum (issue #714, Phase A): /etalon/forum, /etalon/forum/<board>, /etalon/forum/<board>/<thread>.
 * Read-only («пусть сейчас для начала можно только читать историю», Sasha 2026-12-18 22:16).
 * Form from docs/templates/forum.md: FP1 room per module (+ Leadership Circle, listed first),
 * FP2 flat threads with a permalink per post, FP3 newest activity first and readable without
 * an account, FP6 the short norm in every room, FP9 no counts of likes, no votes, no feed.
 * Order: Newest only (Sasha 2026-12-19). Data comes only through useForumSource().
 *
 * Phase B (forum.md 0.2.3 W4–W6, FP10): composer and ▲ score ▼ on every thread and reply, sort
 * Best / New (?order=new keeps it in the link). They follow source.capabilities(): disabled with
 * «Opens soon» while the source is static, live when the Worker answers. Default order: Best.
 */

/** ?order=new → "newest"; anything else → "best" (forum.md V1: default Top/Best). */
function useOrder(): [OrderKey, (o: OrderKey) => void] {
  const [params, setParams] = useSearchParams();
  const order: OrderKey = params.get("order") === "new" ? "newest" : "best";
  const set = (o: OrderKey) => {
    const next = new URLSearchParams(params);
    if (o === "newest") next.set("order", "new");
    else next.delete("order");
    setParams(next, { replace: true });
  };
  return [order, set];
}

const FORUM = "/etalon/forum";

/** Board name and one-line description in the reader's language (RU/ES from forumBoardText; English falls back to the module text). */
function useBoardText() {
  const { t, i18n } = useTranslation();
  return (b: ForumBoard): { name: string; what?: string } =>
    b.slug === LEADERSHIP_CIRCLE_BOARD
      ? { name: t("etalonPage.forum.leadership"), what: t("etalonPage.forum.leadershipWhat") }
      : boardText(b.moduleId, i18n.language, { name: b.name, what: b.what });
}

function useBoardName() {
  const text = useBoardText();
  return (b: ForumBoard) => text(b).name;
}

/** Shown while the source cannot write (static data); gone when posting is live. */
function ReadOnlyLine({ live = false }: { live?: boolean }) {
  const { t } = useTranslation();
  if (live) return <p className="et-note">{t("etalonPage.forum.voteRule")}</p>;
  return <p className="et-note">{t("etalonPage.forum.readOnly")}</p>;
}

function Loading() {
  const { t } = useTranslation();
  return <p className="et-note">{t("etalonPage.forum.loading")}</p>;
}

function BoardRow({ board }: { board: ForumBoard }) {
  const { t, i18n } = useTranslation();
  const boardTextOf = useBoardText();
  const mod = board.moduleId ? getModule(board.moduleId)?.module : undefined;
  const { name, what } = boardTextOf(board);
  return (
    <li>
      <Link className="et-row" to={`${FORUM}/${board.slug}`}>
        <div className="et-row-title">
          {mod && <small>{mod.num}</small>}
          {name}
        </div>
        {what && <p className="et-row-what">{what}</p>}
        <p className="et-row-meta">
          {board.lastActivityAt
            ? t("etalonPage.forum.lastPost", { date: formatDate(board.lastActivityAt, i18n.language) })
            : t("etalonPage.forum.empty")}
        </p>
      </Link>
    </li>
  );
}

export function EtalonForumIndex() {
  const { t, i18n } = useTranslation();
  const source = useForumSource();
  const boards = useForumRead((s) => s.listBoards(), []);
  const circle = boards?.find((b) => b.slug === LEADERSHIP_CIRCLE_BOARD);
  const live = Boolean(boards) && source.capabilities().canPost;

  return (
    <EtalonShell back={{ to: "/etalon", label: t("etalonPage.title") }}>
      <SEO title={`${t("etalonPage.forum.title")} · ${t("etalonPage.title")}`} description={t("etalonPage.forum.lead")} path={FORUM} />
      <h1>{t("etalonPage.forum.title")}</h1>
      <p className="et-lede">{t("etalonPage.forum.lead")}</p>
      <ReadOnlyLine live={live} />
      {!boards ? (
        <Loading />
      ) : (
        <>
          {circle && (
            <ul className="et-rows" style={{ marginTop: 28 }}>
              <BoardRow board={circle} />
            </ul>
          )}
          {ETALON_FACETS.map((facet) => {
            const rows = boards.filter((b) => b.facet === facet.slug);
            if (rows.length === 0) return null;
            return (
              <section key={facet.slug} className="et-forum-group" aria-labelledby={`et-fg-${facet.slug}`}>
                <h2 id={`et-fg-${facet.slug}`}>
                  {facet.n} · {pick(facet.name, i18n.language)}
                </h2>
                <ul className="et-rows">
                  {rows.map((b) => (
                    <BoardRow key={b.slug} board={b} />
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </EtalonShell>
  );
}

function Norm() {
  const { t } = useTranslation();
  const raw = t("etalonPage.forum.norm", { returnObjects: true }) as unknown;
  const lines = Array.isArray(raw) ? (raw as string[]) : [];
  return (
    <section className="et-norm" aria-labelledby="et-norm-title">
      <p id="et-norm-title" className="et-label">{t("etalonPage.forum.normTitle")}</p>
      <ol>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ol>
    </section>
  );
}

export function EtalonForumBoard() {
  const { board: slug = "" } = useParams();
  const { t, i18n } = useTranslation();
  const boardName = useBoardName();
  const source = useForumSource();
  const navigate = useNavigate();
  const [order, setOrder] = useOrder();
  const board = useForumRead((s) => s.getBoard(slug), [slug]);
  const threads = useForumRead((s) => s.listThreads(slug, order), [slug, order]);
  const caps = threads ? source.capabilities() : { canPost: false, canVote: false };

  if (board === null) return <Navigate to={FORUM} replace />;

  const post = async (v: ComposerValues) => {
    const th = await source.createThread({ board: slug, title: v.title, text: v.text, name: v.name, website: v.website });
    navigate(`${FORUM}/${slug}/${th.id}`);
  };

  const found = board ? getModule(board.moduleId) : undefined;
  const facet = found ? found.facet : board?.facet ? getFacet(board.facet) : undefined;

  return (
    <EtalonShell back={{ to: FORUM, label: t("etalonPage.forum.allBoards") }}>
      {!board ? (
        <Loading />
      ) : (
        <>
          <SEO
            title={`${boardName(board)} · ${t("etalonPage.forum.title")}`}
            description={boardText(board.moduleId, i18n.language, { name: board.name, what: board.what }).what ?? t("etalonPage.forum.leadershipWhat")}
            path={`${FORUM}/${board.slug}`}
            noIndex={!board.open}
          />
          <h1>{boardName(board)}</h1>
          {found && facet ? (
            <p className="et-lede">
              {t("etalonPage.forum.module")}:{" "}
              <Link className="et-way-sub" to={`/etalon/${facet.slug}#${found.module.id}`}>
                {found.module.num} {boardName(board)} · {pick(facet.name, i18n.language)}
              </Link>
            </p>
          ) : (
            <p className="et-lede">
              {t("etalonPage.forum.leadershipWhat")}{" "}
              <Link className="et-way-sub" to="/etalon/lead">{t("etalonPage.lead.button")}</Link>
            </p>
          )}
          <ReadOnlyLine live={caps.canPost} />
          <Norm />
          <OrderToggle value={order} onChange={setOrder} />
          {!threads ? (
            <Loading />
          ) : threads.length === 0 ? (
            <p className="et-empty">{t("etalonPage.forum.empty")}</p>
          ) : (
            <ul className="et-rows">
              {threads.map((th) => (
                <li key={th.id} className="et-row-scored">
                  <Link className="et-row" to={`${FORUM}/${board.slug}/${th.id}`}>
                    <div className="et-row-title">{th.title}</div>
                    <p className="et-row-meta">
                      {t("etalonPage.forum.by", { author: th.author })} · {formatDate(th.lastActivityAt, i18n.language)} ·{" "}
                      {t("etalonPage.forum.replies", { count: th.replyCount })}
                    </p>
                  </Link>
                  <VoteControl itemId={th.id} score={th.score} myVote={th.myVote} canVote={caps.canVote} />
                </li>
              ))}
            </ul>
          )}
          <Composer kind="thread" canPost={caps.canPost} onSubmit={post} />
        </>
      )}
    </EtalonShell>
  );
}

interface PostProps {
  id: string;
  author: string;
  createdAt: string;
  text: string;
  score?: number;
  myVote?: -1 | 0 | 1;
  invitedBy?: string;
  canVote: boolean;
}

function Post({ id, author, createdAt, text, score, myVote, invitedBy, canVote }: PostProps) {
  const { t, i18n } = useTranslation();
  return (
    <article id={`p-${id}`} className="et-post">
      <p className="et-post-meta">
        {author}
        {invitedBy ? ` (${t("etalonPage.forum.invitedBy", { name: invitedBy })})` : ""} ·{" "}
        <a href={`#p-${id}`} title={t("etalonPage.forum.permalink")}>
          <time dateTime={createdAt}>{formatDate(createdAt, i18n.language)}</time>
        </a>
      </p>
      <p className="et-post-text">{text}</p>
      <VoteControl itemId={id} score={score} myVote={myVote} canVote={canVote} />
    </article>
  );
}

export function EtalonForumThread() {
  const { board: slug = "", thread: threadId = "" } = useParams();
  const { t } = useTranslation();
  const source = useForumSource();
  const [order, setOrder] = useOrder();
  const [version, setVersion] = useState(0);
  const data = useForumRead((s) => s.getThread(threadId, order), [threadId, order, version]);
  const caps = data ? source.capabilities() : { canPost: false, canVote: false };

  const reply = async (v: ComposerValues) => {
    await source.reply({ threadId, text: v.text, name: v.name, website: v.website });
    setVersion((n) => n + 1);
  };

  if (data === null) return <Navigate to={`${FORUM}/${slug}`} replace />;
  if (data && data.thread.boardSlug !== slug) {
    return <Navigate to={`${FORUM}/${data.thread.boardSlug}/${data.thread.id}`} replace />;
  }

  return (
    <EtalonShell back={{ to: `${FORUM}/${slug}`, label: t("etalonPage.forum.backBoard") }}>
      {!data ? (
        <Loading />
      ) : (
        <>
          <SEO title={`${data.thread.title} · ${t("etalonPage.forum.title")}`} description={data.thread.text.slice(0, 150)} path={`${FORUM}/${slug}/${data.thread.id}`} />
          <h1>{data.thread.title}</h1>
          <ReadOnlyLine live={caps.canPost} />
          <div className="et-rows" style={{ marginTop: 20 }}>
            <Post {...data.thread} canVote={caps.canVote} />
          </div>
          {data.replies.length > 1 && <OrderToggle value={order} onChange={setOrder} />}
          {data.replies.length > 0 && (
            <div className="et-rows">
              {data.replies.map((r) => (
                <Post key={r.id} {...r} canVote={caps.canVote} />
              ))}
            </div>
          )}
          <Composer kind="reply" canPost={caps.canPost} onSubmit={reply} />
        </>
      )}
    </EtalonShell>
  );
}
