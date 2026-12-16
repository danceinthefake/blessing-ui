<script lang="ts">
  import { BlessPromptInput, BlessStack, BlessText } from "blessing-ui";

  let draft = $state("");
  let sent = $state<string[]>([]);
  let busy = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;

  function onSend(m: { text: string; files: File[] }) {
    const names = m.files.map((f) => f.name).join(", ");
    sent.push(m.text + (names ? ` (+ ${names})` : ""));
    // a reply comes in for two seconds; Stop ends it early
    busy = true;
    timer = setTimeout(() => (busy = false), 2000);
  }
  function onStop() {
    clearTimeout(timer);
    busy = false;
  }
</script>

<BlessStack gap={3} style="max-width: 560px">
  {#each sent as s, i (i)}
    <BlessText as="p" size="sm">You: {s}</BlessText>
  {/each}
  <BlessPromptInput bind:value={draft} attach {busy} onsend={onSend} onstop={onStop} />
</BlessStack>
