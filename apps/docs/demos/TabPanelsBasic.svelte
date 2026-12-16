<script lang="ts">
  import { BlessMockup, BlessTabPanels, BlessTabs, BlessText } from "blessing-ui";
  let tab = $state("news");
  const tabs = [
    { value: "news", label: "News" },
    { value: "story", label: "Story" },
    { value: "cast", label: "Cast" },
  ];
</script>

<div class="row" style="align-items: flex-start">
  <BlessMockup type="phone" style="width: 260px">
    <div style="padding: 8px">
      <BlessTabs bind:value={tab} {tabs} label="Sections" />
      <BlessTabPanels
        bind:value={tab}
        panels={tabs.map((t) => t.value)}
        loop
        style="padding: 12px 4px"
      >
        {#snippet children({ panel, index })}
          <BlessText as="p" weight="bold">{tabs[index].label}</BlessText><BlessText
            as="p"
            size="sm"
            muted
          >
            panel “{panel}” — swipe left / right
          </BlessText>{/snippet}
      </BlessTabPanels>
    </div>
  </BlessMockup>
  <BlessText size="sm" muted style="max-width: 260px">
    Tabs drive the model; the panels also swipe, and loop from the last back to the first.
  </BlessText>
</div>
