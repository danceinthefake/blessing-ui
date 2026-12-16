<script lang="ts">
  import { BlessSwipeDeck, type BlessSwipeDecision } from "blessing-ui";

  interface Pitch {
    id: number;
    title: string;
    note: string;
  }
  let deck = $state<Pitch[]>([
    { id: 1, title: "Dark theme for the docs", note: "Already in. Ship a screenshot." },
    { id: 2, title: "Ten more blocks", note: "Pricing tables, a calendar page, a kanban page." },
    { id: 3, title: "A native-app wrapper", note: "Out of scope for a Svelte library." },
    { id: 4, title: "Per-component CSS bundles", note: "Done in 0.1.0." },
  ]);
  let log = $state<string[]>([]);
  const note = (p: Pitch, d: BlessSwipeDecision) => log.unshift(`${d}: ${p.title}`);
</script>

<div class="col" style="max-width: 360px">
  <BlessSwipeDeck bind:value={deck} rowKey={(p: Pitch) => p.id} label="Pitches" ondecide={note}>
    {#snippet card({ item })}
      <strong>{(item as Pitch).title}</strong>
      <p>{(item as Pitch).note}</p>{/snippet}
    {#snippet empty()}
      That was the last pitch.{/snippet}
  </BlessSwipeDeck>
  <small>drag a card, or focus the deck: → accept, ← reject, ↑ skip, Backspace undo</small>
  {#if log.length}
    <small>{log[0]}</small>
  {/if}
</div>
