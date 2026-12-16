<script lang="ts">
  import { BlessButton, BlessLightbox, BlessStack } from "blessing-ui";
  import { shots } from "./_data";

  // any list of images, opened from any control: here a row of buttons
  let index = $state(-1);
</script>

<BlessStack direction="row" gap={2} wrap>
  {#each shots.slice(0, 4) as s, i (s.src)}
    <BlessButton
      size="sm"
      variant="outline"
      onclick={() => {
        index = i;
      }}
    >
      Open shot {i + 1}
    </BlessButton>
  {/each}
  <BlessLightbox bind:index items={shots} />
</BlessStack>
