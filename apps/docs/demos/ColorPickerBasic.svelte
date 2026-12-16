<script lang="ts">
  import { BlessColorPicker } from "blessing-ui";
  let color = $state("#e85078");
</script>

<div class="col">
  <BlessColorPicker
    bind:value={color}
    swatches={[
      { value: "#e85078", label: "Megumi" },
      { value: "#e03028", label: "Utaha" },
      { value: "#4090d0", label: "Izumi" },
      { value: "#b878b0", label: "Michiru" },
      { value: "#c8e018", label: "Eriri" },
      { value: "#3d3e3f", label: "Ink" },
    ]}
    label="Accent"
  />
  <BlessColorPicker value="#82909a" showValue={false} disabled label="Disabled" />
</div>
