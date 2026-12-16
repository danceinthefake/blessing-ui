<script lang="ts">
  import { BlessButton, BlessCronInput, BlessField } from "blessing-ui";

  let schedule = $state("0 9 * * 1-5");
  const presets = {
    "Every 15 minutes": "*/15 * * * *",
    "Weekdays at 09:00": "0 9 * * 1-5",
    "First of the month": "0 0 1 * *",
  };
</script>

<div class="col">
  <div class="row">
    {#each Object.entries(presets) as [name, expr] (name)}
      <BlessButton size="sm" variant="outline" onclick={() => (schedule = expr)}>
        {name}
      </BlessButton>
    {/each}
  </div>
  <BlessField label="Backup schedule" description="Times are in your time zone.">
    <BlessCronInput bind:value={schedule} />
  </BlessField>
  <code>{schedule}</code>
</div>
