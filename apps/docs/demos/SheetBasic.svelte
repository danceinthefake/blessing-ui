<script lang="ts">
  import { BlessButton, BlessSheet, BlessText } from "blessing-ui";
  let open = $state(false);
  let side = $state<"left" | "right" | "top" | "bottom">("right");
  function show(s: typeof side) {
    side = s;
    open = true;
  }
</script>

<div class="row">
  {#each ["right", "left", "top", "bottom"] as const as s (s)}
    <BlessButton
      variant="outline"
      onclick={() => {
        show(s);
      }}
    >
      {s}
    </BlessButton>
  {/each}
</div>
<BlessSheet bind:open {side} title="Filters">
  <BlessText as="p">
    Native &lt;dialog&gt; side panel. Esc / backdrop / × close it.
  </BlessText>{#snippet footer()}
    <BlessButton
      variant="outline"
      onclick={() => {
        open = false;
      }}
    >
      Cancel
    </BlessButton><BlessButton
      onclick={() => {
        open = false;
      }}
    >
      Apply
    </BlessButton>{/snippet}
</BlessSheet>
