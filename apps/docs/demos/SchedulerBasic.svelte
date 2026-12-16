<script lang="ts">
  import { BlessScheduler, type BlessScheduleEvent } from "blessing-ui";

  let events = $state<BlessScheduleEvent[]>([
    { id: "e1", title: "Standup", date: "2026-10-12", start: 9 * 60, end: 9 * 60 + 30 },
    { id: "e2", title: "Design review", date: "2026-10-13", start: 10 * 60, end: 11 * 60 + 30 },
    { id: "e3", title: "1:1", date: "2026-10-13", start: 10 * 60 + 30, end: 11 * 60 },
    { id: "e4", title: "Lunch", date: "2026-10-15", start: 12 * 60, end: 13 * 60 },
  ]);
  let date = $state<string | null>("2026-10-14");
  let selected = $state<string | null>(null);
</script>

<div class="col" style="max-width: none">
  <BlessScheduler
    bind:value={events}
    bind:date
    bind:selected
    dayStart={8}
    dayEnd={18}
    label="Team calendar"
  />
</div>
