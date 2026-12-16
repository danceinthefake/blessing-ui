<script lang="ts">
  import { onDestroy } from "svelte";

  import { BlessButton, BlessReasoning, BlessStack } from "blessing-ui";

  const steps = [
    "The listener asks for a short title for episode 41.",
    "The episode is about recording a podcast at home on a small budget.",
    "A good title is short, names the topic, and promises a result.",
    "Options: “Studio Sound on a Shoestring”, “Home Studio, Real Sound”.",
    "The second one is shorter and easier to say out loud. I will suggest it.",
  ];
  let text = $state("");
  let streaming = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  function ask() {
    clearInterval(timer);
    text = "";
    streaming = true;
    let i = 0;
    timer = setInterval(() => {
      text += (i ? "\n" : "") + steps[i++];
      if (i === steps.length) {
        clearInterval(timer);
        streaming = false;
      }
    }, 700);
  }
  onDestroy(() => clearInterval(timer));
</script>

<BlessStack gap={4} style="max-width: 560px">
  <BlessButton
    size="sm"
    variant="outline"
    disabled={streaming}
    style="align-self: flex-start"
    onclick={ask}
  >
    Ask for a title
  </BlessButton>
  {#if text || streaming}
    <BlessReasoning {text} {streaming} />
  {/if}
  <!-- an old reply from the history: the app stored the time -->
  <BlessReasoning
    duration={8}
    text="The user wants the show notes as a list. I will keep the links and drop the ads."
  />
</BlessStack>
