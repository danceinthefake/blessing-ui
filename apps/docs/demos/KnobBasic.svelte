<script lang="ts">
  import { BlessKnob } from "blessing-ui";
  let vol = $state(35);
  let rating = $state(3);
  let gain = $state(-20);
</script>

<div class="row" style="gap: 32px; align-items: flex-end">
  <BlessKnob bind:value={vol} label="Volume" format={(v) => `${v}%`} />
  <BlessKnob bind:value={rating} min={1} max={5} size="sm" label="Rating" />
  <BlessKnob
    bind:value={gain}
    min={-60}
    max={12}
    step={0.5}
    size="lg"
    label="Gain"
    sweep={300}
    format={(v) => `${v} dB`}
  />
  <BlessKnob value={70} disabled label="Locked" />
  <small>drag the dial · keyboard via the native range</small>
</div>
