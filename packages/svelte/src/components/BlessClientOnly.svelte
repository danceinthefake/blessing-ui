<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessClientOnlyProps {
    children?: Snippet;
    fallback?: Snippet;
  }
</script>

<script lang="ts">
  let { children, fallback }: BlessClientOnlyProps = $props();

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
