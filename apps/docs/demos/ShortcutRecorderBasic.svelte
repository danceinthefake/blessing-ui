<script lang="ts">
  import { BlessShortcutRecorder } from "blessing-ui";

  let rows = $state([
    { name: "Search", value: "Ctrl+K" },
    { name: "Save", value: "Ctrl+S" },
    { name: "Toggle sidebar", value: "" },
  ]);
  const taken = $derived((me: string) =>
    Object.fromEntries(rows.filter((r) => r.name !== me && r.value).map((r) => [r.value, r.name])),
  );
</script>

<div class="col" style="gap: 1rem; max-width: 420px">
  {#each rows as r (r.name)}
    <div class="row">
      <span style="min-width: 8rem">{r.name}</span>
      <BlessShortcutRecorder bind:value={r.value} label={r.name} taken={taken(r.name)} />
    </div>
  {/each}
  <small>click a field, press the combo you want; Esc cancels, Backspace clears</small>
</div>
