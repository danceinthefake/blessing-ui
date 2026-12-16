<script lang="ts">
  import { BlessMarker } from "blessing-ui";
</script>

<div class="col" style="max-width: 480px">
  <BlessMarker>status pill</BlessMarker>
  <BlessMarker variant="note" color="info">
    note, muted line{#snippet icon()}
      ℹ{/snippet}
  </BlessMarker>
  <BlessMarker variant="separator">separator</BlessMarker>
  <BlessMarker variant="border" color="danger">
    border row, danger{#snippet icon()}
      ⚠{/snippet}
  </BlessMarker>
  <BlessMarker shimmer>shimmer while pending</BlessMarker>
</div>
