import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ForumSource } from "./ForumSource";
import { staticForumSource } from "./StaticForumSource";

/**
 * The one place the forum's storage is chosen (issue #714). Phase A: static files.
 * Phase B swaps in SupabaseForumSource here (or via <ForumSourceProvider source=…>), UI untouched.
 */
const ForumSourceContext = createContext<ForumSource>(staticForumSource);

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
