<script lang="ts">
  import { BlessGrid } from "blessing-ui";
</script>

<BlessGrid columns={3} min="10rem" gap={3}>
  {#each Array.from({ length: 6 }, (_, n) => n + 1) as n (n)}
    <div class="cell">{n}</div>
  {/each}
</BlessGrid>

<style>
  .cell {
    padding: var(--bless-space-6);
    border: 1px solid var(--bless-color-border);
    background: var(--bless-color-surface);
    text-align: center;
  }
</style>
