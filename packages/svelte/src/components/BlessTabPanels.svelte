<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessTabPanelsProps<
    T extends string | number = string | number,
  > extends BlessExpressionOptions {
    panels: T[];
    value: T;
    swipeable?: boolean;
    loop?: boolean;
    threshold?: number;
    class?: string;
    children?: Snippet<[{ panel: T; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T extends string | number">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fly } from "svelte/transition";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import { usePan } from "../runes/useGesture.svelte";
  import "@blessing-ui/core/styles/components/BlessTabPanels.css";

  let {
    expression,
    expressionMotion,
    panels,
    value = $bindable<T>(),
    swipeable = true,
    loop = false,
    threshold = 60,
    class: className = "",
    children,
    ...rest
  }: BlessTabPanelsProps<T> = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();
  let drag = $state(0);
  let dir = $state<"next" | "prev">("next");
  let prevIndex = $state(0);

  const index = $derived(Math.max(0, panels.indexOf(value)));

  $effect(() => {
    const n = index;
    if (n !== prevIndex) {
      dir = n > prevIndex ? "next" : "prev";
      prevIndex = n;
    }
  });

  function go(d: 1 | -1) {
    let i = index + d;
    if (loop) i = (i + panels.length) % panels.length;
    if (i < 0 || i >= panels.length) return;
    value = panels[i]!;
  }

  export function next() {
    go(1);
  }

  export function prev() {
    go(-1);
  }

  usePan(
    () => root,
    (e) => {
      if (!swipeable) return;
      if (e.phase === "move") {
        if (Math.abs(e.dy) > Math.abs(e.dx)) return;
        drag = e.dx;
        if (Math.abs(e.dx) > 8) e.event.preventDefault();
      } else if (e.phase !== "start") {
        const rtl = root && getComputedStyle(root).direction === "rtl" ? -1 : 1;
        const d = drag * rtl;
        if (d <= -threshold) go(1);
        else if (d >= threshold) go(-1);
        drag = 0;
      }
    },
  );

  const dur = $derived(reducedMotion() ? 0 : undefined);
</script>

<div
  bind:this={root}
  class={["bless-tabpanels", `bless-tabpanels--${dir}`, className].filter(Boolean).join(" ")}
  style:--_x={`${drag}px`}
  {...rest}
  {...expressionFrame()}
>
  {#key String(value)}
    <div
      class="bless-tabpanels__panel"
      role="group"
      aria-label={String(value)}
      in:fly={{
        x: dir === "next" ? 24 : -24,
        duration: dur ?? 200,
        opacity: 0,
      }}
      out:fly={{
        x: dir === "next" ? -24 : 24,
        duration: dur ?? 200,
        opacity: 0,
      }}
      style:transform={`translateX(${drag}px)`}
    >
      {#if children}
        {@render children({ panel: value, index })}
      {/if}
    </div>
  {/key}
</div>
