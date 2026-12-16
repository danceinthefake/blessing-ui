<script lang="ts">
  import { BlessDropdownMenu, BlessMenubar, BlessText, type BlessMenuItem } from "blessing-ui";
  const file: BlessMenuItem[] = [
    { label: "New", shortcut: "⌘N", value: "n" },
    { label: "Open", shortcut: "⌘O", value: "o" },
    { type: "separator" },
    { label: "Quit", value: "q" },
  ];
  const edit: BlessMenuItem[] = [
    { label: "Undo", shortcut: "⌘Z", value: "u" },
    { label: "Redo", shortcut: "⇧⌘Z", value: "r" },
  ];
  const view: BlessMenuItem[] = [
    { type: "checkbox", label: "Sidebar", value: "sb" },
    { type: "checkbox", label: "Status bar", value: "st" },
  ];
</script>

<BlessMenubar label="App">
  <BlessDropdownMenu items={file}>
    {#snippet trigger()}
      <button>File</button>{/snippet}
  </BlessDropdownMenu><BlessDropdownMenu items={edit}>
    {#snippet trigger()}
      <button>Edit</button>{/snippet}
  </BlessDropdownMenu><BlessDropdownMenu items={view}>
    {#snippet trigger()}
      <button>View</button>{/snippet}
  </BlessDropdownMenu>
</BlessMenubar><BlessText as="p" size="xs" muted>
  ← → moves between menus; open one then hover others
</BlessText>
