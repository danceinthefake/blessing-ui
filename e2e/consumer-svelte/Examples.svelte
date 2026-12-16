<script lang="ts">
  // Type-check examples against the published declarations, including snippet parameters.
  import { BlessLollipop, BlessTabs, type BlessLollipopItem, type BlessTab } from "blessing-ui";

  const tabs: BlessTab[] = [
    { label: "Episodes", value: "episodes" },
    { label: "Summary", value: "summary" },
  ];
  const episodes: BlessLollipopItem[] = [{ label: "Episode 1", value: 12 }];
  let selected = $state("episodes");
</script>

<BlessTabs {tabs} bind:value={selected} label="Listening time">
  {#snippet children({ tab, active })}
    {#if active && tab.value === "episodes"}
      <BlessLollipop data={episodes} label="Minutes" style="max-width: 560px" />
    {:else}
      {tab.label}
    {/if}
  {/snippet}
</BlessTabs>
