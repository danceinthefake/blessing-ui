<script lang="ts">
  import { BlessContainer } from "blessing-ui";
</script>

<div class="col" style="max-width: none">
  {#each ["sm", "md", "lg"] as const as s (s)}
    <BlessContainer size={s} style="background: var(--bless-color-surface); padding-block: 8px">
      <small>size {s}</small>
    </BlessContainer>
  {/each}
</div>
