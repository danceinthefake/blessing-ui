<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMessageScrollerLabels {
    jump: string;
  }

  export interface BlessMessageScrollerProps extends BlessExpressionOptions {
    threshold?: number;
    topThreshold?: number;
    initial?: "bottom" | "top";
    height?: string;
    label?: string;
    labels?: Partial<BlessMessageScrollerLabels>;
    jump?: Snippet;
    children?: Snippet;
    class?: string;
    onreachTop?: () => void;
    onatBottom?: (value: boolean) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { fade } from "svelte/transition";
  import { reducedMotion, scrollBehavior } from "../runes/useMedia.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessMessageScroller.css";

  let {
    expression,
    expressionMotion,
    threshold = 48,
    topThreshold = 80,
    initial = "bottom",
    height = "400px",
    label = "Messages",
    labels,
    jump: jumpSlot,
    children,
    class: className = "",
    onreachTop,
    onatBottom,
    ...rest
  }: BlessMessageScrollerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMessageScroller");
  const text = $derived<BlessMessageScrollerLabels>({
    jump: "Latest",
    ...(pack() as Partial<BlessMessageScrollerLabels>),
    ...labels,
  });

  let viewport = $state<HTMLElement | undefined>();
  let content = $state<HTMLElement | undefined>();
  let atBottom = $state(true);
  let topArmed = true;
  let ro: ResizeObserver | undefined;

  function measure() {
    const el = viewport;
    if (!el) return;
    const was = atBottom;
    atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
    if (was !== atBottom) onatBottom?.(atBottom);
    const scrollable = el.scrollHeight > el.clientHeight;
    if (scrollable && el.scrollTop <= topThreshold) {
      if (topArmed) {
        topArmed = false;
        onreachTop?.();
      }
    } else topArmed = true;
  }

  export function scrollToBottom(behavior: ScrollBehavior = "auto") {
    const el = viewport;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: scrollBehavior(behavior) });
  }

  export function scrollTo(id: string, behavior: ScrollBehavior = "smooth") {
    viewport
      ?.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
      ?.scrollIntoView?.({ behavior: scrollBehavior(behavior), block: "start" });
  }

  export async function loadHistory(insert: () => void | Promise<void>) {
    const el = viewport!;
    const before = el.scrollHeight;
    await insert();
    await tick();
    el.scrollTop += el.scrollHeight - before;
    topArmed = true;
  }

  export function getAtBottom() {
    return atBottom;
  }

  function jump() {
    scrollToBottom("smooth");
    viewport?.focus({ preventScroll: true });
  }

  $effect(() => {
    if (!viewport || !content) return;
    if (initial === "bottom") scrollToBottom();
    atBottom = initial === "bottom";
    ro = new ResizeObserver(() => {
      if (atBottom) scrollToBottom();
    });
    ro.observe(content);
    return () => ro?.disconnect();
  });
</script>

<div
  class={["bless-message-scroller", className].filter(Boolean).join(" ")}
  {...rest}
  style:--_h={height}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
  <div
    bind:this={viewport}
    class="bless-message-scroller__viewport"
    tabindex="0"
    role="log"
    aria-label={label}
    onscroll={measure}
  >
    <div bind:this={content} class="bless-message-scroller__content">
      {@render children?.()}
    </div>
  </div>
  {#if !atBottom}
    <div transition:fade={{ duration: reducedMotion() ? 0 : 200 }}>
      <BlessButton size="sm" class="bless-message-scroller__jump" onclick={jump}>
        {#if jumpSlot}
          {@render jumpSlot()}
        {:else}
          <span aria-hidden="true">↓ </span>{text.jump}
        {/if}
      </BlessButton>
    </div>
  {/if}
</div>
