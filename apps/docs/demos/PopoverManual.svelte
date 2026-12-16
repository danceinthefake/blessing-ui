<script lang="ts">
  import { BlessButton, BlessPopover } from "blessing-ui";
  let open = $state(false);
</script>

<BlessPopover bind:open modal title="Manual (modal)">
  {#snippet trigger()}
    <BlessButton>manual, open = {open}</BlessButton>{/snippet}
  {#snippet children({ close })}
    No light dismiss. <BlessButton size="sm" onclick={close}>close</BlessButton>{/snippet}
</BlessPopover>
