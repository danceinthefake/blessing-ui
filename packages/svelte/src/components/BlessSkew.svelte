<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Component, Snippet } from "svelte";

  export interface BlessSkewProps extends BlessExpressionOptions {
    /** element or component to render */
    as?: string | Component<Record<string, unknown>>;
    /** fill: text | accent | danger | surface; `none` just leans */
    color?: "text" | "accent" | "danger" | "surface" | "none";
    /** a standalone label: label padding and type */
    label?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessSkew.css";

  let {
    expression,
    expressionMotion,
    as = "span",
    color = "none",
    label = false,
    class: className = "",
    children,
    ...rest
  }: BlessSkewProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const classes = $derived(
    ["bless-skew", `bless-skew--${color}`, label ? "bless-skew--label" : "", className]
      .filter(Boolean)
      .join(" "),
  );
</script>

{#if typeof as === "string"}
  <svelte:element this={as} class={classes} {...rest} {...expressionFrame()}>
    <span class="bless-skew__inner">{@render children?.()}</span>
  </svelte:element>
{:else}
  {@const Tag = as}
  <Tag class={classes} {...rest} {...expressionFrame()}>
    <span class="bless-skew__inner">{@render children?.()}</span>
  </Tag>
{/if}
