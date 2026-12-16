<script lang="ts">
  import { BlessEmojiPicker, BlessTextarea } from "blessing-ui";

  let message = $state("Episode 12 tonight ");
  let recent = $state<string[]>(["🎉", "👍"]);
</script>

<div class="row" style="align-items: flex-start">
  <BlessEmojiPicker
    bind:recent
    onselect={(e) => {
      message += e.char;
    }}
  />
  <div class="col"><BlessTextarea bind:value={message} aria-label="Message" rows={3} /></div>
</div>
