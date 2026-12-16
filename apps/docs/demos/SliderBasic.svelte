<script lang="ts">
  import { BlessSlider } from "blessing-ui";
  let vol = $state(35);
  let zoom = $state(3);
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessSlider bind:value={vol} label="Volume" showValue format={(v) => `${v}%`} />
  </div>
  <div class="col">
    <BlessSlider bind:value={zoom} min={1} max={5} label="Zoom" showValue format={(v) => `${v}×`} />
  </div>
  <div class="col"><BlessSlider value={60} disabled label="Brightness (locked)" /></div>
</div>
