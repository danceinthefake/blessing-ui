<script lang="ts">
  import { BlessCalendar, BlessText } from "blessing-ui";
  let day = $state<string | undefined>("2019-09-25");
  let stay = $state<[string, string]>(["2019-09-10", "2019-09-16"]);
</script>

<div class="row" style="align-items: flex-start">
  <div style="min-width: 0">
    <BlessText as="p" size="xs" muted>single · min 2019-09-10</BlessText>
    <BlessCalendar bind:value={day} min="2019-09-10" /><small>{day}</small>
  </div>
  <div style="min-width: 0">
    <BlessText as="p" size="xs" muted>range · en-US · Sunday start</BlessText>
    <BlessCalendar bind:value={stay} range locale="en-US" weekStart={0} month="2019-09" /><small>
      {JSON.stringify(stay, null, 2)}
    </small>
  </div>
  <div style="min-width: 0">
    <BlessText as="p" size="xs" muted>weekends disabled</BlessText>
    <BlessCalendar
      disabledDates={(iso) => [0, 6].includes(new Date(iso).getDay())}
      locale="en-US"
      month="2019-09"
    />
  </div>
</div>
