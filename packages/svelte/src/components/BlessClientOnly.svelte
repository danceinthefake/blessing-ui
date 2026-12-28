<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessClientOnlyProps extends BlessExpressionOptions {
    children?: Snippet;
    fallback?: Snippet;
  }
</script>

<script lang="ts">
  import { provideExpression } from "../runes/useExpression.svelte";
  let { expression, expressionMotion, children, fallback }: BlessClientOnlyProps = $props();

  provideExpression(() => ({ expression, expressionMotion }));

  let mounted = $state(false);

  $effect(() => {
    mounted = true;
  });
</script>

{#if mounted}
  {@render children?.()}
{:else}
  {@render fallback?.()}
{/if}
