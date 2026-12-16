<script lang="ts">
  import { BlessText, BlessVirtualScroller } from "blessing-ui";
  const rows = Array.from({ length: 5000 }, (_, i) => ({
    id: i,
    text: "lorem ipsum ".repeat(1 + ((i * 7) % 9)),
  }));
</script>

<div class="col" style="max-width: 480px">
  <BlessVirtualScroller
    items={rows}
    itemHeight={40}
    dynamic
    height="240px"
    rowKey={(r) => r.id}
    label="Notes"
    style="border: 1px solid var(--bless-color-border)"
  >
    {#snippet children({ item, index })}
      <div style="padding: 8px 0">
        <BlessText as="p" size="xs" muted>#{index + 1}</BlessText>
        <BlessText as="p" size="sm">{item.text}</BlessText>
      </div>{/snippet}
  </BlessVirtualScroller>
  <small>
    rows of different heights — measured as they render, `itemHeight` is only the estimate
  </small>
</div>
