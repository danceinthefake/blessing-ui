<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { CanvasView } from "@blessing-ui/core/utils/canvasView";
  export type { CanvasView } from "@blessing-ui/core/utils/canvasView";
  export { blessCanvasKey, type BlessCanvasContext } from "./canvas";

  export interface BlessInfiniteCanvasLabels {
    zoomIn: string;
    zoomOut: string;
    reset: string;
    zoom: (percent: number) => string;
    hint: string;
  }

  export interface BlessInfiniteCanvasProps extends BlessExpressionOptions {
    view?: CanvasView;
    minZoom?: number;
    maxZoom?: number;
    /** draw a dot grid that moves and scales with the view */
    grid?: boolean;
    /** the + / − / fit buttons in the corner */
    controls?: boolean;
    /** turn the plain mouse wheel into zoom (otherwise it pans, and Ctrl+wheel or a pinch zooms) */
    wheelZoom?: boolean;
    label?: string;
    labels?: Partial<BlessInfiniteCanvasLabels>;
    class?: string;
    style?: string;
    onchange?: (view: CanvasView) => void;
    children?: Snippet<[{ view: CanvasView; zoom: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { setContext } from "svelte";
  import {
    clampZoom,
    fitRect,
    toWorld as worldAt,
    zoomAt,
  } from "@blessing-ui/core/utils/canvasView";
  import { blessCanvasKey, type BlessCanvasContext } from "./canvas";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessInfiniteCanvas.css";

  let {
    expression,
    expressionMotion,
    view = $bindable<CanvasView>({ x: 0, y: 0, zoom: 1 }),
    minZoom = 0.25,
    maxZoom = 4,
    grid = true,
    controls = true,
    wheelZoom = false,
    label = "Canvas",
    labels,
    class: className = "",
    style: styleAttr = "",
    onchange,
    children,
    ...rest
  }: BlessInfiniteCanvasProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessInfiniteCanvas");
  const text = $derived<BlessInfiniteCanvasLabels>({
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Reset view",
    zoom: (p: number) => `Zoom ${p}%`,
    hint: "Arrow keys pan, plus and minus zoom, 0 resets.",
    ...(pack() as Partial<BlessInfiniteCanvasLabels>),
    ...labels,
  });

  let root = $state<HTMLElement | undefined>();
  let live = $state("");
  let panning = $state(false);
  const hintId = $props.id();
  const hint = `${hintId}-hint`;
  const percent = $derived(Math.round(view.zoom * 100));

  const pointers = new Map<number, { x: number; y: number }>();
  let pinch = 0;

  setContext<BlessCanvasContext>(blessCanvasKey, {
    get view() {
      return view;
    },
    toWorld,
  });

  export function zoomBy(factor: number, at?: { x: number; y: number }) {
    const r = root?.getBoundingClientRect();
    const p = at ?? { x: (r?.width ?? 0) / 2, y: (r?.height ?? 0) / 2 };
    setView(zoomAt(view, factor, p.x, p.y, minZoom, maxZoom), true);
  }

  export function reset() {
    setView({ x: 0, y: 0, zoom: 1 }, true);
  }

  /** show a world rectangle, centred and as large as fits */
  export function fit(rect: { x: number; y: number; width: number; height: number }, pad = 32) {
    const r = root?.getBoundingClientRect();
    if (r) setView(fitRect(rect, r.width, r.height, minZoom, maxZoom, pad), true);
  }

  /** put a world point in the middle of the viewport */
  export function centerOn(x: number, y: number) {
    const r = root?.getBoundingClientRect();
    if (r) {
      setView({
        zoom: view.zoom,
        x: r.width / 2 - x * view.zoom,
        y: r.height / 2 - y * view.zoom,
      });
    }
  }

  export function toWorld(cx: number, cy: number) {
    const p = local(cx, cy);
    return worldAt(view, p.x, p.y);
  }

  function local(cx: number, cy: number) {
    const r = root?.getBoundingClientRect();
    return { x: cx - (r?.left ?? 0), y: cy - (r?.top ?? 0) };
  }

  function setView(v: CanvasView, say = false) {
    view = v;
    onchange?.(v);
    if (say) live = text.zoom(Math.round(v.zoom * 100));
  }

  function gap() {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a!.x - b!.x, a!.y - b!.y);
  }

  function down(e: PointerEvent) {
    // the background only: whatever sits on the canvas keeps its own pointer behaviour
    const onBg = e.target === root || (e.target as HTMLElement).closest?.("[data-canvas-bg]");
    if (!onBg && e.button !== 1) return;
    if (e.button > 1) return;
    root?.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    pinch = pointers.size === 2 ? gap() : 0;
    panning = true;
    if (e.button === 1) e.preventDefault();
  }

  function move(e: PointerEvent) {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const next = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, next);
    if (pointers.size === 2) {
      const g = gap();
      const [a, b] = [...pointers.values()];
      const mid = local((a!.x + b!.x) / 2, (a!.y + b!.y) / 2);
      const v = pinch ? zoomAt(view, g / pinch, mid.x, mid.y, minZoom, maxZoom) : view;
      pinch = g;
      // the midpoint's own drift pans too
      setView({ ...v, x: v.x + (next.x - prev.x) / 2, y: v.y + (next.y - prev.y) / 2 });
    } else {
      setView({
        ...view,
        x: view.x + next.x - prev.x,
        y: view.y + next.y - prev.y,
      });
    }
  }

  function up(e: PointerEvent) {
    pointers.delete(e.pointerId);
    pinch = 0;
    if (!pointers.size) panning = false;
  }

  function wheel(e: WheelEvent) {
    e.preventDefault();
    if (e.ctrlKey || e.metaKey || wheelZoom) {
      zoomBy(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), local(e.clientX, e.clientY));
    } else {
      setView({ ...view, x: view.x - e.deltaX, y: view.y - e.deltaY });
    }
  }

  function key(e: KeyboardEvent) {
    if (e.target !== root) return; // arrow keys inside a node belong to the node
    const s = e.shiftKey ? 160 : 40;
    const k = e.key;
    if (k === "ArrowLeft") setView({ ...view, x: view.x + s });
    else if (k === "ArrowRight") setView({ ...view, x: view.x - s });
    else if (k === "ArrowUp") setView({ ...view, y: view.y + s });
    else if (k === "ArrowDown") setView({ ...view, y: view.y - s });
    else if (k === "+" || k === "=") zoomBy(1.25);
    else if (k === "-" || k === "_") zoomBy(0.8);
    else if (k === "0" || k === "Home") reset();
    else return;
    e.preventDefault();
  }

  const layerStyle = $derived(
    `transform:translate(${view.x}px, ${view.y}px) scale(${clampZoom(view.zoom, minZoom, maxZoom)})`,
  );
  const rootStyle = $derived.by(() => {
    const parts: string[] = [];
    if (grid) {
      const size = 24 * view.zoom;
      parts.push(
        `background-size:${size}px ${size}px`,
        `background-position:${view.x}px ${view.y}px`,
      );
    }
    if (styleAttr) parts.push(styleAttr);
    return parts.join(";") || undefined;
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  bind:this={root}
  class={[
    "bless-canvas",
    grid ? "bless-canvas--grid" : "",
    panning ? "bless-canvas--pan" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={rootStyle}
  role="group"
  aria-roledescription="canvas"
  aria-label={label}
  aria-describedby={hint}
  tabindex="0"
  onpointerdown={down}
  onpointermove={move}
  onpointerup={up}
  onpointercancel={up}
  onwheel={wheel}
  onkeydown={key}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-canvas__layer" style={layerStyle}>
    {@render children?.({ view, zoom: view.zoom })}
  </div>
  {#if controls}
    <!-- svelte-ignore a11y_no_static_element_interactions (it only stops a pan from starting under the zoom buttons) -->
    <div class="bless-canvas__controls" onpointerdown={(e) => e.stopPropagation()}>
      <BlessButton
        size="sm"
        variant="outline"
        aria-label={text.zoomOut}
        onclick={() => zoomBy(0.8)}
      >
        −
      </BlessButton>
      <BlessButton
        size="sm"
        variant="outline"
        aria-label={`${percent}%, ${text.reset}`}
        onclick={reset}
      >
        {percent}%
      </BlessButton>
      <BlessButton
        size="sm"
        variant="outline"
        aria-label={text.zoomIn}
        onclick={() => zoomBy(1.25)}
      >
        +
      </BlessButton>
    </div>
  {/if}
  <span id={hint} hidden>{text.hint}</span>
  <span class="bless-canvas__live bless-sr" aria-live="polite">{live}</span>
</div>
