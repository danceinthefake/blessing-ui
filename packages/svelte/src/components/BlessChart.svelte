<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessChartProps extends BlessExpressionOptions {
    title?: string;
    description?: string;
    height?: string;
    /** series names for the built-in legend in palette order, or a custom legend snippet */
    legend?: string[] | Snippet;
    class?: string;
    style?: string;
    header?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import "@blessing-ui/core/styles/components/BlessChart.css";

  let {
    expression,
    expressionMotion,
    title,
    description,
    height = "240px",
    legend,
    class: className = "",
    style = "",
    header,
    children,
    footer,
    ...rest
  }: BlessChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const mergedStyle = $derived(style ? `--_h:${height};${style}` : `--_h:${height}`);
</script>

<figure
  class={["bless-chart", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  {#if title || description || header}
    <figcaption class="bless-chart__header">
      {#if header}
        {@render header()}
      {:else}
        {#if title}
          <strong class="bless-chart__title">{title}</strong>
        {/if}
        {#if description}
          <span class="bless-chart__desc">{description}</span>
        {/if}
      {/if}
    </figcaption>
  {/if}
  <div class="bless-chart__plot">{@render children?.()}</div>
  {#if typeof legend === "function" || (Array.isArray(legend) && legend.length > 0)}
    <ul role="list" class="bless-chart__legend">
      {#if typeof legend === "function"}
        {@render legend()}
      {:else}
        {#each legend as l, i (l)}
          <li style={`--_c:var(--bless-color-chart-${i + 1})`}>{l}</li>
        {/each}
      {/if}
    </ul>
  {/if}
  {#if footer}
    <div class="bless-chart__footer">{@render footer()}</div>
  {/if}
</figure>
