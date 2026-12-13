<script module lang="ts">
  import type { Component, Snippet } from "svelte";

  export interface BlessSkewProps {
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
  import "@blessing-ui/core/styles/components/BlessSkew.css";

  let {
    as = "span",
    color = "none",
    label = false,
    class: className = "",
    children,
    ...rest
  }: BlessSkewProps = $props();

  const classes = $derived(
    ["bless-skew", `bless-skew--${color}`, label ? "bless-skew--label" : "", className]
      .filter(Boolean)
      .join(" "),
  );
</script>

{#if typeof as === "string"}
  <svelte:element this={as} class={classes} {...rest}>
    <span class="bless-skew__inner">{@render children?.()}</span>
  </svelte:element>
{:else}
  {@const Tag = as}
  <Tag class={classes} {...rest}>
    <span class="bless-skew__inner">{@render children?.()}</span>
  </Tag>
{/if}
