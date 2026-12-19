import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ForumCapabilities, ForumSource } from "./ForumSource";
import { createHttpForumSource } from "./HttpForumSource";
import { staticForumSource } from "./StaticForumSource";

/**
 * The one place the forum's storage is chosen (issue #714).
 * Phase A: static files. Phase B: the forum Worker (workers/forum) when VITE_FORUM_API is set,
 * falling back to the static files (read-only) if it cannot be reached. Tests and previews can
 * still pass any source through <ForumSourceProvider source=…>; the UI is untouched either way.
 */
const FORUM_API = (import.meta.env.VITE_FORUM_API as string | undefined)?.trim();

export const defaultForumSource: ForumSource = FORUM_API
  ? createHttpForumSource(FORUM_API, staticForumSource)
  : staticForumSource;

const ForumSourceContext = createContext<ForumSource>(defaultForumSource);

export function ForumSourceProvider({ source, children }: { source: ForumSource; children: ReactNode }) {
  return <ForumSourceContext.Provider value={source}>{children}</ForumSourceContext.Provider>;
}

export function useForumSource(): ForumSource {
  return useContext(ForumSourceContext);
}

/** Runs one read against the forum source; `data` is undefined while loading. */
export function useForumRead<T>(read: (source: ForumSource) => Promise<T>, deps: unknown[]): T | undefined {
  const source = useForumSource();
  const [data, setData] = useState<T | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    setData(undefined);
    read(source).then((value) => {
      if (alive) setData(value);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source, ...deps]);
  return data;
}

const READ_ONLY: ForumCapabilities = { canPost: false, canVote: false };

/**
 * What the source can do, known after one read (a live source turns on when its API answers).
 * Pages that already read forum data can call source.capabilities() after their read instead.
 */
export function useForumCapabilities(): ForumCapabilities {
  const source = useForumSource();
  const probe = useForumRead((s) => s.listBoards(), []);
  return probe ? source.capabilities() : READ_ONLY;
}
