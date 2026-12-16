<script lang="ts">
  import { BlessPromptInput, BlessStack, BlessSuggestions, BlessText } from "blessing-ui";

  const items = [
    {
      label: "Name this episode",
      prompt: "Suggest three short titles for this episode.",
      icon: "🏷",
    },
    { label: "Write show notes", prompt: "Write show notes with the main points.", icon: "📝" },
    { label: "Find quotes", prompt: "Find three quotes for social posts.", icon: "💬" },
    "Translate to Indonesian",
  ];
  let sent = $state("");
</script>

<BlessStack gap={3} style="max-width: 560px">
  <BlessSuggestions {items} onselect={(p) => (sent = p)} />
  <BlessPromptInput onsend={(m) => (sent = m.text)} />
  {#if sent}
    <BlessText as="p" size="sm">Sent: {sent}</BlessText>
  {/if}
</BlessStack>
