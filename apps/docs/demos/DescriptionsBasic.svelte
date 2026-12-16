<script lang="ts">
  import { BlessBadge, BlessDescriptions } from "blessing-ui";

  const items = [
    { label: "Title", value: "Saenai Heroine no Sodatekata" },
    { label: "Studio", value: "A-1 Pictures" },
    { label: "Episodes", value: 12 },
    { label: "Aired", value: "January – March 2015" },
    { label: "Status", value: "aired" },
    { label: "Source", value: "Light novel" },
    { label: "Director" },
  ];
</script>

<div class="col" style="max-width: none; gap: 24px">
  <BlessDescriptions {items} columns={3}>
    {#snippet value({ item })}
      {#if item.label === "Status"}
        <BlessBadge color="success">{item.value}</BlessBadge>
      {:else}
        {item.value ?? "—"}
      {/if}
    {/snippet}
  </BlessDescriptions>
  <BlessDescriptions items={items.slice(0, 5)} columns={2} bordered />
</div>
