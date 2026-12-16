<script lang="ts">
  import { BlessButton, BlessPopover } from "blessing-ui";
</script>

<div class="row">
  {#each ["top", "bottom", "left", "right"] as const as p (p)}
    <BlessPopover placement={p} arrow title="With arrow">
      The arrow points at the trigger and stays inside the panel when it shifts.
      {#snippet trigger()}
        <BlessButton variant="outline" size="sm">{p}</BlessButton>{/snippet}
    </BlessPopover>
  {/each}
</div>
