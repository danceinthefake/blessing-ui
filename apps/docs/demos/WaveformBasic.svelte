<script lang="ts">
  import { BlessWaveform } from "blessing-ui";

  // made-up loudness values; on a real page they come from your server or from `src`
  // rounded, because the last digits of Math.sin differ between Node and the browser
  const peaks = Array.from(
    { length: 96 },
    (_, i) =>
      Math.round(Math.abs(Math.sin(i / 6) * 0.6 + Math.sin(i / 2.3) * 0.3 + 0.1) * 100) / 100,
  );
  let position = $state(0.35);
  const total = 185; // seconds
  const clock = (p: number) => {
    const s = Math.round(p * total);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };
</script>

<div class="col" style="max-width: 560px">
  <BlessWaveform bind:value={position} {peaks} bars={96} valueText={clock} label="Seek the track" />
  <small>{clock(position)} of {clock(1)}</small>
</div>
