<script lang="ts">
  import { BlessPostComposer, type BlessNewPost } from "blessing-ui";

  let draft = $state("Episode 41 is out! We talk about home recording with a radio engineer 🎙️");
  let posted = $state<BlessNewPost>();
</script>

<BlessPostComposer
  bind:value={draft}
  author={{ name: "Home Studio" }}
  style="max-width: 560px"
  onpost={(p) => ((posted = p), (draft = ""))}
/>{#if posted}
  <p style="margin-top: 12px">
    Posted: "{posted.text}" with {posted.images.length} images{#if posted.poll}
      and a poll
    {/if}
    .
  </p>
{/if}
