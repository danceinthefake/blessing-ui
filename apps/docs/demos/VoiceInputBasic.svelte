<script lang="ts">
  import { BlessTextarea, BlessVoiceInput } from "blessing-ui";

  let notes = $state("");
</script>

<div style="max-width: 480px; display: flex; flex-direction: column; gap: 8px">
  <BlessTextarea
    bind:value={notes}
    rows={4}
    aria-label="Notes for the episode"
    placeholder="Press the microphone and speak"
  />
  <BlessVoiceInput bind:value={notes} />
</div>
