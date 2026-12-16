<script lang="ts">
  // The Site block on its own page, with a link back to the blocks list after the navigation.
  import Site from "../../blocks/site/index.svelte";

  let { back = "/blocks/" }: { back?: string } = $props();
</script>

<Site>
  {#snippet sidebarAfter()}
    <p class="site-docs-link" style="margin-top: var(--bless-space-8); font-size: var(--bless-text-xs)">
      <a href={back}>← back to blocks</a>
    </p>
  {/snippet}
</Site>
