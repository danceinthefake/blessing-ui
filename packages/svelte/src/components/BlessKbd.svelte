<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessKbdProps {
    /** keys joined with + ; children wins if present */
    keys?: string[];
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessKbd.css";

  let { keys, class: className = "", children, ...rest }: BlessKbdProps = $props();
</script>

<kbd class={["bless-kbd", className].filter(Boolean).join(" ")} {...rest}>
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