import { vi } from "vitest";

type Row = Record<string, unknown>;
type Result = { data: Row[] | Row | null; error: null };
interface Query extends PromiseLike<Result> {
  select: (columns?: string) => Query;
  order: (column: string, options?: unknown) => Query;
  eq: (column: string, value: unknown) => Query;
  upsert: (row: Row, options: { onConflict: string }) => Query;
  single: () => Promise<Result>;
  maybeSingle: () => Promise<Result>;
}

/** Only the external client is replaced: components, hooks and data helpers stay real. */
export function mockExcaliburSupabase() {
  const state = {
    userId: "test-player",
    now: "2026-12-23T10:00:00.000Z",
    tables: {
      excalibur_signals: [],
      excalibur_readiness: [],
      user_business_artifacts: [],
    } as Record<string, Row[]>,
    writes: [] as { table: string; row: Row; onConflict: string }[],
  };
  const from = vi.fn((table: string): Query => {
    if (!(table in state.tables)) throw new Error(`Unexpected table: ${table}`);
    const filters: [string, unknown][] = [];
    let write: { row: Row; onConflict: string } | null = null;
    const execute = (single = false): Result => {
      const rows = state.tables[table];
      if (write) {
        state.writes.push({ table, row: { ...write.row }, onConflict: write.onConflict });
        const keys = write.onConflict.split(",");
        let stored = rows.find((row) => keys.every((key) => row[key] === write!.row[key]));
        if (stored) {
          Object.assign(stored, write.row, { updated_at: state.now });
          if (table === "excalibur_readiness") stored.edit_count = Number(stored.edit_count) + 1;
        } else {
          stored = {
            ...write.row,
            id: `${table}-${rows.length + 1}`,
            created_at: state.now,
            logged_at: state.now,
            updated_at: state.now,
            edit_count: 0,
            notified_edit_count: null,
            verdict: null,
          };
          rows.push(stored);
        }
        return { data: { ...stored }, error: null };
      }
      const selected = rows.filter((row) => filters.every(([key, value]) => row[key] === value));
      return { data: single ? (selected[0] ? { ...selected[0] } : null) : selected.map((row) => ({ ...row })), error: null };
    };
    const query: Query = {
      select: () => query,
      order: () => query,
      eq: (column, value) => { filters.push([column, value]); return query; },
      upsert: (row, options) => { write = { row, ...options }; return query; },
      single: async () => execute(true),
      maybeSingle: async () => execute(true),
      then: (resolve, reject) => Promise.resolve(execute()).then(resolve, reject),
    };
    return query;
  });
  const invoke = vi.fn(async () => ({ data: null, error: null }));
  const client = {
    from,
    auth: { getUser: vi.fn(async () => ({ data: { user: { id: state.userId } }, error: null })) },
    functions: { invoke },
  };
  const reset = () => {
    state.userId = "test-player";
    state.now = "2026-12-23T10:00:00.000Z";
    for (const table of Object.keys(state.tables)) state.tables[table] = [];
    state.writes = [];
    from.mockClear();
    invoke.mockClear();
    client.auth.getUser.mockClear();
  };
  const signal = (key: string, evidence: string, userId = state.userId) => ({
    user_id: userId, signal: key, evidence, logged_at: state.now, updated_at: state.now,
  });
  return { state, client, reset, signal };
}