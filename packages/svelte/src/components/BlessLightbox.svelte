<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLightboxItem {
    src: string;
    thumb?: string;
    alt?: string;
    caption?: string;
  }

  export interface BlessLightboxLabels {
    prev: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
    image: (n: number, of: number) => string;
  }

  export interface BlessLightboxProps extends BlessExpressionOptions {
    items: BlessLightboxItem[];
    index?: number;
    loop?: boolean;
    zoom?: number;
    labels?: Partial<BlessLightboxLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import BlessModal from "./BlessModal.svelte";
  import "@blessing-ui/core/styles/components/BlessLightbox.css";

  let {
    expression,
    expressionMotion,
    items,
    index = $bindable(-1),
    loop = true,
    zoom = 2,
    labels,
    class: className = "",
    ...rest
  }: BlessLightboxProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLightbox");
  const text = $derived<BlessLightboxLabels>({
    prev: "Previous",
    next: "Next",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    image: (n: number, of: number) => `Image ${n} of ${of}`,
    ...(pack() as Partial<BlessLightboxLabels>),
    ...labels,
  });

  let open = $state(false);
  let zoomed = $state(false);
  let pan = $state({ x: 0, y: 0 });
  let down: { x: number; y: number; pan: { x: number; y: number } } | undefined;

  const current = $derived(items[index]);
  const hasPrev = $derived(loop || index > 0);
  const hasNext = $derived(loop || index < items.length - 1);

  function nameOf(item: BlessLightboxItem, i: number) {
    return item.alt || item.caption || text.image(i + 1, items.length);
  }

  function unzoom() {
    zoomed = false;
    pan = { x: 0, y: 0 };
  }

  $effect(() => {
    open = index >= 0;
  });

  $effect(() => {
    if (!open) index = -1;
  });

  $effect(() => {
    void index;
    unzoom();
  });

  function step(d: 1 | -1) {
    const n = items.length;
    if (!n || (d < 0 ? !hasPrev : !hasNext)) return;
    index = (index + d + n) % n;
  }

  function onKey(e: KeyboardEvent) {
    if (!open) return;
    const k = logicalKey(e);
    if (k === "ArrowRight") step(1);
    else if (k === "ArrowLeft") step(-1);
    else return;
    e.preventDefault();
  }

  function onDown(e: PointerEvent) {
    if (e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY, pan: { ...pan } };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  function onMove(e: PointerEvent) {
    if (!down || !zoomed) return;
    pan = { x: down.pan.x + e.clientX - down.x, y: down.pan.y + e.clientY - down.y };
  }

  function onUp(e: PointerEvent) {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    down = undefined;
    if (zoomed || Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    const rtl = getComputedStyle(e.currentTarget as HTMLElement).direction === "rtl";
    step(dx < 0 !== rtl ? 1 : -1);
  }

  function toggleZoom() {
    if (zoomed) unzoom();
    else zoomed = true;
  }
</script>

<div class="bless-lightbox__root" onkeydown={onKey} {...rest} {...expressionFrame()}>
  <BlessModal
    bind:open
    size="lg"
    class={["bless-lightbox", className].filter(Boolean).join(" ")}
    aria-label={current ? nameOf(current, index) : undefined}
  >
    {#if current}
      <div class="bless-lightbox__viewer">
        <figure class="bless-lightbox__figure">
          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div
            class={["bless-lightbox__stage", zoomed ? "bless-lightbox__stage--zoomed" : ""]
              .filter(Boolean)
              .join(" ")}
            onpointerdown={onDown}
            onpointermove={onMove}
            onpointerup={onUp}
            onpointercancel={onUp}
            ondblclick={toggleZoom}
          >
            <img
              src={current.src}
              alt={current.alt ?? ""}
              class="bless-lightbox__image"
              draggable="false"
              style={zoomed
                ? `transform: translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
                : undefined}
            />
          </div>
          {#if current.caption}
            <figcaption class="bless-lightbox__caption">{current.caption}</figcaption>
          {/if}
        </figure>
        {#if items.length > 1}
          <button
            type="button"
            class="bless-lightbox__nav bless-lightbox__nav--prev"
            aria-label={text.prev}
            aria-disabled={!hasPrev || undefined}
            onclick={() => step(-1)}
          >
            <BlessIcon name="chevron-left" size="md" />
          </button>
          <button
            type="button"
            class="bless-lightbox__nav bless-lightbox__nav--next"
            aria-label={text.next}
            aria-disabled={!hasNext || undefined}
            onclick={() => step(1)}
          >
            <BlessIcon name="chevron-right" size="md" />
          </button>
        {/if}
        <div class="bless-lightbox__bar">
          <button
            type="button"
            class="bless-lightbox__zoom"
            aria-pressed={zoomed}
            aria-label={zoomed ? text.zoomOut : text.zoomIn}
            onclick={toggleZoom}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.5" />
              <path
                d={zoomed ? "M5 7h4M10.5 10.5 14 14" : "M5 7h4M7 5v4M10.5 10.5 14 14"}
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>
          <span class="bless-lightbox__count" aria-live="polite">{index + 1} / {items.length}</span>
        </div>
      </div>
    {/if}
  </BlessModal>
</div>
