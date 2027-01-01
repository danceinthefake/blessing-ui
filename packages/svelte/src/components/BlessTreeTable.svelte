<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessColumn } from "@blessing-ui/core/helpers/table";

  export interface BlessTreeTableProps<
    T extends Record<string, unknown> = Record<string, unknown>,
  > extends BlessExpressionOptions {
    columns: BlessColumn<T>[];
    rows: T[];
    rowKey: keyof T & string;
    childrenKey?: string;
    treeColumn?: keyof T & string;
    caption?: string;
    striped?: boolean;
    defaultExpanded?: (string | number)[];
    expanded?: (string | number)[] | undefined;
    class?: string;
    captionSnippet?: Snippet;
    head?: Snippet<[{ column: BlessColumn<T> }]>;
    cell?: Snippet<[{ row: T; column: BlessColumn<T>; value: unknown; index: number }]>;
    treeCell?: Snippet<[{ row: T; value: unknown }]>;
    foot?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends Record<string, unknown>">
  import { untrack } from "svelte";
  import BlessTable from "./BlessTable.svelte";
  import "@blessing-ui/core/styles/components/BlessTreeTable.css";

  type Flat = T & { __depth: number; __has: boolean; __open: boolean };
  type Id = string | number;

  let {
    expression,
    expressionMotion,
    columns,
    rows,
    rowKey,
    childrenKey = "children",
    treeColumn,
    caption,
    striped,
    defaultExpanded = [],
    expanded = $bindable<Id[] | undefined>(),
    class: className = "",
    captionSnippet,
    head,
    cell,
    treeCell,
    foot,
    ...rest
  }: BlessTreeTableProps<T> = $props();

  let local = $state<Id[]>(untrack(() => [...defaultExpanded]));
  const list = $derived((expanded as Id[] | undefined) ?? local);
  const treeCol = $derived(treeColumn ?? columns[0]?.key);

  function isOpen(id: Id) {
    return list.includes(id);
  }

  function toggle(id: Id) {
    const next: Id[] = isOpen(id) ? list.filter((x) => x !== id) : [...list, id];
    if (expanded !== undefined) expanded = next;
    else local = next;
  }

  function rowMeta(row: T): Flat {
    return row as Flat;
  }

  const flat = $derived.by(() => {
    const out: Flat[] = [];
    const walk = (rs: T[], depth: number) => {
      for (const r of rs) {
        const kids = (r[childrenKey] as T[] | undefined) ?? [];
        const id = r[rowKey] as Id;
        const open = isOpen(id);
        out.push({ ...r, __depth: depth, __has: kids.length > 0, __open: open });
        if (open) walk(kids, depth + 1);
      }
    };
    walk(rows, 0);
    return out;
  });
</script>

{#snippet tableCell({
  row,
  column,
  value,
  index,
}: {
  row: T;
  column: BlessColumn<T>;
  value: unknown;
  index: number;
})}
  {@const frow = rowMeta(row)}
  {#if column.key === treeCol}
    <span class="bless-treetable__cell" style:--_d={frow.__depth}>
      {#if frow.__has}
        <button
          type="button"
          class="bless-treetable__toggle"
          aria-expanded={frow.__open}
          aria-label={String(value)}
          onclick={() => toggle(frow[rowKey] as Id)}
        >
          <span aria-hidden="true">›</span>
        </button>
      {:else}
        <span class="bless-treetable__spacer" aria-hidden="true"></span>
      {/if}
      {#if treeCell}
        {@render treeCell({ row, value })}
      {:else}
        {value}
      {/if}
    </span>
  {:else if cell}
    {@render cell({ row, column, value, index })}
  {:else}
    {value}
  {/if}
{/snippet}

<div class="bless-treetable__scroll">
  <BlessTable
    {expression}
    {expressionMotion}
    {columns}
    rows={flat}
    {rowKey}
    {caption}
    {striped}
    stack={false}
    class={["bless-treetable", className].filter(Boolean).join(" ")}
    {captionSnippet}
    {head}
    cell={tableCell}
    {foot}
    {...rest}
  />
</div>
