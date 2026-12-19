import { Link, Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "@/components/SEO";
import { ETALON_FACETS, getFacet, getModule, pick } from "@/data/etalonFacets";
import { LEADERSHIP_CIRCLE_BOARD } from "@/data/forumBoards";
import type { ForumBoard } from "@/lib/forum/ForumSource";
import { useForumRead } from "@/lib/forum/useForumSource";
import { EtalonShell, formatDate } from "./EtalonShell";

/**
 * Forum (issue #714, Phase A): /etalon/forum, /etalon/forum/<board>, /etalon/forum/<board>/<thread>.
 * Read-only («пусть сейчас для начала можно только читать историю», Sasha 2026-12-18 22:16).
 * Form from docs/templates/forum.md: FP1 room per module (+ Leadership Circle, listed first),
 * FP2 flat threads with a permalink per post, FP3 newest activity first and readable without
 * an account, FP6 the short norm in every room, FP9 no counts of likes, no votes, no feed.
 * Order: Newest only (Sasha 2026-12-19). Data comes only through useForumSource().
 */

const FORUM = "/etalon/forum";

function useBoardName() {
  const { t } = useTranslation();
  return (b: ForumBoard) => (b.slug === LEADERSHIP_CIRCLE_BOARD ? t("etalonPage.forum.leadership") : b.name);
}

function ReadOnlyLine() {
  const { t } = useTranslation();
  return <p className="et-note">{t("etalonPage.forum.readOnly")}</p>;
}

function Loading() {
  const { t } = useTranslation();
  return <p className="et-note">{t("etalonPage.forum.loading")}</p>;
}

function BoardRow({ board }: { board: ForumBoard }) {
  const { t, i18n } = useTranslation();
  const boardName = useBoardName();
  const mod = board.moduleId ? getModule(board.moduleId)?.module : undefined;
  const what = board.slug === LEADERSHIP_CIRCLE_BOARD ? t("etalonPage.forum.leadershipWhat") : board.what;
  return (
    <li>
      <Link className="et-row" to={`${FORUM}/${board.slug}`}>
        <div className="et-row-title">
          {mod && <small>{mod.num}</small>}
          {boardName(board)}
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
  const boards = useForumRead((s) => s.listBoards(), []);
  const circle = boards?.find((b) => b.slug === LEADERSHIP_CIRCLE_BOARD);

  return (
    <EtalonShell back={{ to: "/etalon", label: t("etalonPage.title") }}>
      <SEO title={`${t("etalonPage.forum.title")} · ${t("etalonPage.title")}`} description={t("etalonPage.forum.lead")} path={FORUM} />
      <h1>{t("etalonPage.forum.title")}</h1>
      <p className="et-lede">{t("etalonPage.forum.lead")}</p>
      <ReadOnlyLine />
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
  const board = useForumRead((s) => s.getBoard(slug), [slug]);
  const threads = useForumRead((s) => s.listThreads(slug), [slug]);

  if (board === null) return <Navigate to={FORUM} replace />;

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
            description={board.what ?? t("etalonPage.forum.leadershipWhat")}
            path={`${FORUM}/${board.slug}`}
            noIndex={!board.open}
          />
          <h1>{boardName(board)}</h1>
          {found && facet ? (
            <p className="et-lede">
              {t("etalonPage.forum.module")}:{" "}
              <Link className="et-way-sub" to={`/etalon/${facet.slug}#${found.module.id}`}>
                {found.module.num} {found.module.name} · {pick(facet.name, i18n.language)}
              </Link>
            </p>
          ) : (
            <p className="et-lede">
              {t("etalonPage.forum.leadershipWhat")}{" "}
              <Link className="et-way-sub" to="/etalon/lead">{t("etalonPage.lead.button")}</Link>
            </p>
          )}
          <ReadOnlyLine />
          <Norm />
          <p className="et-label" style={{ marginTop: 28 }}>{t("etalonPage.forum.newest")}</p>
          {!threads ? (
            <Loading />
          ) : threads.length === 0 ? (
            <p className="et-empty">{t("etalonPage.forum.empty")}</p>
          ) : (
            <ul className="et-rows">
              {threads.map((th) => (
                <li key={th.id}>
                  <Link className="et-row" to={`${FORUM}/${board.slug}/${th.id}`}>
                    <div className="et-row-title">{th.title}</div>
                    <p className="et-row-meta">
                      {t("etalonPage.forum.by", { author: th.author })} · {formatDate(th.lastActivityAt, i18n.language)} ·{" "}
                      {t("etalonPage.forum.replies", { count: th.replyCount })}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </EtalonShell>
  );
}

function Post({ id, author, createdAt, text }: { id: string; author: string; createdAt: string; text: string }) {
  const { t, i18n } = useTranslation();
  return (
    <article id={`p-${id}`} className="et-post">
      <p className="et-post-meta">
        {author} ·{" "}
        <a href={`#p-${id}`} title={t("etalonPage.forum.permalink")}>
          <time dateTime={createdAt}>{formatDate(createdAt, i18n.language)}</time>
        </a>
      </p>
      <p className="et-post-text">{text}</p>
    </article>
  );
}

export function EtalonForumThread() {
  const { board: slug = "", thread: threadId = "" } = useParams();
  const { t } = useTranslation();
  const data = useForumRead((s) => s.getThread(threadId), [threadId]);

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
          <ReadOnlyLine />
          <div className="et-rows" style={{ marginTop: 20 }}>
            <Post id={data.thread.id} author={data.thread.author} createdAt={data.thread.createdAt} text={data.thread.text} />
            {data.replies.map((r) => (
              <Post key={r.id} id={r.id} author={r.author} createdAt={r.createdAt} text={r.text} />
            ))}
          </div>
        </>
      )}
    </EtalonShell>
  );
}
