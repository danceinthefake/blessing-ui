<script lang="ts">
  import { BlessTabs, BlessText } from "blessing-ui";
  import { heroines } from "./_data";
  let tab = $state("megumi");
</script>

<BlessTabs bind:value={tab} tabs={heroines} label="Heroines" style="max-width: 640px">
  {#snippet children({ tab: t })}
    <BlessText as="p" weight="bold">{t.label}</BlessText><BlessText as="p" size="sm" muted>
      arrow keys / Home / End · current: {tab}
    </BlessText>{/snippet}
</BlessTabs>
