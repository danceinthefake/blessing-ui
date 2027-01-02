<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessResizableProps extends BlessExpressionOptions {
    direction?: "horizontal" | "vertical";
    /** first pane size in % */
    min?: number;
    max?: number;
    step?: number;
    /** the name of the divider; without it, the name comes from the label pack */
    label?: string;
    /** first pane size in % */
    value?: number;
    onchange?: (value: number) => void;
    class?: string;
    style?: string;
    a?: Snippet;
    b?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessResizable.css";

  let {
    expression,
    expressionMotion,
    direction = "horizontal",
    min = 10,
    max = 90,
    step = 2,
    label,
    value = $bindable(50),
    onchange,
    class: className = "",
    style = "",
    a,
    b,
    ...rest
  }: BlessResizableProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessResizable");
  const name = $derived(label ?? (pack() as { resize?: string }).resize ?? "Resize");

  let root = $state<HTMLElement | undefined>();
  let dragging = $state(false);

  const horizontal = $derived(direction === "horizontal");
  const mergedStyle = $derived(style ? `--_a:${value}%;${style}` : `--_a:${value}%`);

  function clamp(v: number) {
    return Math.min(max, Math.max(min, v));
  }

  function setSize(next: number) {
    value = next;
    onchange?.(next);
  }

  function handleDown(e: PointerEvent) {
    dragging = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function handleMove(e: PointerEvent) {
    if (!dragging || !root) return;
    const r = root.getBoundingClientRect();
    // the first pane sits at the inline start: the right edge in right-to-left pages
    const rtl = getComputedStyle(root).direction === "rtl";
    const pct = horizontal
      ? ((rtl ? r.right - e.clientX : e.clientX - r.left) / r.width) * 100
      : ((e.clientY - r.top) / r.height) * 100;
    setSize(clamp(Math.round(pct * 10) / 10));
  }

  function handleUp() {
    dragging = false;
  }

  function handleKey(e: KeyboardEvent) {
    const dec = horizontal ? "ArrowLeft" : "ArrowUp";
    const inc = horizontal ? "ArrowRight" : "ArrowDown";
    const key = logicalKey(e);
    if (key === dec) setSize(clamp(value - step));
    else if (key === inc) setSize(clamp(value + step));
    else if (e.key === "Home") setSize(min);
    else if (e.key === "End") setSize(max);
    else if (e.key === "Enter") setSize(clamp(50));
    else return;
    e.preventDefault();
  }
</script>

<div
  bind:this={root}
  class={[
    "bless-resizable",
    `bless-resizable--${direction}`,
    dragging ? "bless-resizable--dragging" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-resizable__pane bless-resizable__pane--a">{@render a?.()}</div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (a focusable separator is a widget in ARIA; arrow keys resize the panes) -->
  <div
    class="bless-resizable__handle"
    role="separator"
    aria-orientation={horizontal ? "vertical" : "horizontal"}
    aria-valuenow={Math.round(value)}
    aria-valuemin={min}
    aria-valuemax={max}
    aria-label={name}
    tabindex="0"
    onpointerdown={handleDown}
    onpointermove={handleMove}
    onpointerup={handleUp}
    onpointercancel={handleUp}
    onkeydown={handleKey}
    ondblclick={() => setSize(clamp(50))}
  >
    <span class="bless-resizable__grip" aria-hidden="true"></span>
  </div>
  <div class="bless-resizable__pane bless-resizable__pane--b">{@render b?.()}</div>
</div>
