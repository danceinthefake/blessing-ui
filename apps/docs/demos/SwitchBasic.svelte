<script lang="ts">
  import { BlessSwitch } from "blessing-ui";
  let notify = $state(true);
  let autoplay = $state(false);
  let subs = $state(true);
</script>

<div class="row">
  <BlessSwitch bind:checked={notify}>Notifications</BlessSwitch>
  <BlessSwitch bind:checked={autoplay} size="sm">Autoplay</BlessSwitch>
  <BlessSwitch bind:checked={subs} labelPosition="start">Subtitles</BlessSwitch>
  <BlessSwitch disabled checked={true}>Sync (managed)</BlessSwitch>
</div>
