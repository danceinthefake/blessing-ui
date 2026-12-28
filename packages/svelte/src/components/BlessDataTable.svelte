<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessDataColumn } from "@blessing-ui/core/helpers/table";
  import type { DataTableState } from "../runes/useDataTable.svelte";

  export type { BlessDataColumn };

  export interface BlessDataTableLabels {
    search: string;
    selectPage: string;
    rowsPerPage: string;
    selectRow: (name: string) => string;
    resize: (column: string) => string;
    table: string;
    columns: string;
    rows: (n: number) => string;
    perPage: (n: number) => string;
    row: (n: number) => string;
    selected: (n: number) => string;
  }

  export interface BlessDataTableProps<
    T extends Record<string, unknown>,
  > extends BlessExpressionOptions {
    columns: BlessDataColumn<T>[];
    rows: T[];
    rowKey: keyof T & string;
    pageSize?: number;
    pageSizes?: number[];
    selectable?: boolean;
    searchable?: boolean;
    searchKeys?: (keyof T & string)[];
    searchPlaceholder?: string;
    labels?: Partial<BlessDataTableLabels>;
    emptyText?: string;
    caption?: string;
    server?: boolean;
    total?: number;
    loading?: boolean;
    resizable?: boolean;
    columnMenu?: boolean;
    footer?: boolean;
    widths?: Record<string, number>;
    class?: string;
    onselected?: (rows: T[]) => void;
    onstate?: (state: {
      sortKey: string | null;
      sortDir: "asc" | "desc";
      query: string;
      page: number;
      pageSize: number;
    }) => void;
    onrowclick?: (row: T) => void;
    toolbar?: Snippet<[{ state: DataTableState; selected: T[] }]>;
    cell?: Snippet<
      [{ row: T; value: unknown; index: number; key: string; column: BlessDataColumn<T> }]
    >;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends Record<string, unknown>">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { untrack } from "svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useDataTable } from "../runes/useDataTable.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import type { BlessMenuItem } from "./menu";
  import BlessCheckbox from "./BlessCheckbox.svelte";
  import BlessDropdownMenu from "./BlessDropdownMenu.svelte";
  import BlessInput from "./BlessInput.svelte";
  import BlessPagination from "./BlessPagination.svelte";
  import BlessSelect from "./BlessSelect.svelte";
  import BlessText from "./BlessText.svelte";
  import "@blessing-ui/core/styles/components/BlessTable.css";
  import "@blessing-ui/core/styles/components/BlessDataTable.css";

  let {
    expression,
    expressionMotion,
    columns,
    rows,
    rowKey,
    pageSize = 10,
    pageSizes = [10, 25, 50],
    selectable = false,
    searchable = false,
    searchKeys,
    searchPlaceholder = "Search…",
    labels,
    emptyText = "No rows.",
    caption,
    server = false,
    total = 0,
    loading = false,
    resizable = false,
    columnMenu = true,
    footer = true,
    widths = $bindable<Record<string, number>>({}),
    class: className = "",
    onselected,
    onstate,
    onrowclick,
    toolbar,
    cell,
    ...rest
  }: BlessDataTableProps<T> = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessDataTable");
  const text = $derived<BlessDataTableLabels>({
    search: "Search rows",
    selectPage: "Select page",
    rowsPerPage: "Rows per page",
    selectRow: (n: string) => `Select ${n}`,
    resize: (c: string) => `Resize ${c}`,
    table: "Table",
    columns: "Columns",
    rows: (n: number) => (n === 1 ? "1 row" : `${n} rows`),
    perPage: (n: number) => `${n} / page`,
    row: (n: number) => `row ${n}`,
    selected: (n: number) => `${n} selected`,
    ...(pack() as Partial<BlessDataTableLabels>),
    ...labels,
  });

  // getters keep the options live; pageSize only sets the first page size
  const dt = useDataTable(() => rows, {
    get rowKey() {
      return rowKey;
    },
    pageSize: untrack(() => pageSize),
    get searchKeys() {
      return searchKeys;
    },
    get server() {
      return server;
    },
    total: () => total,
  });
  const { state: tableState } = dt;

  const sizeOptions = $derived(
    [...new Set([pageSize, ...pageSizes])]
      .sort((a, b) => a - b)
      .map((n) => ({ value: n, label: text.perPage(n) })),
  );

  const snapshot = () => ({
    sortKey: tableState.sortKey,
    sortDir: tableState.sortDir,
    query: tableState.query,
    page: tableState.page,
    pageSize: tableState.pageSize,
  });

  // server mode asks for data once at mount and again on each sort, search, or page change
  $effect(() => {
    const next = snapshot();
    untrack(() => server && onstate?.(next));
  });

  const shown = $derived(columns.filter((c) => !tableState.hidden.has(c.key)));
  const visible = $derived([
    ...shown.filter((c) => c.pin === "start"),
    ...shown.filter((c) => !c.pin),
    ...shown.filter((c) => c.pin === "end"),
  ]);

  const CHECK = "__check";
  let headRow = $state<HTMLTableRowElement | undefined>();
  let measured = $state<Record<string, number>>({});
  let scrollEl = $state<HTMLElement | undefined>();
  let overflows = $state(false);

  $effect(() => {
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const m = { ...measured };
      for (const e of entries)
        m[(e.target as HTMLElement).dataset.key!] = (e.target as HTMLElement).offsetWidth;
      measured = m;
    });
    void headRow;
    ro.disconnect();
    headRow?.querySelectorAll<HTMLElement>("th[data-key]").forEach((th) => ro.observe(th));
    return () => ro.disconnect();
  });

  const measureOverflow = () => {
    const el = scrollEl;
    overflows = !!el && el.scrollWidth > el.clientWidth + 1;
  };

  $effect(() => {
    measureOverflow();
    if (typeof ResizeObserver === "undefined" || !scrollEl) return;
    const ro = new ResizeObserver(measureOverflow);
    ro.observe(scrollEl);
    const table = scrollEl.querySelector("table");
    if (table) ro.observe(table);
    return () => ro.disconnect();
  });

  const hasStartPin = $derived(visible.some((c) => c.pin === "start"));
  const sizeOf = (key: string) => widths[key] ?? measured[key] ?? 0;

  const pinOffset = (c: BlessDataColumn<T>) => {
    const side = visible.filter((v) => v.pin === c.pin);
    const before =
      c.pin === "start" ? side.slice(0, side.indexOf(c)) : side.slice(side.indexOf(c) + 1);
    const extra = c.pin === "start" && selectable ? sizeOf(CHECK) : 0;
    return before.reduce((n, v) => n + sizeOf(v.key), extra);
  };

  const cellClass = (c: BlessDataColumn<T>) =>
    [
      c.align && `bless-table__cell--${c.align}`,
      c.pin && `bless-datatable__pin bless-datatable__pin--${c.pin}`,
      (c.pin === "start" && visible.filter((v) => v.pin === "start").at(-1) === c) ||
      (c.pin === "end" && visible.find((v) => v.pin === "end") === c)
        ? "bless-datatable__pin--edge"
        : "",
    ]
      .filter(Boolean)
      .join(" ");

  const cellStyle = (c: BlessDataColumn<T>, head = false) => {
    const w = widths[c.key] ? `${widths[c.key]}px` : c.width;
    const parts: string[] = [];
    if (head && w) parts.push(`width:${w}`);
    if (c.pin === "start") parts.push(`inset-inline-start:${pinOffset(c)}px`);
    if (c.pin === "end") parts.push(`inset-inline-end:${pinOffset(c)}px`);
    return parts.join(";") || undefined;
  };

  const MIN = 48;
  const STEP = 16;
  const canResize = (c: BlessDataColumn<T>) => resizable && c.resizable !== false;
  const fixed = $derived(resizable && visible.every((c) => widths[c.key] !== undefined));
  const tableStyle = $derived(
    fixed
      ? `table-layout:fixed;width:${visible.reduce((n, c) => n + widths[c.key]!, selectable ? sizeOf(CHECK) : 0)}px`
      : undefined,
  );

  function setWidth(key: string, px: number) {
    const all = { ...widths };
    headRow?.querySelectorAll<HTMLElement>("th[data-key]").forEach((th) => {
      const k = th.dataset.key!;
      if (k !== CHECK && all[k] === undefined) all[k] = th.offsetWidth;
    });
    all[key] = Math.max(MIN, Math.round(px));
    widths = all;
  }

  const thWidth = (e: Event) =>
    ((e.currentTarget as HTMLElement).parentElement as HTMLElement).offsetWidth;

  function onResizeKey(c: BlessDataColumn<T>, e: KeyboardEvent) {
    const k = logicalKey(e);
    if (k !== "ArrowRight" && k !== "ArrowLeft") return;
    e.preventDefault();
    setWidth(c.key, (widths[c.key] ?? thWidth(e)) + (k === "ArrowRight" ? STEP : -STEP));
  }

  function onResizeStart(c: BlessDataColumn<T>, e: PointerEvent) {
    e.preventDefault();
    const handle = e.currentTarget as HTMLElement;
    const start = widths[c.key] ?? thWidth(e);
    const x0 = e.clientX;
    const dir = getComputedStyle(handle).direction === "rtl" ? -1 : 1;
    handle.setPointerCapture?.(e.pointerId);
    const move = (m: PointerEvent) => setWidth(c.key, start + dir * (m.clientX - x0));
    const up = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", up);
      handle.removeEventListener("pointercancel", up);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", up);
    handle.addEventListener("pointercancel", up);
  }

  const colMenu = $derived<BlessMenuItem[]>([
    { type: "label", label: text.columns },
    ...columns
      .filter((c) => c.hideable !== false)
      .map((c) => ({ type: "checkbox" as const, label: c.label, value: c.key })),
  ]);

  const colChecked = $derived(
    Object.fromEntries(columns.map((c) => [c.key, !tableState.hidden.has(c.key)])),
  );

  const headerKey = $derived(columns.find((c) => c.header)?.key);
  const rowName = (row: T, i: number) =>
    headerKey
      ? String(row[headerKey])
      : text.row((tableState.page - 1) * tableState.pageSize + i + 1);

  function onToggle(r: T) {
    dt.toggle(r);
    onselected?.(dt.selectedRows);
  }

  function onTogglePage() {
    dt.togglePage();
    onselected?.(dt.selectedRows);
  }

  export function getState() {
    return tableState;
  }

  export function getSelectedRows() {
    return dt.selectedRows;
  }
