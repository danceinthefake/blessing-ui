<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMasonryProps<T = unknown> extends BlessExpressionOptions {
    items: T[];
    rowKey?: (item: T, index: number) => string | number;
    columns?: number;
    minWidth?: number;
    gap?: number;
    label?: string;
    class?: string;
    children?: Snippet<[{ item: T; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="T = unknown">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import "@blessing-ui/core/styles/components/BlessMasonry.css";

  let {
    expression,
    expressionMotion,
    items,
    rowKey,
    columns,
    minWidth = 240,
    gap = 16,
    label,
    class: className = "",
    children,
    ...rest
  }: BlessMasonryProps<T> = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();
  let cells: HTMLElement[] = $state([]);
  let ready = $state(false);
  let colWidth = $state(0);
  let pos = $state<{ left: number; top: number }[]>([]);
  let height = $state(0);
  let rtl = $state(false);
  let animate = $state(false);

  let ro: ResizeObserver | undefined;
  let seen = new Set<Element>();
  let laidWidth = -1;

  function cellAt(node: HTMLElement, i: number) {
    cells[i] = node;
    if (ro && !seen.has(node)) (ro.observe(node), seen.add(node));
    return {
      update(ni: number) {
        cells[ni] = node;
      },
      destroy() {
        ro?.unobserve(node);
        seen.delete(node);
      },
    };
  }

  function place() {
    const el = root;
    if (!el || !colWidth) return;
    rtl = getComputedStyle(el).direction === "rtl";
    const W = el.clientWidth;
    const n = Math.max(1, Math.round((W + gap) / (colWidth + gap)));
    const tops = Array<number>(n).fill(0);
    pos = items.map((_, i) => {
      const c = tops.indexOf(Math.min(...tops));
      const at = { left: c * (colWidth + gap), top: tops[c]! };
      tops[c] = at.top + (cells[i]?.offsetHeight ?? 0) + gap;
      return at;
    });
    height = Math.max(0, Math.max(...tops) - gap);
    ready = true;
    const host = el;
    requestAnimationFrame(() => {
      animate = true;
      if (!host.isConnected) return;
      const top = host.getBoundingClientRect().top;
      let maxBottom = 0;
      for (const c of cells) {
        if (!c) continue;
        maxBottom = Math.max(maxBottom, c.getBoundingClientRect().bottom - top);
      }
      if (maxBottom > height + 1) height = Math.ceil(maxBottom);
    });
  }

  function size() {
    const el = root;
    if (!el) return;
    const W = el.clientWidth;
    laidWidth = W;
    const n = columns ?? Math.max(1, Math.floor((W + gap) / (minWidth + gap)));
    colWidth = (W - gap * (n - 1)) / n;
    tick().then(place);
  }

  function watchCells() {
    if (!ro) return;
    for (const c of cells) if (c && !seen.has(c)) (ro.observe(c), seen.add(c));
  }

  $effect(() => {
    if (typeof ResizeObserver === "undefined" || !root) return;
    const observer = new ResizeObserver((entries) => {
      if (entries.some((e) => e.target === root)) {
        const w = root?.clientWidth ?? 0;
        if (w === laidWidth) return;
        size();
      } else place();
    });
    ro = observer;
    observer.observe(root);
    size();
    tick().then(watchCells);
    return () => observer.disconnect();
  });

  $effect(() => {
    void items;
    void columns;
    void minWidth;
    void gap;
    cells.length = items.length;
    seen = new Set([...seen].filter((e) => e.isConnected));
    tick().then(() => {
      watchCells();
      size();
    });
  });
</script>

<div
  bind:this={root}
  class={[
    "bless-masonry",
    ready ? "bless-masonry--ready" : "",
    animate ? "bless-masonry--animate" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  role="list"
  aria-label={label}
  style={ready ? `height: ${height}px` : `--bless-masonry-gap: ${gap}px`}
  {...rest}
  {...expressionFrame()}
>
  {#each items as item, i (rowKey ? rowKey(item, i) : i)}
    <div
      use:cellAt={i}
      class="bless-masonry__cell"
      role="listitem"
      style={colWidth
        ? `width: ${colWidth}px;${
            ready
              ? `transform: translate(${(rtl ? -1 : 1) * (pos[i]?.left ?? 0)}px, ${pos[i]?.top ?? 0}px)`
              : ""
          }`
        : undefined}
    >
      {#if children}
        {@render children({ item, index: i })}
      {:else}
        {String(item)}
      {/if}
    </div>
  {/each}
</div>
