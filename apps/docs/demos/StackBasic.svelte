<script lang="ts">
  import { BlessButton, BlessStack } from "blessing-ui";
</script>

<BlessStack gap={4}>
  <BlessStack direction="row" gap={2}>
    <BlessButton size="sm">row</BlessButton>
    <BlessButton size="sm" variant="outline">gap 2</BlessButton>
  </BlessStack>
  <BlessStack direction="row" justify="between" align="center">
    <span>space-between</span>
    <BlessButton size="sm">→</BlessButton>
  </BlessStack>
  <BlessStack direction="row" gap={1} wrap>
    {#each Array.from({ length: 8 }, (_, n) => n + 1) as n (n)}
      <BlessButton size="sm" variant="ghost">{n}</BlessButton>
    {/each}
  </BlessStack>
</BlessStack>
