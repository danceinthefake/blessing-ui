<script lang="ts">
  import { BlessBulkActionBar, BlessButton, BlessCheckbox, BlessStack } from "blessing-ui";

  let episodes = $state(
    [
      "Ep. 36 · Microphones",
      "Ep. 37 · Guests",
      "Ep. 38 · Editing",
      "Ep. 39 · Sponsors",
      "Ep. 40 · Live show",
    ].map((title, i) => ({ id: i, title })),
  );
  let picked = $state<number[]>([]);
  const toggle = (id: number, on: boolean) =>
    (picked = on ? [...picked, id] : picked.filter((x) => x !== id));
  function remove() {
    episodes = episodes.filter((e) => !picked.includes(e.id));
    picked = [];
  }
</script>

<div style="max-width: 480px">
  <BlessStack gap={2}>
    {#each episodes as e (e.id)}
      <BlessCheckbox checked={picked.includes(e.id)} onchange={(v) => toggle(e.id, !!v)}>{e.title}</BlessCheckbox>
    {/each}
  </BlessStack>
  <div style="height: 72px"></div>
  <BlessBulkActionBar
    count={picked.length}
    onclear={() => {
      picked = [];
    }}
  >
    <BlessButton
      size="sm"
      variant="ghost"
      onclick={() => {
        picked = [];
      }}
    >
      Archive
    </BlessButton><BlessButton size="sm" variant="ghost" onclick={remove}>Delete</BlessButton>
  </BlessBulkActionBar>
</div>
