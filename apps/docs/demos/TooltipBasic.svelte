<script lang="ts">
  import { BlessButton, BlessTooltip } from "blessing-ui";
</script>

<div class="row">
  <BlessTooltip text="Save (⌘S)"><BlessButton>hover me</BlessButton></BlessTooltip>
  <BlessTooltip text="Below" placement="bottom">
    <BlessButton variant="outline">bottom</BlessButton>
  </BlessTooltip>
  <BlessTooltip placement="right" delay={0}>
    <BlessButton variant="ghost">right</BlessButton>{#snippet content()}
      <b>rich</b>
       content, no delay{/snippet}
  </BlessTooltip>
  <BlessTooltip text="focus me with Tab"><a href="#top">a link</a></BlessTooltip>
</div>