</script>

<div
  class={["bless-datatable", loading ? "bless-datatable--loading" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="table"
>
  <div class="bless-datatable__toolbar">
    {#if searchable}
      <BlessInput
        bind:value={tableState.query}
        type="search"
        size="sm"
        placeholder={searchPlaceholder}
        aria-label={text.search}
        class="bless-datatable__search"
        onchange={() => (tableState.page = 1)}
      />
    {/if}
    {@render toolbar?.({ state: tableState, selected: dt.selectedRows })}
    {#if columnMenu}
      <BlessDropdownMenu
        items={colMenu}
        checked={colChecked}
        placement="bottom-end"
        class="bless-datatable__cols"
        onselect={(ev) => ev.type === "checkbox" && dt.toggleColumn(ev.value)}
      >
        {#snippet trigger()}
          <button type="button" class="bless-datatable__cols-btn">{text.columns} ▾</button>
        {/snippet}
      </BlessDropdownMenu>
    {/if}
  </div>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it; it takes focus only when it overflows) -->
  <div
    bind:this={scrollEl}
    class="bless-datatable__scroll"
    tabindex={overflows ? 0 : undefined}
    role={overflows ? "region" : undefined}
    aria-label={overflows ? caption || text.table : undefined}
  >
    <table
      class="bless-table bless-datatable__table"
      style={tableStyle}
      aria-busy={loading || undefined}
    >
      {#if caption}
        <caption class="bless-table__caption">{caption}</caption>
      {/if}
      <thead class="bless-table__head">
        <tr bind:this={headRow}>
          {#if selectable}
            <th
              scope="col"
              class={[
                "bless-table__th",
                "bless-datatable__check",
                hasStartPin ? "bless-datatable__pin bless-datatable__pin--start" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              data-key={CHECK}
            >
              <BlessCheckbox
                checked={dt.allPageSelected}
                indeterminate={!dt.allPageSelected && dt.somePageSelected}
                aria-label={text.selectPage}
                onchange={onTogglePage}
              />
            </th>
          {/if}
          {#each visible as c (c.key)}
            <th
              scope="col"
              class={[
                "bless-table__th",
                cellClass(c),
                c.sortable ? "bless-datatable__th--sortable" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style={cellStyle(c, true)}
              data-key={c.key}
              aria-sort={tableState.sortKey === c.key
                ? tableState.sortDir === "asc"
                  ? "ascending"
                  : "descending"
                : c.sortable
                  ? "none"
                  : undefined}
            >
              {#if c.sortable}
                <button
                  type="button"
                  class="bless-datatable__sort"
                  onclick={() => dt.sortBy(c.key)}
                >
                  {c.label}
                  <span class="bless-datatable__sort-icon" aria-hidden="true">
                    {tableState.sortKey === c.key
                      ? tableState.sortDir === "asc"
                        ? "↑"
                        : "↓"
                      : "↕"}
                  </span>
                </button>
              {:else}
                {c.label}
              {/if}
              {#if canResize(c)}
                <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (a focusable separator is a widget in ARIA; arrow keys resize the column) -->
                <span
                  role="separator"
                  aria-orientation="vertical"
                  tabindex="0"
                  class="bless-datatable__resize"
                  aria-label={text.resize(c.label)}
                  aria-valuenow={Math.round(widths[c.key] ?? measured[c.key] ?? MIN)}
                  aria-valuemin={MIN}
                  onpointerdown={(e) => onResizeStart(c, e)}
                  onkeydown={(e) => onResizeKey(c, e)}
                  onclick={(e) => e.stopPropagation()}
                ></span>
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#if !dt.pageRows.length}
          <tr>
            <td
              colspan={visible.length + (selectable ? 1 : 0)}
              class="bless-table__cell bless-datatable__empty"
            >
              {emptyText}
            </td>
          </tr>
        {:else}
          {#each dt.pageRows as row, i (String(dt.keyOf(row)))}
            <tr
              class={[
                "bless-table__row",
                "bless-datatable__row",
                tableState.selected.has(dt.keyOf(row)) ? "bless-datatable__row--selected" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-selected={selectable ? tableState.selected.has(dt.keyOf(row)) : undefined}
              onclick={() => onrowclick?.(row)}
            >
              {#if selectable}
                <td
                  class={[
                    "bless-table__cell",
                    "bless-datatable__check",
                    hasStartPin ? "bless-datatable__pin bless-datatable__pin--start" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onclick={(e) => e.stopPropagation()}
                >
                  <BlessCheckbox
                    checked={tableState.selected.has(dt.keyOf(row))}
                    aria-label={text.selectRow(rowName(row, i))}
                    onchange={() => onToggle(row)}
                  />
                </td>
              {/if}
              {#each visible as c (c.key)}
                <svelte:element
                  this={c.header ? "th" : "td"}
                  scope={c.header ? "row" : undefined}
                  class={["bless-table__cell", cellClass(c)].filter(Boolean).join(" ")}
                  style={c.pin ? cellStyle(c) : undefined}
                  data-label={c.label}
                >
                  {#if cell}
                    {@render cell({ row, value: row[c.key], index: i, key: c.key, column: c })}
                  {:else}
                    {row[c.key]}
                  {/if}
                </svelte:element>
              {/each}
            </tr>
          {/each}
        {/if}
      </tbody>
    </table>
  </div>

  {#if footer}
    <div class="bless-datatable__foot">
      <BlessText size="xs" muted role="status">
        {#if selectable && tableState.selected.size}
          {text.selected(tableState.selected.size)} ·
        {/if}
        {text.rows(dt.sorted.length)}
      </BlessText>
      <div class="bless-datatable__pager">
        <BlessSelect
          bind:value={tableState.pageSize}
          size="sm"
          aria-label={text.rowsPerPage}
          options={sizeOptions}
          class="bless-datatable__size"
          onchange={() => (tableState.page = 1)}
        />
        <BlessPagination bind:value={tableState.page} total={dt.pageCount} siblings={1} />
      </div>
    </div>
  {/if}
</div>
