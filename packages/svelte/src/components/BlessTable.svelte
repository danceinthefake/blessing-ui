<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessColumn } from "@blessing-ui/core/helpers/table";

  export type { BlessColumn };

  export interface BlessTableProps<
    T extends Record<string, unknown> = Record<string, unknown>,
  > extends BlessExpressionOptions {
    columns: BlessColumn<T>[];
    rows: T[];
    rowKey?: keyof T & string;
    caption?: string;
    stack?: boolean;
    striped?: boolean;
    class?: string;
    captionSnippet?: Snippet;
    head?: Snippet<[{ column: BlessColumn<T> }]>;
    cell?: Snippet<[{ row: T; column: BlessColumn<T>; value: unknown; index: number }]>;
    foot?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends Record<string, unknown>">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import "@blessing-ui/core/styles/components/BlessTable.css";

  let {
    expression,
    expressionMotion,
    columns,
    rows,
    rowKey,
    caption,
    stack = true,
    striped = false,
    class: className = "",
    captionSnippet,
    head,
    cell,
    foot,
    ...rest
  }: BlessTableProps<T> = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const r = (role: string) => (stack ? role : undefined);
</script>

<table
  role={r("table")}
  class={[
    "bless-table",
    stack ? "bless-table--stack" : "",
    striped ? "bless-table--striped" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="table"
>
  {#if caption || captionSnippet}
    <caption class="bless-table__caption">
      {#if captionSnippet}
        {@render captionSnippet()}
      {:else}
        {caption}
      {/if}
    </caption>
  {/if}
  <thead class="bless-table__head" role={r("rowgroup")}>
    <tr role={r("row")}>
      {#each columns as c (c.key)}
        <th
          scope="col"
          role={r("columnheader")}
          class={["bless-table__th", c.align ? `bless-table__cell--${c.align}` : ""]
            .filter(Boolean)
            .join(" ")}
          style:width={c.width}
        >
          {#if head}
            {@render head({ column: c })}
          {:else}
            {c.label}
          {/if}
        </th>
      {/each}
    </tr>
  </thead>
  <tbody role={r("rowgroup")}>
    {#each rows as row, i (rowKey ? String(row[rowKey]) : i)}
      <tr class="bless-table__row" role={r("row")}>
        {#each columns as c (c.key)}
          {#if c.header}
            <th
              scope="row"
              role={r("rowheader")}
              class={["bless-table__cell", c.align ? `bless-table__cell--${c.align}` : ""]
                .filter(Boolean)
                .join(" ")}
              data-label={c.label}
            >
              {#if cell}
                {@render cell({ row, column: c, value: row[c.key], index: i })}
              {:else}
                {row[c.key]}
              {/if}
            </th>
          {:else}
            <td
              role={r("cell")}
              class={["bless-table__cell", c.align ? `bless-table__cell--${c.align}` : ""]
                .filter(Boolean)
                .join(" ")}
              data-label={c.label}
            >
              {#if cell}
                {@render cell({ row, column: c, value: row[c.key], index: i })}
              {:else}
                {row[c.key]}
              {/if}
            </td>
          {/if}
        {/each}
      </tr>
    {/each}
  </tbody>
  {#if foot}
    <tfoot>
      {@render foot()}
    </tfoot>
  {/if}
</table>
