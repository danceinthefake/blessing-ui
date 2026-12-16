<script lang="ts">
  import { BlessContextChips, BlessPromptInput, type BlessContextItem } from "blessing-ui";

  let items = $state<BlessContextItem[]>([
    { id: "1", label: "launch-plan.pdf", kind: "file", detail: "3.1k tokens" },
    { id: "2", label: "Pricing — Studio mic", kind: "page", detail: "900 tokens" },
    { id: "3", label: "Lines 40–88 of checkout.ts", kind: "selection" },
    { id: "4", label: "cover-draft.png", kind: "image" },
  ]);
  let n = 5;
  const add = () =>
    items.push({ id: String(n), label: `notes-${n++}.md`, kind: "file", detail: "400 tokens" });
  const remove = (id: string) => (items = items.filter((i) => i.id !== id));
  let draft = $state("");
</script>

<div style="display: grid; gap: 8px; max-width: 40rem">
  <BlessContextChips {items} addable onadd={add} onremove={remove} />
  <BlessPromptInput bind:value={draft} />
</div>
