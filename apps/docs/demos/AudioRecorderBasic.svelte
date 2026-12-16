<script lang="ts">
  import { BlessAudioRecorder } from "blessing-ui";

  // in an app, upload the blob, for example with FormData
  let size = $state<number>();
</script>

<div class="col">
  <BlessAudioRecorder
    maxDuration={60}
    onrecord={(e) => {
      size = e.size;
    }}
  />
  {#if size}
    <p style="margin: 0; font-size: 0.875rem">Got {size} bytes to upload.</p>
  {/if}
</div>
