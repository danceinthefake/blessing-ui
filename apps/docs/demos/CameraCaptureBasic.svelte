<script lang="ts">
  import { BlessCameraCapture } from "blessing-ui";

  // in an app, upload the blob, for example as a profile photo
  let size = $state<number>();
</script>

<div class="col" style="max-width: 28rem">
  <BlessCameraCapture
    oncapture={(e) => {
      size = e.size;
    }}
  />
  {#if size}
    <p style="margin: 0; font-size: 0.875rem">Got {size} bytes to upload.</p>
  {/if}
</div>
