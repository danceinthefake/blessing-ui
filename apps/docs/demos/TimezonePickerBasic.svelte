<script lang="ts">
  import { BlessLabel, BlessTimezonePicker } from "blessing-ui";

  let zone = $state<string>();
  // a fixed moment keeps the offsets the same on the server and in the browser
  const at = new Date("2026-07-01T12:00:00Z");
  const now = () =>
    zone
      ? new Intl.DateTimeFormat("en", {
          timeZone: zone,
          dateStyle: "medium",
          timeStyle: "short",
        }).format(at)
      : "—";
</script>

<div class="col">
  <BlessLabel for="d-tz">Time zone</BlessLabel>
  <BlessTimezonePicker id="d-tz" bind:value={zone} {at} detect />
  <small>{zone ?? "—"} · at 12:00 UTC on 1 July 2026 it is {now()}</small>
</div>
