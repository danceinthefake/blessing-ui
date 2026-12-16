<script lang="ts">
  import { BlessSkuField } from "blessing-ui";

  let barcode = $state("");
  let sku = $state("MIC-USB-01");
  let scans = $state<string[]>([]);
</script>

<div style="display: grid; gap: 20px">
  <!-- try 4006381333931 (valid) and 4006381333932 (a wrong check digit) -->
  <BlessSkuField bind:value={barcode} clearOnScan onscan={(c) => scans.unshift(c)} />
  <BlessSkuField bind:value={sku} kind="sku" onscan={(c) => scans.unshift(c)} />
  {#if scans.length}
    <p>Scans: {scans.join(", ")}</p>
  {/if}
</div>
