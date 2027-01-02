<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessReaction {
    emoji: string;
    count?: number;
    /** current user reacted */
    active?: boolean;
  }

  export interface BlessBubbleLabels {
    more: string;
    less: string;
  }

  export interface BlessBubbleProps extends BlessExpressionOptions {
    variant?: "surface" | "accent" | "outline" | "plain";
    align?: "start" | "end";
    /** clamp to n lines with a show-more toggle */
    collapsible?: boolean;
    lines?: number;
    reactions?: BlessReaction[];
    labels?: Partial<BlessBubbleLabels>;
    class?: string;
    onreact?: (reaction: BlessReaction) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { tick } from "svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessBubble.css";

  let {
    expression,
    expressionMotion,
    variant = "surface",
    align = "start",
    collapsible = false,
    lines = 4,
    reactions,
    labels,
    class: className = "",
    onreact,
    children,
    ...rest
  }: BlessBubbleProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessBubble");
  const text = $derived<BlessBubbleLabels>({
    more: "Show more",
    less: "Show less",
    ...(pack() as Partial<BlessBubbleLabels>),
    ...labels,
  });

  let expanded = $state(false);

  // After a long message folds, its button can be above the screen.
  async function toggle(e: MouseEvent) {
    const button = e.currentTarget as HTMLElement;
    expanded = !expanded;
    await tick();
    if (!expanded) button.scrollIntoView?.({ block: "nearest" });
  }

  const classes = $derived(
    [
      "bless-bubble",
      `bless-bubble--${variant}`,
      `bless-bubble--${align}`,
      collapsible && !expanded ? "bless-bubble--clamped" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<div
  class={classes}
  style:--_lines={collapsible ? lines : undefined}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-bubble__content">{@render children?.()}</div>
  {#if collapsible}
    <button
      type="button"
      class="bless-hit bless-bubble__more"
      aria-expanded={expanded}
      onclick={toggle}
    >
      {expanded ? text.less : text.more}
    </button>
  {/if}
  {#if reactions?.length}
    <div class="bless-bubble__reactions">
      {#each reactions as r (r.emoji)}
        <button
          type="button"
          class="bless-hit bless-bubble__reaction"
          aria-pressed={!!r.active}
          onclick={() => onreact?.(r)}
        >
          {r.emoji}{#if r.count}<span>{r.count}</span>{/if}
        </button>
      {/each}
    </div>
  {/if}
</div>
