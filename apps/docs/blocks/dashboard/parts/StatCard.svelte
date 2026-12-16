<script lang="ts">
  let { stat }: { stat: Stat } = $props();

  import { BlessBadge, BlessCard, BlessText } from "blessing-ui";
  import { fmt, fmtDelta, type Stat } from "../domain";
</script>

<BlessCard>
  <BlessText as="p" size="xs" muted>{stat.label}</BlessText>
  <div class="stat__row">
    <BlessText size="lg" weight="bold">{fmt(stat)}</BlessText>
    <BlessBadge color={stat.delta >= 0 ? "success" : "danger"}>{fmtDelta(stat.delta)}</BlessBadge>
  </div>
</BlessCard>

<style>
  .stat__row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--bless-space-2);
    margin-top: var(--bless-space-1);
  }
</style>
