<script lang="ts">
  import { BlessButton, BlessContextMeter } from "blessing-ui";

  let chat = $state(96_000);
  const parts = $derived([
    { label: "System prompt", tokens: 3_200 },
    { label: "Show notes (files)", tokens: 41_500 },
    { label: "Chat", tokens: chat },
    { label: "Tool results", tokens: 18_300 },
  ]);
</script>

<div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
  <BlessContextMeter {parts} max={200_000} />
  <BlessButton
    size="sm"
    variant="outline"
    onclick={() => {
      chat += 12_000;
    }}
  >
    Send a long message
  </BlessButton>
  <BlessButton
    size="sm"
    variant="ghost"
    onclick={() => {
      chat = 96_000;
    }}
  >
    Reset
  </BlessButton>
</div>
