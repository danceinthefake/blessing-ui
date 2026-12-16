<script lang="ts">
  import { BlessPresetRange } from "blessing-ui";

  // a fixed "today", so the presets are the same on every visit
  let range = $state<[string, string]>(["2026-11-10", "2026-11-16"]);
</script>

<BlessPresetRange bind:value={range} today="2026-11-16" />
