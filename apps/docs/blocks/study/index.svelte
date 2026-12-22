<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessButton,
    BlessField,
    BlessFlashcards,
    BlessInput,
    BlessMeterGroup,
    BlessModal,
    BlessSelect,
    BlessStat,
    BlessText,
    BlessTextarea,
    useToast,
  } from "blessing-ui";
  import { mockStudyApi } from "./api";
  import { dueCards } from "./domain";
  import { useStudy } from "./useStudy.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const today = "2026-11-22";
  const study = useStudy(mockStudyApi, today);
  const toastApi = useToast();

  const NAMES = { words: "Indonesian for visitors", tea: "Know your tea" };
  const decks = $derived(
    Object.entries(NAMES).map(([value, name]) => {
      const n = dueCards(study.cards, value, today).length;
      return { value, label: n ? `${name} (${n} due)` : name };
    }),
  );
  const total = $derived(study.boxes.reduce((a, b) => a + b, 0));
  const segments = $derived(
    study.boxes.map((value, i) => ({
      label: i === 0 ? "Box 1, new or missed" : i === 4 ? "Box 5, learned" : `Box ${i + 1}`,
      value,
      color: ["danger", "warning", "info", "accent", "success"][i],
    })),
  );
  const longDay = (d: string) =>
    new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(Date.parse(`${d}T00:00:00Z`));

  let finished = $state<{ known: number; total: number }>();
  function onPick(d: string) {
    finished = undefined;
    study.pick(d);
  }
  function again() {
    finished = undefined;
    study.start();
  }

  let adding = $state(false);
  let busy = $state(false);
  let front = $state("");
  let back = $state("");
  let problem = $state("");
  function startAdd() {
    front = back = problem = "";
    adding = true;
  }
  async function onAdd() {
    busy = true;
    problem = await study.add(front, back);
    busy = false;
    if (problem) return;
    adding = false;
    toastApi.toast({ title: `${front.trim()} is in the deck`, color: "success" });
  }
</script>

<div class="study">
  <header class="study__head">
    <BlessText as="h1" size="lg" weight="light">Study</BlessText>
    <div class="study__tools">
      <BlessField label="Deck" class="study__deck">
        <BlessSelect value={study.deck} options={decks} onchange={(v) => v && onPick(String(v))} />
      </BlessField>
      <BlessButton variant="outline" onclick={startAdd}>Add a card</BlessButton>
    </div>
  </header>
  <div class="study__stats">
    <BlessStat label="Due today" value={study.due} />
    <BlessStat label="Learned" value={`${study.boxes[4]} of ${total}`} />
  </div>
  <BlessMeterGroup {segments} max={total || 1} label="Cards in each box" legend />
  {#if study.round.length && !finished}
    <BlessFlashcards
      cards={study.round}
      onanswer={study.answer}
      onfinish={(k, t) => (finished = { known: k, total: t })}
    />
  {:else}
    <BlessAlert color="success" title="Done for today">
      {#if finished}
        You knew {finished.known} of {finished.total} at the first try.
      {/if}
      {study.next ? `The next cards are due on ${longDay(study.next)}.` : "No more cards are due."}
    </BlessAlert>
  {/if}
  {#if finished && study.due}
    <div>
      <BlessButton variant="outline" onclick={again}>
        Study the {study.due} new {study.due === 1 ? "card" : "cards"}
      </BlessButton>
    </div>
  {/if}
  <BlessModal bind:open={adding} title="Add a card" size="sm">
    <form
      class="study__form"
      onsubmit={(e) => {
        e.preventDefault();
        onAdd();
      }}
    >
      <BlessField label="Front" error={problem}>
        <BlessInput bind:value={front} placeholder="For example: Enak sekali" />
      </BlessField>
      <BlessField label="Back">
        <BlessTextarea bind:value={back} rows={2} placeholder="For example: Very tasty" />
      </BlessField>
      <BlessText as="p" size="sm" muted>A new card starts in box 1 and is due today.</BlessText>
      <div><BlessButton type="submit" loading={busy}>Add</BlessButton></div>
    </form>
  </BlessModal>
</div>

<style>
  .study {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 44rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .study__head,
  .study__tools {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--bless-space-4);
  }
  :global(.study__deck) {
    min-width: 16rem;
  }
  .study__stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--bless-space-4);
  }
  .study__form {
    display: grid;
    gap: var(--bless-space-4);
  }
  @media (max-width: 760px) {
    .study {
      padding-inline: var(--bless-space-4);
    }
    .study__tools,
    :global(.study__deck) {
      flex: 1 1 100%;
    }
  }
</style>
