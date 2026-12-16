<script lang="ts">
  import { BlessAvailabilityGrid, BlessText } from "blessing-ui";

  // when the guest is free next week, to record an episode
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  let free = $state(["Tue 10:00", "Tue 10:30", "Tue 11:00", "Thu 14:00", "Thu 14:30"]);
  const hours = $derived(free.length / 2);
</script>

<div style="max-width: 560px">
  <BlessAvailabilityGrid bind:value={free} {days} dayStart={9} dayEnd={17} locale="en" />
  <BlessText as="p" size="sm" style="margin-top: 12px">Free: {hours} hours</BlessText>
</div>
