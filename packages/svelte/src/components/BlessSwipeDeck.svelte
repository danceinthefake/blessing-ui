<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export type BlessSwipeDecision = "accept" | "reject" | "skip";

  export interface BlessSwipeDeckProps<T = unknown> extends BlessExpressionOptions {
    value?: T[];
    rowKey?: (item: T) => string | number;
    label?: string;
    controls?: boolean;
    threshold?: number;
    labels?: Partial<Record<BlessSwipeDecision | "undo" | "empty", string>>;
    class?: string;
    ondecide?: (item: T, decision: BlessSwipeDecision) => void;
    onundo?: (item: T) => void;
    card?: Snippet<[{ item: T; index: number }]>;
    empty?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fly } from "svelte/transition";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { usePan } from "../runes/useGesture.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessSwipeDeck.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<T[]>([]),
    rowKey,
    label = "Cards",
    controls = true,
    threshold = 100,
    labels,
    class: className = "",
    ondecide,
    onundo,
    card,
    empty,
    ...rest
  }: BlessSwipeDeckProps<T> = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSwipeDeck");
  const text = $derived({
    accept: "Accept",
    reject: "Reject",
    skip: "Skip",
    undo: "Undo",
    empty: "No cards left",
    ...(pack() as Partial<Record<string, string>>),
    ...labels,
  });

  const history: { item: T; decision: BlessSwipeDecision }[] = [];
  let undoable = $state(0);
  let live = $state("");
  const exit = { accept: [1, 0], reject: [-1, 0], skip: [0, -1] } as const;
  let dir = $state<readonly [number, number]>([0, 0]);
  let drag = $state<{ x: number; y: number } | null>(null);
  let stage = $state<HTMLElement | undefined>();

  const shown = $derived(value.slice(0, 3));
  const lean = $derived.by(() => {
    const d = drag;
    if (!d) return { accept: 0, reject: 0, skip: 0 };
    const k = (v: number) => Math.min(1, Math.max(0, v / threshold));
    return { accept: k(d.x), reject: k(-d.x), skip: k(-d.y) };
  });

  function decide(decision: BlessSwipeDecision) {
    const item = value[0];
    if (item === undefined) return;
    dir = exit[decision];
    const restDeck = value.slice(1);
    history.push({ item, decision });
    undoable = history.length;
    value = restDeck;
    ondecide?.(item, decision);
    live = `${text[decision]}. ${restDeck.length} left.`;
    drag = null;
  }

  function undo() {
    const last = history.pop();
    if (!last) return;
    undoable = history.length;
    dir = [0, 0];
    value = [last.item, ...value];
    onundo?.(last.item);
    live = `${text.undo}. ${value.length} left.`;
  }

  export function accept() {
    decide("accept");
  }
  export function reject() {
    decide("reject");
  }
  export function skip() {
    decide("skip");
  }

  usePan(
    () => stage,
    (e) => {
      if (e.phase === "start") {
        drag = { x: 0, y: 0 };
      } else if (e.phase === "move") {
        if (drag) drag = { x: e.dx, y: e.dy };
      } else if (drag) {
        const ax = Math.abs(e.dx);
        const ay = Math.abs(e.dy);
        const verdict: BlessSwipeDecision | null =
          ax >= ay && ax > threshold
            ? e.dx > 0
              ? "accept"
              : "reject"
            : ay > ax && e.dy < -threshold
              ? "skip"
              : null;
        if (verdict) decide(verdict);
        else drag = null;
      }
    },
  );

  function onKey(e: KeyboardEvent) {
    const map: Record<string, BlessSwipeDecision> = {
      ArrowRight: "accept",
      ArrowLeft: "reject",
      ArrowUp: "skip",
    };
    if (map[e.key]) {
      e.preventDefault();
      decide(map[e.key]!);
    } else if (e.key === "Backspace" || ((e.ctrlKey || e.metaKey) && e.key === "z")) {
      e.preventDefault();
      undo();
    }
  }

  const flyDur = $derived(reducedMotion() ? 0 : undefined);
  const cardKey = (item: T, i: number) => (rowKey ? rowKey(item) : value.length - i);
</script>

<div
  class={["bless-deck", className].filter(Boolean).join(" ")}
  style:--bless-deck-x={dir[0]}
  style:--bless-deck-y={dir[1]}
  {...rest}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (the deck takes focus; arrow keys decide and Backspace undoes) -->
  <div
    bind:this={stage}
    class="bless-deck__stage"
    tabindex="0"
    role="group"
    aria-roledescription="deck of cards"
    aria-label={`${label}, ${value.length} left. Right arrow ${text.accept}, left arrow ${text.reject}, up arrow ${text.skip}, Backspace ${text.undo}.`}
    onkeydown={onKey}
  >
    {#each shown as item, i (cardKey(item, i))}
      <div
        class={["bless-deck__card", i === 0 ? "bless-deck__card--top" : ""]
          .filter(Boolean)
          .join(" ")}
        style={i === 0 && drag
          ? `transform: translate(${drag.x}px, ${drag.y}px) rotate(${drag.x / 24}deg); transition: none`
          : i === 0
            ? undefined
            : `--bless-deck-depth: ${i}`}
        aria-hidden={i > 0 || undefined}
        inert={i > 0 || undefined}
        out:fly={{
          x: dir[0] * 140,
          y: dir[1] * 140,
          duration: flyDur ?? 350,
          opacity: 0,
        }}
      >
        {#if card}
          {@render card({ item, index: i })}
        {:else}
          {String(item)}
        {/if}
        {#if i === 0}
          <span
            class="bless-deck__stamp bless-deck__stamp--accept"
            aria-hidden="true"
            style:opacity={lean.accept}
          >
            {text.accept}
          </span>
          <span
            class="bless-deck__stamp bless-deck__stamp--reject"
            aria-hidden="true"
            style:opacity={lean.reject}
          >
            {text.reject}
          </span>
          <span
            class="bless-deck__stamp bless-deck__stamp--skip"
            aria-hidden="true"
            style:opacity={lean.skip}
          >
            {text.skip}
          </span>
        {/if}
      </div>
    {/each}
    {#if !value.length}
      <div class="bless-deck__empty">
        {#if empty}
          {@render empty()}
        {:else}
          {text.empty}
        {/if}
      </div>
    {/if}
  </div>
  {#if controls}
    <div class="bless-deck__controls">
      <BlessButton variant="outline" disabled={!undoable} onclick={undo}>{text.undo}</BlessButton>
      <BlessButton variant="outline" disabled={!value.length} onclick={() => decide("reject")}>
        {text.reject}
      </BlessButton>
      <BlessButton variant="outline" disabled={!value.length} onclick={() => decide("skip")}>
        {text.skip}
      </BlessButton>
      <BlessButton disabled={!value.length} onclick={() => decide("accept")}>
        {text.accept}
      </BlessButton>
    </div>
  {/if}
  <span class="bless-deck__live bless-sr" aria-live="polite">{live}</span>
</div>
