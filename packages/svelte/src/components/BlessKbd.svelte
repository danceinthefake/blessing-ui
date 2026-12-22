<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessKbdProps extends BlessExpressionOptions {
    /** keys joined with + ; children wins if present */
    keys?: string[];
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessKbd.css";

  let {
    expression,
    expressionMotion,
    keys,
    class: className = "",
    children,
    ...rest
  }: BlessKbdProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<kbd class={["bless-kbd", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if keys?.length}
    {#each keys as k, i (k)}
      <kbd class="bless-kbd__key"><span>{k}</span></kbd>
      {#if i < keys.length - 1}
        <span class="bless-kbd__plus" aria-hidden="true">+</span>
      {/if}
    {/each}
  {:else}
    <kbd class="bless-kbd__key"><span>{@render children?.()}</span></kbd>
  {/if}
</kbd>
