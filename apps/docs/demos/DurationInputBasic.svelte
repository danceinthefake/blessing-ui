<script lang="ts">
  import { BlessDurationInput, BlessLabel } from "blessing-ui";
  let run = $state<number | null>(5400);
  let short = $state<number | null>(null);
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessLabel for="d-run">Run time</BlessLabel>
    <BlessDurationInput id="d-run" bind:value={run} />
    <small>seconds: {run ?? "—"} · try 1h 30m, 90s, or 1:15:00</small>
  </div>
  <div class="col">
    <BlessLabel for="d-short">Meeting (h:mm, 15 min to 8 h)</BlessLabel>
    <BlessDurationInput id="d-short" bind:value={short} seconds={false} min={900} max={28800} />
  </div>
</div>
