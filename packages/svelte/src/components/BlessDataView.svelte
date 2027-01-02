<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessDataViewLabels {
    layout: string;
    list: string;
    grid: string;
    empty: string;
  }

  export interface BlessDataViewProps<T = unknown> extends BlessExpressionOptions {
    items: T[];
    rowKey?: (item: T, index: number) => string | number;
    pageSize?: number;
    /** min card width in grid layout */
    columns?: string;
    label?: string;
    switchable?: boolean;
    layout?: "list" | "grid";
    labels?: Partial<BlessDataViewLabels>;
    class?: string;
    header?: Snippet<[{ layout: "list" | "grid" }]>;
    item?: Snippet<[{ item: T; index: number; layout: "list" | "grid" }]>;
    empty?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import { tick } from "svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessPagination from "./BlessPagination.svelte";
  import BlessToggle from "./BlessToggle.svelte";
  import BlessToggleGroup from "./BlessToggleGroup.svelte";
  import "@blessing-ui/core/styles/components/BlessDataView.css";

  let {
    expression,
    expressionMotion,
    items,
    rowKey,
    pageSize = 0,
    columns = "220px",
    label = "Items",
    switchable = true,
    layout = $bindable<"list" | "grid">("list"),
    labels,
    class: className = "",
    header,
    item: itemSnippet,
    empty: emptySnippet,
    ...rest
  }: BlessDataViewProps<T> = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessDataView");
  const text = $derived<BlessDataViewLabels>({
    layout: "Layout",
    list: "List",
    grid: "Grid",
    empty: "No items",
    ...(pack() as Partial<BlessDataViewLabels>),
    ...labels,
  });

  let page = $state(1);
  let list = $state<HTMLElement | undefined>();

  async function turned(next: number) {
    page = next;
    await tick();
    list?.focus();
  }
  const pages = $derived(pageSize ? Math.max(1, Math.ceil(items.length / pageSize)) : 1);

  $effect(() => {
    if (page > pages) page = pages;
  });

  const slice = $derived(pageSize ? items.slice((page - 1) * pageSize, page * pageSize) : items);
</script>

<div
  class={["bless-dataview", `bless-dataview--${layout}`, className].filter(Boolean).join(" ")}
  style={`--_col: ${columns}`}
  {...rest}
  {...appearance}
  data-bless-view="list"
>
  {#if header || switchable}
    <div class="bless-dataview__bar">
      <div class="bless-dataview__header">{@render header?.({ layout })}</div>
      {#if switchable}
        <BlessToggleGroup bind:value={layout} label={text.layout}>
          <BlessToggle value="list" size="sm" label={text.list}>☰</BlessToggle>
          <BlessToggle value="grid" size="sm" label={text.grid}>▦</BlessToggle>
        </BlessToggleGroup>
      {/if}
    </div>
  {/if}
  {#if slice.length}
    <div
      bind:this={list}
      class="bless-dataview__items"
      role="list"
      aria-label={label}
      tabindex="-1"
    >
      {#each slice as row, i (rowKey ? rowKey(row, (page - 1) * pageSize + i) : i)}
        <div class="bless-dataview__item" role="listitem">
          {@render itemSnippet?.({
            item: row,
            index: (page - 1) * pageSize + i,
            layout,
          })}
        </div>
      {/each}
    </div>
  {:else}
    <div class="bless-dataview__empty">
      {#if emptySnippet}
        {@render emptySnippet()}
      {:else}
        {text.empty}
      {/if}
    </div>
  {/if}
  {#if pages > 1}
    <BlessPagination
      bind:value={page}
      total={pages}
      class="bless-dataview__pager"
      onchange={turned}
    />
  {/if}
</div>
