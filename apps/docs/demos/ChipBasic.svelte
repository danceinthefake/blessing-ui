<script lang="ts">
  import { tick } from "svelte";

  import { BlessChip } from "blessing-ui";
  import { shots } from "./_data";
  let tags = $state(["megumi", "eriri", "utaha"]);
  let row = $state<HTMLElement>();
  // the × that had focus is gone: hand focus to the chip that took its place, or the one before
  async function remove(i: number) {
    tags.splice(i, 1);
    await tick();
    const xs = row?.querySelectorAll<HTMLButtonElement>(".bless-chip__remove") ?? [];
    xs[Math.min(i, xs.length - 1)]?.focus();
  }
</script>

<div bind:this={row} class="row">
  {#each tags as t, i (t)}
    <BlessChip
      label={t}
      removable
      onremove={() => {
        remove(i);
      }}
    />
  {/each}
  <BlessChip label="EP.12" color="text" size="sm" />
  <BlessChip label="Eriri" image={shots[0].src} />
</div>
