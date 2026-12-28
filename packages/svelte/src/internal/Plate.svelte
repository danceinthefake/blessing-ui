<script lang="ts">
  import type { Component, Snippet } from "svelte";

  // Share the router-aware element and inner label. Each caller owns its frame.
  let {
    as,
    children,
    ...attrs
  }: {
    as: string | Component<Record<string, unknown>>;
    children?: Snippet;
    [key: string]: unknown;
  } = $props();
</script>

{#if typeof as === "string"}
  <svelte:element this={as} {...attrs}>
    <span class="bless-skew__inner">{@render children?.()}</span>
  </svelte:element>
{:else}
  {@const Tag = as}
  <Tag {...attrs}>
    <span class="bless-skew__inner">{@render children?.()}</span>
  </Tag>
{/if}
