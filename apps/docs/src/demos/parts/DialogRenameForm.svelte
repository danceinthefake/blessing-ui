<script lang="ts">
import { BlessButton, BlessInput } from "blessing-ui";

let { close, current = "" }: { close: (result?: unknown) => void; current?: string } = $props();
let name = $state(current);
</script>

<BlessInput bind:value={name} placeholder="new name" autofocus />
<div class="row" style="margin-top: 12px; justify-content: flex-end">
  <BlessButton variant="outline" size="sm" onclick={() => close()}>Cancel</BlessButton>
  <BlessButton color="accent" size="sm" onclick={() => close(name)}>Rename</BlessButton>
</div>
