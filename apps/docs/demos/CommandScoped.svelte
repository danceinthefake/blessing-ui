<script lang="ts">
  import { BlessCommand, type BlessCommandItem } from "blessing-ui";

  const items: BlessCommandItem[] = [
    { value: "home", label: "Home", group: "Pages", icon: "⌂" },
    { value: "billing", label: "Billing", group: "Pages", icon: "¤" },
    { value: "settings", label: "Settings", group: "Pages", icon: "⚙", shortcut: "G S" },
    { value: "ayu", label: "Ayu Lestari", group: "People", keywords: ["design"] },
    { value: "budi", label: "Budi Santoso", group: "People", keywords: ["engineering"] },
    { value: "bug", label: "bug", group: "Tags" },
    { value: "idea", label: "idea", group: "Tags" },
  ];
  let history = $state<string[]>([]);
  let last = $state("nothing yet");
</script>

<div class="col" style="max-width: none">
  <BlessCommand
    bind:history
    inline
    recent
    persist="docs-demo"
    {items}
    scopes={[
      { key: "@", group: "People" },
      { key: "#", group: "Tags", label: "Tag" },
    ]}
    onselect={(it) => (last = it.label)}
  />
  <p style="margin: 0" aria-live="polite">Chose: {last}</p>
</div>
