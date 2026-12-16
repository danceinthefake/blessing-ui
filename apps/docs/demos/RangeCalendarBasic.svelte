<script lang="ts">
  import { BlessRangeCalendar } from "blessing-ui";

  let days = $state<string[]>(["2026-10-12", "2026-10-13", "2026-10-14", "2026-10-20"]);
</script>

<div class="col" style="max-width: none">
  <BlessRangeCalendar bind:value={days} month="2026-10" label="Days I can host" />
</div>
