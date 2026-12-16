<script lang="ts">
  import { BlessButton, BlessPopover, type Placement } from "blessing-ui";
  const placements: Placement[] = [
    "top",
    "top-start",
    "top-end",
    "bottom",
    "bottom-start",
    "bottom-end",
    "left",
    "right",
  ];
</script>

<div class="row">
  {#each placements as p (p)}
    <BlessPopover placement={p} title="Popover">
      {#snippet trigger()}
        <BlessButton variant="outline" size="sm">{p}</BlessButton>{/snippet}
      {#snippet children({ close })}
        <p style="margin: 0 0 8px">Native popover=auto: light dismiss, Esc, top layer.</p>
        <BlessButton size="sm" onclick={close}>close</BlessButton>{/snippet}
    </BlessPopover>
  {/each}
</div>
