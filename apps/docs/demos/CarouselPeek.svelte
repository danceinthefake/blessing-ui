<script lang="ts">
  import { BlessCarousel } from "blessing-ui";
</script>

<div style="max-width: 480px">
  <BlessCarousel perView={2.5} gap="8px" dots={false}>
    {#each Array.from({ length: 7 }, (_, n) => n + 1) as n (n)}
      <div
        style="height: 160px; display: grid; place-items: center; font-size: 32px; background: var(--bless-color-surface);"
      >
        {n}
      </div>
    {/each}
  </BlessCarousel>
  <small>perView 2.5 (peek), swipe / scroll-snap, ← →</small>
</div>
