import { SvelteSet } from "svelte/reactivity";

export interface DataTableState {
  sortKey: string | null;
  sortDir: "asc" | "desc";
  page: number;
  pageSize: number;
  query: string;
  selected: SvelteSet<string | number>;
  hidden: SvelteSet<string>;
}

const sortValue = (v: unknown) => (v instanceof Date ? v.getTime() : v);

/**
 * Headless sort / filter / paginate / select controller backed by Svelte 5 runes.
 */
export function useDataTable<T extends Record<string, unknown>>(
  rows: T[] | (() => T[]),
  opts: {
    rowKey: keyof T & string;
    pageSize?: number;
    searchKeys?: (keyof T & string)[];
    server?: boolean;
    total?: number | (() => number);
  },
) {
  const getRows = () => (typeof rows === "function" ? rows() : rows);
  const getTotal = () => (typeof opts.total === "function" ? opts.total() : opts.total);

  const state = $state<DataTableState>({
    sortKey: null,
    sortDir: "asc",
    page: 1,
    pageSize: opts.pageSize ?? 10,
    query: "",
    selected: new SvelteSet<string | number>(),
    hidden: new SvelteSet<string>(),
  });

  const filtered = $derived.by(() => {
    const all = getRows();
    if (opts.server) return all;
    const q = state.query.trim().toLowerCase();
    if (!q) return all;
    const keys = opts.searchKeys ?? (Object.keys(all[0] ?? {}) as (keyof T & string)[]);
    return all.filter((r) =>
      keys.some((k) =>
        String(r[k] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
  });

  const sorted = $derived.by(() => {
    if (opts.server || !state.sortKey) return filtered;
    const k = state.sortKey as keyof T;
    const dir = state.sortDir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const x = sortValue(a[k]);
      const y = sortValue(b[k]);
      if (x == null) return y == null ? 0 : 1;
      if (y == null) return -1;
      return (
        (typeof x === "number" && typeof y === "number"
          ? x - y
          : String(x).localeCompare(String(y), undefined, { numeric: true })) * dir
      );
    });
  });

  const pageCount = $derived(
    Math.max(
      1,
      Math.ceil((opts.server ? (getTotal() ?? sorted.length) : sorted.length) / state.pageSize),
    ),
  );

  const pageRows = $derived.by(() => {
    if (opts.server) return sorted;
    const p = Math.min(state.page, pageCount);
    return sorted.slice((p - 1) * state.pageSize, p * state.pageSize);
  });

  $effect(() => {
    if (!opts.server && state.page > pageCount) state.page = pageCount;
  });

  const keyOf = (r: T) => r[opts.rowKey] as string | number;

  function sortBy(key: string) {
    if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    else {
      state.sortKey = key;
      state.sortDir = "asc";
    }
  }

  function toggle(r: T) {
    const k = keyOf(r);
    if (state.selected.has(k)) state.selected.delete(k);
    else state.selected.add(k);
  }

  const allPageSelected = $derived(
    pageRows.length > 0 && pageRows.every((r) => state.selected.has(keyOf(r))),
  );
  const somePageSelected = $derived(pageRows.some((r) => state.selected.has(keyOf(r))));

  function togglePage() {
    const on = !allPageSelected;
    for (const r of pageRows) {
      if (on) state.selected.add(keyOf(r));
      else state.selected.delete(keyOf(r));
    }
  }

  const selectedRows = $derived(getRows().filter((r) => state.selected.has(keyOf(r))));

  function toggleColumn(key: string) {
    if (state.hidden.has(key)) state.hidden.delete(key);
    else state.hidden.add(key);
  }

  return {
    state,
    get filtered() {
      return filtered;
    },
    get sorted() {
      return sorted;
    },
    get pageRows() {
      return pageRows;
    },
    get pageCount() {
      return pageCount;
    },
    keyOf,
    sortBy,
    toggle,
    togglePage,
    get allPageSelected() {
      return allPageSelected;
    },
    get somePageSelected() {
      return somePageSelected;
    },
    get selectedRows() {
      return selectedRows;
    },
    toggleColumn,
  };
}
