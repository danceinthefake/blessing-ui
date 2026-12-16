<script lang="ts">
  import { BlessRecurrencePicker, BlessText, toRRule, type BlessRecurrence } from "blessing-ui";

  // a recording session every two weeks, on Monday and Thursday, ten times
  let rule = $state<BlessRecurrence>({
    freq: "weekly",
    interval: 2,
    days: [0, 3],
    end: { type: "count", count: 10 },
  });
  const rrule = $derived(toRRule(rule));
</script>

<div style="max-width: 560px">
  <BlessRecurrencePicker bind:value={rule} />
  <BlessText as="p" size="sm" style="margin-top: 12px">
    For your calendar: <code>{rrule}</code>
  </BlessText>
</div>
