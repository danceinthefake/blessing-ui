<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessHotspot {
    id: string | number;
    x: number;
    y: number;
    label: string;
  }

  export interface BlessHotspotsProps<
    S extends BlessHotspot = BlessHotspot,
  > extends BlessExpressionOptions {
    src?: string;
    alt?: string;
    editable?: boolean;
    placement?: "top" | "bottom" | "left" | "right";
    spots?: S[];
    active?: S["id"] | null;
    onadd?: (spot: S) => void;
    onremove?: (spot: S) => void;
    class?: string;
    children?: Snippet;
    spot?: Snippet<[{ spot: S; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts" generics="S extends BlessHotspot = BlessHotspot">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/components/BlessHotspots.css";

  let {
    expression,
    expressionMotion,
    src,
    alt = "",
    editable = false,
    placement = "top",
    spots = $bindable<S[]>([]),
    active = $bindable<S["id"] | null>(null),
    onadd,
    onremove,
    class: className = "",
    children,
    spot: spotSnippet,
    ...rest
  }: BlessHotspotsProps<S> = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let stage = $state<HTMLElement | undefined>();
  let swallow = false;

  const clamp = (v: number) => Math.min(100, Math.max(0, v));
  const pct = (e: PointerEvent | MouseEvent) => {
    const r = stage!.getBoundingClientRect();
    return {
      x: clamp(((e.clientX - r.left) / r.width) * 100),
      y: clamp(((e.clientY - r.top) / r.height) * 100),
    };
  };

  function patch(i: number, p: Partial<BlessHotspot>) {
    const next = spots.slice() as S[];
    next[i] = { ...next[i]!, ...p };
    spots = next;
  }

  let n = 0;
  function addAt(e: MouseEvent) {
    if (!editable || (e.target as HTMLElement).closest(".bless-hotspots__spot")) return;
    const spot = {
      id: `spot-${Date.now()}-${n++}`,
      ...pct(e),
      label: `Spot ${spots.length + 1}`,
    } as S;
    spots = [...spots, spot];
    active = spot.id;
    onadd?.(spot);
  }

  let drag: { i: number; x: number; y: number; moved: boolean } | null = null;

  function down(i: number, e: PointerEvent) {
    if (!editable || e.button) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag = { i, x: e.clientX, y: e.clientY, moved: false };
  }

  function move(e: PointerEvent) {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
    drag.moved = true;
    patch(drag.i, pct(e));
  }

  function up() {
    swallow = !!drag?.moved;
    drag = null;
  }

  function eat(e: MouseEvent) {
    if (!swallow) return;
    swallow = false;
    e.stopPropagation();
  }

  function onKey(i: number, e: KeyboardEvent) {
    if (!editable) return;
    const s = e.shiftKey ? 5 : 1;
    const d: Record<string, [number, number]> = {
      ArrowLeft: [-s, 0],
      ArrowRight: [s, 0],
      ArrowUp: [0, -s],
      ArrowDown: [0, s],
    };
    const spot = spots[i]!;
    if (d[e.key]) {
      e.preventDefault();
      patch(i, { x: clamp(spot.x + d[e.key]![0]), y: clamp(spot.y + d[e.key]![1]) });
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      spots = spots.filter((_, j) => j !== i);
      if (active === spot.id) active = null;
      onremove?.(spot);
    }
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
  bind:this={stage}
  class={["bless-hotspots", editable ? "bless-hotspots--edit" : "", className]
    .filter(Boolean)
    .join(" ")}
  onclick={addAt}
  {...rest}
  {...expressionFrame()}
>
  {#if children}
    {@render children()}
  {:else if src}
    <img {src} {alt} class="bless-hotspots__img" draggable="false" />
  {/if}
  {#each spots as s, i (s.id)}
    <span class="bless-hotspots__spot" style:left={`${s.x}%`} style:top={`${s.y}%`} onclick={eat}>
      <BlessPopover
        arrow
        {placement}
        open={active === s.id}
        onchange={(o) => (active = o ? s.id : active === s.id ? null : active)}
      >
        {#snippet anchor()}
          <button
            type="button"
            class={["bless-hotspots__pin", active === s.id ? "bless-hotspots__pin--on" : ""]
              .filter(Boolean)
              .join(" ")}
            aria-label={`${i + 1}. ${s.label}`}
            aria-keyshortcuts={editable ? "Delete" : undefined}
            onpointerdown={(e) => down(i, e)}
            onpointermove={move}
            onpointerup={up}
            onpointercancel={up}
            onkeydown={(e) => onKey(i, e)}
          >
            {i + 1}
          </button>
        {/snippet}
        {#if spotSnippet}
          {@render spotSnippet({ spot: s, index: i })}
        {:else}
          {s.label}
        {/if}
      </BlessPopover>
    </span>
  {/each}
</div>
