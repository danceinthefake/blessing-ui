<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPresenceCursor {
    id: string;
    name: string;
    x: number;
    y: number;
    color?: string;
  }

  export interface BlessPresenceCursorsProps extends BlessExpressionOptions {
    cursors: BlessPresenceCursor[];
    track?: boolean;
    onmove?: (at: { x: number; y: number } | null) => void;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/components/BlessPresenceCursors.css";

  let {
    expression,
    expressionMotion,
    cursors,
    track = true,
    onmove,
    children,
    class: className = "",
    ...rest
  }: BlessPresenceCursorsProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const dur = $derived(reducedMotion() ? "0ms" : "var(--bless-duration-fast)");

  const hash = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  const colorOf = (c: BlessPresenceCursor) =>
    !c.color
      ? `var(--bless-color-chart-${(hash(c.id) % 5) + 1})`
      : /^[a-z0-9-]+$/i.test(c.color)
        ? `var(--bless-color-${c.color})`
        : c.color;
  const clamp = (n: number) => Math.min(1, Math.max(0, n));

  function onMove(e: PointerEvent) {
    if (!track) return;
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const rtl = getComputedStyle(el).direction === "rtl";
    const x = (e.clientX - r.left) / r.width;
    onmove?.({ x: clamp(rtl ? 1 - x : x), y: clamp((e.clientY - r.top) / r.height) });
  }
  function onLeave() {
    if (track) onmove?.(null);
  }
</script>

<div
  class={["bless-presence", className].filter(Boolean).join(" ")}
  onpointermove={onMove}
  onpointerleave={onLeave}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
  <div class="bless-presence__layer" aria-hidden="true">
    {#each cursors as c (c.id)}
      <div
        class="bless-presence__cursor"
        style={`inset-inline-start: ${clamp(c.x) * 100}%; inset-block-start: ${clamp(c.y) * 100}%; --_c: ${colorOf(c)}; transition-duration: ${dur}`}
      >
        <svg class="bless-presence__arrow" viewBox="0 0 16 16" width="16" height="16">
          <path d="M1 1l5.5 14 2-6 6-2z" />
        </svg>
        <span class="bless-presence__name">{c.name}</span>
      </div>
    {/each}
  </div>
</div>
