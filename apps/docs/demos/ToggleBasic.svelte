<script lang="ts">
  import { BlessToggle } from "blessing-ui";
  let bold = $state(false);
  let pinned = $state(true);
</script>

<div class="row">
  <BlessToggle bind:pressed={bold}>Bold</BlessToggle>
  <BlessToggle bind:pressed={pinned}>Pinned</BlessToggle>
  <BlessToggle size="sm" disabled>Archived</BlessToggle>
</div>
