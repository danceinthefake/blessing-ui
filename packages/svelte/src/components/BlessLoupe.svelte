<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLoupeProps extends BlessExpressionOptions {
    src: string;
    alt: string;
    /** a larger version of the same picture for the lens; defaults to `src` */
    zoomSrc?: string;
    /** magnification */
    zoom?: number;
    /** side of the square lens, in px */
    size?: number;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessLoupe.css";

  let {
    expression,
    expressionMotion,
    src,
    alt,
    zoomSrc,
    zoom = 2.5,
    size = 140,
    class: className = "",
    ...rest
  }: BlessLoupeProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();
  /** the point under the finger / pointer, in px from the picture's top-left; null = lens hidden */
  let at = $state<{ x: number; y: number } | null>(null);
  let box = $state({ w: 1, h: 1 });
  let touching = $state(false);
  /** where a key-driven lens sits, as fractions, so it survives a resize */
  let key = $state({ x: 0.5, y: 0.5 });

  function place(x: number, y: number) {
    if (!root) return;
    const r = root.getBoundingClientRect();
    box = { w: r.width, h: r.height };
    at = {
      x: Math.min(r.width, Math.max(0, x - r.left)),
      y: Math.min(r.height, Math.max(0, y - r.top)),
    };
  }

  function onMove(e: PointerEvent) {
    touching = e.pointerType === "touch" || e.pointerType === "pen";
    place(e.clientX, e.clientY);
  }

  function hide() {
    at = null;
  }

  function showKey() {
    if (!root) return;
    const r = root.getBoundingClientRect();
    place(r.left + key.x * r.width, r.top + key.y * r.height);
  }

  function onKey(e: KeyboardEvent) {
    const s = e.shiftKey ? 0.2 : 0.05;
    const d: Record<string, [number, number]> = {
      ArrowLeft: [-s, 0],
      ArrowRight: [s, 0],
      ArrowUp: [0, -s],
      ArrowDown: [0, s],
    };
    if (e.key === "Escape") {
      hide();
      return;
    }
    const delta = d[e.key];
    if (!delta) return;
    e.preventDefault();
    touching = false;
    key = {
      x: Math.min(1, Math.max(0, key.x + delta[0])),
      y: Math.min(1, Math.max(0, key.y + delta[1])),
    };
    showKey();
  }

  const lens = $derived.by(() => {
    const p = at;
    if (!p) return undefined;
    const side = Math.min(size, box.w);
    const left = Math.max(0, Math.min(p.x - side / 2, box.w - side));
    // a finger would cover the spot it points at: lift the lens above it
    const lift = touching ? side / 2 + 28 : 0;
    return [
      `width:${side}px`,
      `height:${side}px`,
      `left:${left}px`,
      `top:${p.y - side / 2 - lift}px`,
      `background-image:url(${zoomSrc ?? src})`,
      `background-size:${box.w * zoom}px ${box.h * zoom}px`,
      `background-position:${side / 2 - p.x * zoom}px ${side / 2 - p.y * zoom}px`,
    ].join(";");
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_static_element_interactions -->
<div
  bind:this={root}
  class={["bless-loupe", className].filter(Boolean).join(" ")}
  tabindex={0}
  onpointerenter={onMove}
  onpointermove={onMove}
  onpointerleave={hide}
  onpointercancel={hide}
  onpointerup={() => {
    if (touching) hide();
  }}
  onfocus={showKey}
  onblur={hide}
  onkeydown={onKey}
  {...rest}
  {...expressionFrame()}
>
  <img {src} {alt} class="bless-loupe__img" draggable="false" />
  {#if lens}
    <span class="bless-loupe__lens" style={lens} aria-hidden="true"></span>
  {/if}
</div>
