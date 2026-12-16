<script lang="ts">
  import { BlessDonutChart, BlessStack, BlessSwitch } from "blessing-ui";

  // where the storage of a podcast team goes, in GB
  const data = [
    { label: "Raw audio", value: 412 },
    { label: "Video", value: 268 },
    { label: "Episodes", value: 96 },
    { label: "Artwork", value: 31 },
  ];
  let pie = $state(false);
</script>

<BlessStack gap={4}>
  <BlessSwitch bind:checked={pie}>Pie</BlessSwitch>
  <BlessDonutChart {data} {pie} format={(v) => `${v} GB`} label="Storage by type" />
</BlessStack>
