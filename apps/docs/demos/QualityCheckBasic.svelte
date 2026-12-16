<script lang="ts">
  import { BlessQualityCheck, type BlessQualityItem, type BlessQualityResult } from "blessing-ui";

  const items: BlessQualityItem[] = [
    { id: "length", label: "Body length", min: 119.5, max: 120.5, unit: "mm" },
    { id: "noise", label: "Noise floor", max: -70, unit: "dB" },
    { id: "screws", label: "All six screws tight" },
    { id: "finish", label: "No scratches on the body" },
  ];
  let results = $state<BlessQualityResult>({ length: { value: 120.1 }, screws: { pass: true } });
  let verdict = $state("");
</script>

<BlessQualityCheck
  bind:value={results}
  {items}
  onsubmit={(_, ok) =>
    (verdict = ok ? "Saved: the unit passes." : "Saved: the unit goes to rework.")}
/>{#if verdict}
  <p style="margin-top: 12px">{verdict}</p>
{/if}
