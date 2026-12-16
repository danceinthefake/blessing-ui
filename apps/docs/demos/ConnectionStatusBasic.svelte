<script lang="ts">
  import { BlessButton, BlessConnectionStatus } from "blessing-ui";

  // in an app this follows the socket, for example Phoenix's onOpen, onError, and onClose
  let state = $state<"online" | "connecting" | "offline">("online");
  const states = ["online", "connecting", "offline"] as const;
</script>

<div class="col">
  <div class="row">
    {#each states as s (s)}
      <BlessButton
        size="sm"
        variant={state === s ? "solid" : "outline"}
        aria-pressed={state === s}
        onclick={() => {
          state = s;
        }}
      >
        Socket {s}
      </BlessButton>
    {/each}
  </div>
  <BlessConnectionStatus {state} />
  <BlessConnectionStatus {state} always />
</div>
