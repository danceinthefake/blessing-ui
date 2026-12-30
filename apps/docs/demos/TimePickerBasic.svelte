<script lang="ts">
  import { BlessLabel, BlessTimePicker } from "blessing-ui";
  let t = $state("00:00");
  let s = $state("13:30");
  let lap = $state("00:01:30");
</script>

<div class="row" style="align-items: flex-start">
  <div class="col" style="max-width: 200px">
    <BlessLabel for="d-t">On air</BlessLabel>
    <BlessTimePicker id="d-t" label="On air" bind:value={t} step={30} />
    <small>{t || "—"}</small>
  </div>
  <div class="col" style="max-width: 200px">
    <BlessLabel for="d-s">Office hours (12h list)</BlessLabel>
    <BlessTimePicker
      id="d-s"
      label="Office hours (12h list)"
      bind:value={s}
      min="09:00"
      max="18:00"
      hour12
      size="sm"
    />
  </div>
  <div class="col" style="max-width: 200px">
    <BlessLabel for="d-lap">Lap time</BlessLabel>
    <BlessTimePicker id="d-lap" label="Lap time" bind:value={lap} seconds size="lg" />
  </div>
</div>
