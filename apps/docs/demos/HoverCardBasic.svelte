<script lang="ts">
  import { BlessAvatar, BlessHoverCard, BlessText } from "blessing-ui";
</script>

<div>
  Follow
  <BlessHoverCard>
    <div style="display: flex; gap: 12px; align-items: center">
      <BlessAvatar name="Saenai Heroine" color="text" size="lg" />
      <div>
        <BlessText as="p" weight="bold">冴えない彼女の育てかた</BlessText>
        <BlessText as="p" size="xs" muted>TVアニメ公式 · joined 2014</BlessText>
      </div>
    </div>
    {#snippet trigger()}
      <a href="#top" style="color: var(--bless-color-accent-text); font-weight: 700">
        @saenai_heroine
      </a>{/snippet}
  </BlessHoverCard>
  for updates.
</div>
