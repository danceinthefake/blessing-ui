<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessReaction } from "./BlessBubble.svelte";
  import type { BlessEmoji } from "@blessing-ui/core/helpers/emoji";

  export type { BlessReaction };

  export interface BlessReactionsLabels {
    add: string;
    group: string;
    reaction: (emoji: string, count: number) => string;
  }

  export interface BlessReactionsProps extends BlessExpressionOptions {
    addable?: boolean;
    max?: number;
    reactions?: BlessReaction[];
    labels?: Partial<BlessReactionsLabels>;
    ontoggle?: (emoji: string, on: boolean) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessEmojiPicker from "./BlessEmojiPicker.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/components/BlessReactions.css";

  let {
    expression,
    expressionMotion,
    addable = true,
    max = 0,
    reactions = $bindable<BlessReaction[]>([]),
    labels,
    ontoggle,
    class: className = "",
    ...rest
  }: BlessReactionsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReactions");
  const text = $derived<BlessReactionsLabels>({
    add: "Add a reaction",
    group: "Reactions",
    reaction: (e: string, n: number) => `${e} ${n} ${n === 1 ? "reaction" : "reactions"}`,
    ...(pack() as Partial<BlessReactionsLabels>),
    ...labels,
  });

  let open = $state(false);
  const full = $derived(max > 0 && reactions.filter((r) => r.active).length >= max);

  function toggle(emoji: string) {
    const list = reactions.map((r) => ({ ...r }));
    const r = list.find((x) => x.emoji === emoji);
    const on = !r?.active;
    if (on && full) return;
    if (r) {
      r.active = on;
      r.count = Math.max(0, (r.count ?? 0) + (on ? 1 : -1));
    } else list.push({ emoji, count: 1, active: true });
    reactions = list.filter((x) => (x.count ?? 0) > 0);
    ontoggle?.(emoji, on);
  }

  function pick(e: BlessEmoji) {
    open = false;
    if (!reactions.find((r) => r.emoji === e.char)?.active) toggle(e.char);
  }
</script>

<div
  class={["bless-reactions", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={text.group}
  {...rest}
  {...expressionFrame()}
>
  {#each reactions as r (r.emoji)}
    <button
      type="button"
      class="bless-reactions__chip"
      aria-pressed={!!r.active}
      aria-label={text.reaction(r.emoji, r.count ?? 0)}
      disabled={!r.active && full}
      onclick={() => toggle(r.emoji)}
    >
      <span class="bless-reactions__emoji" aria-hidden="true">{r.emoji}</span>
      <span class="bless-reactions__count" aria-hidden="true">{r.count ?? 0}</span>
    </button>
  {/each}
  {#if addable}
    <BlessPopover bind:open placement="bottom-start" title={text.add}>
      {#snippet anchor()}
        <button
          type="button"
          class="bless-reactions__chip bless-reactions__add"
          aria-label={text.add}
          title={text.add}
          aria-expanded={open}
          disabled={full}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <circle cx="7" cy="8.5" r="5.5" />
            <path d="M5 7.5h.01M9 7.5h.01M5 10.5c1.2 1.2 2.8 1.2 4 0M13 1.5v4M11 3.5h4" />
          </svg>
        </button>
      {/snippet}
      <BlessEmojiPicker onselect={pick} />
    </BlessPopover>
  {/if}
</div>
