<script lang="ts">
  import { BlessAffix } from "blessing-ui";
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex (keyboard users need to focus this region) -->
<div
  tabindex="0"
  role="region"
  aria-label="Scrolling area"
  style="height: 14rem; overflow: auto; border: 1px solid var(--bless-color-border)"
>
  <BlessAffix>
    {#snippet children({ stuck })}<div
        style="padding: 0.5rem 1rem; background: var(--bless-color-bg)"
        style:box-shadow={stuck ? "var(--bless-shadow-plate)" : undefined}
      >
        {stuck ? "Stuck to the top" : "Scroll down"}
      </div>{/snippet}
  </BlessAffix>
  {#each Array.from({ length: 14 }, (_, n) => n + 1) as n (n)}
    <p style="margin: 1rem">Line {n} of the scrolling area.</p>
  {/each}
</div>
