<script lang="ts">
  import { BlessScrollArea } from "blessing-ui";
</script>

<div class="row" style="align-items: flex-start">
  <BlessScrollArea
    height="140px"
    width="320px"
    style="background: var(--bless-color-surface); padding: 12px"
  >
    {#each Array.from({ length: 12 }, (_, n) => n + 1) as n (n)}
      <p style="margin: 0 0 8px">
        第{n}話 — vertical, thin scrollbar, faded edges
      </p>
    {/each}
  </BlessScrollArea>
  <BlessScrollArea
    axis="x"
    width="320px"
    style="background: var(--bless-color-surface); padding: 12px"
  >
    <div style="display: flex; gap: 8px; width: max-content">
      {#each Array.from({ length: 12 }, (_, n) => n + 1) as n (n)}
        <span style="padding: 8px 16px; background: var(--bless-color-bg)">chip {n}</span>
      {/each}
    </div>
  </BlessScrollArea>
</div>
