<script lang="ts">
import { BlessShortcutRecorder } from "blessing-ui";

let search = $state("Ctrl+K");
let save = $state("Ctrl+S");
let sidebar = $state("");
const rows = [
  { name: "Search", model: search },
  { name: "Save", model: save },
  { name: "Toggle sidebar", model: sidebar },
];
// every recorder sees what the other two use
const taken = $derived((me: string) =>
    Object.fromEntries(
      rows.filter((r) => r.name !== me && r.model.value).map((r) => [r.model.value, r.name]),
    ),);
</script>

<div class="col" style="gap: 1rem; max-width: 420px">{#each rows as r (r.name)}
<div class="row"><span style="min-width: 8rem">{r.name}</span><BlessShortcutRecorder bind:value={r.model.value} label={r.name} taken={taken(r.name)} /></div>
{/each}
<small>click a field, press the combo you want; Esc cancels, Backspace clears</small></div>
