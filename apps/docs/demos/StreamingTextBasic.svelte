<script lang="ts">
  import { onDestroy } from "svelte";

  import { BlessButton, BlessStack, BlessStreamingText, BlessSwitch } from "blessing-ui";

  const reply =
    "A good episode title is short and says what the listener gets. Put the main word first, so it shows in a narrow list. Keep the number of the episode out of the title: the app shows it already.";
  let text = $state("");
  let done = $state(true);
  let even = $state(true);
  let timer: ReturnType<typeof setInterval> | undefined;

  // parts of 5 to 25 letters come in every 150 ms, as from a model
  function ask() {
    clearInterval(timer);
    text = "";
    done = false;
    timer = setInterval(() => {
      text = reply.slice(0, text.length + 5 + Math.floor(Math.random() * 20));
      if (text.length >= reply.length) {
        clearInterval(timer);
        done = true;
      }
    }, 150);
  }
  onDestroy(() => clearInterval(timer));
</script>

<BlessStack gap={3} style="max-width: 560px">
  <BlessStack direction="row" gap={4} align="center" wrap>
    <BlessButton size="sm" onclick={ask}>Ask for a reply</BlessButton>
    <BlessSwitch bind:checked={even}>Even pace</BlessSwitch>
  </BlessStack>
  <BlessStreamingText {text} {done} pace={even ? 80 : 0} />
</BlessStack>
