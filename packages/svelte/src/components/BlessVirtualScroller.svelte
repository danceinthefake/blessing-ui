<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessVirtualScrollerProps<T = unknown> extends BlessExpressionOptions {
    items: T[];
    /** row height in px: exact when `dynamic` is off, an estimate for unmeasured rows when it is on */
    itemHeight: number;
    /** measure each rendered row (ResizeObserver) and lay out by real heights */
    dynamic?: boolean;
    height?: string;
    /** rows rendered beyond the viewport on each side */
    overscan?: number;
    rowKey?: (item: T, index: number) => string | number;
    label?: string;
    class?: string;
    style?: string;
    children?: Snippet<[{ item: T; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T = unknown">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessVirtualScroller.css";

  let {
    expression,
    expressionMotion,
    items,
    itemHeight,
    dynamic = false,
    height = "320px",
    overscan = 4,
    rowKey,
    label,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessVirtualScrollerProps<T> = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let top = $state(0);
  let vh = $state(0);
  let viewport = $state<HTMLElement | undefined>();

  // dynamic mode: measured heights by index; offsets[i] = top of row i (prefix sums, rebuilt lazily)
  const heights: number[] = [];
  let bump = $state(0);
  let ro: ResizeObserver | undefined;

  const offsets = $derived.by(() => {
    void bump;
    const n = items.length;
    const out = new Array<number>(n + 1);
    out[0] = 0;
    for (let i = 0; i < n; i++) {
      out[i + 1] = out[i]! + (dynamic ? (heights[i] ?? itemHeight) : itemHeight);
    }
    return out;
  });

  const total = $derived(dynamic ? (offsets[items.length] ?? 0) : items.length * itemHeight);

  function indexAt(y: number): number {
    if (!dynamic) return Math.floor(y / itemHeight);
    let lo = 0;
    let hi = items.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (offsets[mid]! <= y) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }

  const start = $derived(Math.max(0, indexAt(top) - overscan));
  const end = $derived(Math.min(items.length, indexAt(top + vh) + 1 + overscan));
  const slice = $derived(items.slice(start, end));
  const offsetTop = $derived(dynamic ? (offsets[start] ?? 0) : start * itemHeight);
  const mergedStyle = $derived(style ? `--_h:${height};${style}` : `--_h:${height}`);

  export function scrollTo(index: number) {
    viewport?.scrollTo({
      top: dynamic ? offsets[index] : index * itemHeight,
    });
  }

  function onScroll() {
    if (!viewport) return;
    top = viewport.scrollTop;
    vh = viewport.clientHeight;
  }

  function measure(el: Element) {
    const htmlEl = el as HTMLElement;
    const i = Number(htmlEl.dataset.index);
    const h = htmlEl.offsetHeight;
    if (Number.isFinite(i) && h && heights[i] !== h) {
      heights[i] = h;
      bump++;
    }
  }

  function rowAction(el: HTMLElement) {
    if (dynamic) {
      if (ro) ro.observe(el);
      else measure(el);
    }
    return {
      destroy() {
        ro?.unobserve(el);
      },
    };
  }

  $effect(() => {
    if (viewport) onScroll();
  });

  $effect(() => {
    if (!dynamic || typeof ResizeObserver === "undefined" || !viewport) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) measure(entry.target);
    });
    ro = observer;
    viewport.querySelectorAll(".bless-virtual__row").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      if (ro === observer) ro = undefined;
    };
  });

  let prevLen = -1;
  $effect(() => {
    const len = items.length;
    if (prevLen !== -1 && prevLen !== len) {
      heights.length = 0;
      bump++;
    }
    prevLen = len;
  });
</script>

<!-- Only a window of rows exists in the DOM; aria-setsize / aria-posinset on each row tell screen
readers the real length and position ("12 of 10,000"), not the 20 rendered. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
<div
  bind:this={viewport}
  class={["bless-virtual", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  role="list"
  aria-label={label}
  tabindex="0"
  onscroll={onScroll}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-virtual__spacer" style={`height:${total}px`}>
    <div class="bless-virtual__window" style={`transform:translateY(${offsetTop}px)`}>
      {#each slice as item, k (rowKey ? rowKey(item, start + k) : start + k)}
        <div
          use:rowAction
          data-index={start + k}
          class="bless-virtual__row"
          style={dynamic ? undefined : `height:${itemHeight}px`}
          role="listitem"
          aria-setsize={items.length}
          aria-posinset={start + k + 1}
        >
          {@render children?.({ item, index: start + k })}
        </div>
      {/each}
    </div>
  </div>
</div>
