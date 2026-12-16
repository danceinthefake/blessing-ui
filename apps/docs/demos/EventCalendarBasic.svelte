<script lang="ts">
  import { BlessEventCalendar, BlessText, type BlessCalendarEvent } from "blessing-ui";

  const h = (hour: number, min = 0) => hour * 60 + min;
  // the plan of a podcast team for November 2026
  const events: BlessCalendarEvent[] = [
    { id: "1", title: "Launch week", date: "2026-11-02", color: "success" },
    { id: "2", title: "Record ep. 41", date: "2026-11-03", start: h(10), end: h(12) },
    {
      id: "3",
      title: "Edit ep. 41",
      date: "2026-11-04",
      start: h(13),
      end: h(17),
      color: "chart-2",
    },
    { id: "4", title: "Publish ep. 41", date: "2026-11-06", start: h(8), color: "chart-3" },
    { id: "5", title: "Guest call", date: "2026-11-10", start: h(9, 30) },
    { id: "6", title: "Record ep. 42", date: "2026-11-10", start: h(11) },
    { id: "7", title: "Sponsor review", date: "2026-11-10", start: h(14), color: "chart-4" },
    { id: "8", title: "Mix ep. 42", date: "2026-11-10", start: h(16), color: "chart-2" },
    { id: "9", title: "Publish ep. 42", date: "2026-11-13", start: h(8), color: "chart-3" },
    { id: "10", title: "Live show", date: "2026-11-20", color: "danger" },
    { id: "11", title: "Year plan", date: "2026-11-27", start: h(10) },
  ];
  let date = $state("2026-11-15");
  let picked = $state<BlessCalendarEvent>();
</script>

<div>
  <BlessEventCalendar bind:date {events} label="Team plan" onselect={(e) => (picked = e)} />
  {#if picked}
    <BlessText as="p" size="sm">Picked: {picked.title} on {picked.date}</BlessText>
  {/if}
</div>
