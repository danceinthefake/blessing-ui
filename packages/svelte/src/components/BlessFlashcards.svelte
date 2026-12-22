<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFlashcard {
    front: string;
    back: string;
  }

  export interface BlessFlashcardsLabels {
    flip: string;
    know: string;
    again: string;
    restart: string;
    progress: (n: number, total: number) => string;
    done: (known: number, total: number) => string;
  }

  export interface BlessFlashcardsProps extends BlessExpressionOptions {
    cards: BlessFlashcard[];
    labels?: Partial<BlessFlashcardsLabels>;
    class?: string;
    /** each answer, also for a card that comes back after "Again"; `first` is true on its first try */
    onanswer?: (card: BlessFlashcard, know: boolean, first: boolean) => void;
    onfinish?: (known: number, total: number) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessFlashcards.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    cards,
    labels,
    class: className = "",
    onanswer,
    onfinish,
    ...rest
  }: BlessFlashcardsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFlashcards");
  const text = $derived<BlessFlashcardsLabels>({
    flip: "Show the answer",
    know: "I know it",
    again: "Again",
    restart: "Start again",
    progress: (n: number, t: number) => `Card ${n} of ${t}`,
    done: (k: number, t: number) => `You knew ${k} of ${t} at the first try.`,
    ...(pack() as Partial<BlessFlashcardsLabels>),
    ...labels,
  });

  // the queue holds card indexes; "Again" puts a card at the end, so it comes back
  let queueOverride = $state<number[] | null>(null);
  let missed = $state<Set<number>>(new Set());
  let flipped = $state(false);
  let seen = $state(0);
  // cards seen once in this round; a card that comes back after "Again" is not a first try
  let tried = new Set<number>();
  let root = $state<HTMLElement | undefined>(undefined);
  let lastCards: BlessFlashcard[] | undefined;

  const queue = $derived(queueOverride ?? cards.map((_, i) => i));
  const card = $derived(queue.length > 0 ? cards[queue[0]!] : undefined);

  // new cards, for example after they load, start a new round; focus stays where it is
  $effect(() => {
    const current = cards;
    if (lastCards !== undefined && lastCards !== current) {
      reset();
    }
    lastCards = current;
  });

  async function focusCard() {
    await tick();
    root?.querySelector<HTMLElement>(".bless-flash__card, .bless-flash__end")?.focus();
  }

  function answer(know: boolean) {
    const [i, ...restQueue] = queue;
    if (i === undefined) return;
    onanswer?.(cards[i]!, know, !tried.has(i));
    tried.add(i);
    let missedCount = missed.size;
    if (!know) {
      const nextMissed = new Set(missed);
      nextMissed.add(i);
      missed = nextMissed;
      missedCount = nextMissed.size;
    }
    const nextQueue = know ? restQueue : [...restQueue, i];
    queueOverride = nextQueue;
    if (know) seen += 1;
    flipped = false;
    if (!nextQueue.length) {
      onfinish?.(cards.length - missedCount, cards.length);
    }
    void focusCard();
  }

  function reset() {
    queueOverride = null;
    missed = new Set();
    tried = new Set();
    flipped = false;
    seen = 0;
  }

  function restart() {
    reset();
    void focusCard();
  }
</script>

<div
  bind:this={root}
  class={["bless-flash", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if card}
    <p class="bless-flash__progress">{text.progress(seen + 1, cards.length)}</p>
    <button
      type="button"
      class={["bless-flash__card", flipped ? "is-flipped" : ""].filter(Boolean).join(" ")}
      aria-pressed={flipped}
      onclick={() => {
        flipped = !flipped;
      }}
    >
      <span class="bless-flash__face">{card.front}</span>
      {#if !flipped}
        <span class="bless-sr">{text.flip}</span>
      {/if}
      {#if flipped}
        <span class="bless-flash__back" aria-live="polite">{card.back}</span>
      {/if}
    </button>
    <div class="bless-flash__actions">
      {#if flipped}
        <BlessButton size="sm" variant="outline" onclick={() => answer(false)}>
          {text.again}
        </BlessButton>
        <BlessButton size="sm" onclick={() => answer(true)}>{text.know}</BlessButton>
      {:else}
        <BlessButton
          size="sm"
          variant="outline"
          onclick={() => {
            flipped = true;
          }}
        >
          {text.flip}
        </BlessButton>
      {/if}
    </div>
  {:else}
    <div class="bless-flash__end" tabindex="-1">
      <p class="bless-flash__score">{text.done(cards.length - missed.size, cards.length)}</p>
      <BlessButton size="sm" variant="outline" onclick={restart}>{text.restart}</BlessButton>
    </div>
  {/if}
</div>
