<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessQueueTrack {
    id: string;
    title: string;
    artist?: string;
    seconds: number;
    image?: string;
  }

  export interface BlessPlayQueueLabels {
    now: string;
    next: string;
    empty: string;
    clear: string;
    play: (title: string) => string;
    remove: (title: string) => string;
    total: (count: number, time: string) => string;
  }

  export interface BlessPlayQueueProps extends BlessExpressionOptions {
    current?: BlessQueueTrack;
    labels?: Partial<BlessPlayQueueLabels>;
    queue?: BlessQueueTrack[];
    onplay?: (id: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSortable from "./BlessSortable.svelte";
  import "@blessing-ui/core/styles/components/BlessPlayQueue.css";

  let {
    expression,
    expressionMotion,
    current,
    labels,
    queue = $bindable<BlessQueueTrack[]>([]),
    onplay,
    class: className = "",
    ...rest
  }: BlessPlayQueueProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPlayQueue");
  const text = $derived<BlessPlayQueueLabels>({
    now: "Now playing",
    next: "Next up",
    empty: "The queue is empty.",
    clear: "Clear the queue",
    play: (t: string) => `Play ${t}`,
    remove: (t: string) => `Remove ${t}`,
    total: (n: number, t: string) => `${n} ${n === 1 ? "track" : "tracks"}, ${t}`,
    ...(pack() as Partial<BlessPlayQueueLabels>),
    ...labels,
  });

  const clock = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = String(Math.floor(s % 60)).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
  };
  const total = $derived(clock(queue.reduce((n, t) => n + t.seconds, 0)));
  const remove = (id: string) => (queue = queue.filter((t) => t.id !== id));
</script>

<section
  class={["bless-queue", className].filter(Boolean).join(" ")}
  aria-label={text.next}
  {...rest}
  {...expressionFrame()}
>
  {#if current}
    <div class="bless-queue__now">
      <span class="bless-queue__label">{text.now}</span>
      <div class="bless-queue__track is-now">
        <span class="bless-queue__art">
          {#if current.image}<img src={current.image} alt="" />{/if}
        </span>
        <span class="bless-queue__text">
          <span class="bless-queue__title">{current.title}</span>
          {#if current.artist}<span class="bless-queue__artist">{current.artist}</span>{/if}
        </span>
        <span class="bless-queue__time">{clock(current.seconds)}</span>
      </div>
    </div>
  {/if}
  <div class="bless-queue__head">
    <span class="bless-queue__label">{text.next}</span>
    <span class="bless-queue__total">{text.total(queue.length, total)}</span>
    {#if queue.length}
      <button type="button" class="bless-queue__clear" onclick={() => (queue = [])}>
        {text.clear}
      </button>
    {/if}
  </div>
  {#if !queue.length}
    <p class="bless-queue__empty">{text.empty}</p>
  {:else}
    <BlessSortable bind:value={queue} rowKey={(t: BlessQueueTrack) => t.id} label={text.next}>
      {#snippet item({ item })}
        <span class="bless-queue__track">
          <button
            type="button"
            class="bless-queue__art"
            aria-label={text.play(item.title)}
            onclick={() => onplay?.(item.id)}
          >
            {#if item.image}<img src={item.image} alt="" />{/if}
            <span class="bless-queue__playmark" aria-hidden="true">▶</span>
          </button>
          <span class="bless-queue__text">
            <span class="bless-queue__title">{item.title}</span>
            {#if item.artist}<span class="bless-queue__artist">{item.artist}</span>{/if}
          </span>
          <span class="bless-queue__time">{clock(item.seconds)}</span>
          <button
            type="button"
            class="bless-queue__x"
            aria-label={text.remove(item.title)}
            onclick={() => remove(item.id)}
          >
            ✕
          </button>
        </span>
      {/snippet}
    </BlessSortable>
  {/if}
</section>
