<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCropRect {
    /** pixels of the full-size image after `rotation` has been applied */
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: 0 | 90 | 180 | 270;
  }

  export interface BlessCropperLabels {
    size: (width: number, height: number, x: number, y: number) => string;
    hint: string;
    rotateLeft: string;
    rotateRight: string;
    loadError: string;
  }

  export interface BlessCropperProps extends BlessExpressionOptions {
    src: string;
    value?: BlessCropRect | null;
    /** width / height of the result, e.g. `1` or `16 / 9`; leave out to crop freely */
    aspect?: number;
    /** `anonymous` lets `toBlob` read images from another origin that sends CORS headers */
    crossorigin?: "anonymous" | "use-credentials";
    /** show the rotate buttons */
    controls?: boolean;
    label?: string;
    /** the crop readout said after a keystroke, the hint under the image and the rotate buttons */
    labels?: Partial<BlessCropperLabels>;
    onready?: () => void;
    onerror?: () => void;
    onchange?: (rect: BlessCropRect) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import {
    initialBox,
    moveBox,
    resizeBox,
    scaleBox,
    type CropBox,
  } from "@blessing-ui/core/utils/cropBox";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessCropper.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    src,
    value = $bindable<BlessCropRect | null>(null),
    aspect,
    crossorigin = "anonymous",
    controls = true,
    label = "Crop area",
    labels,
    onready,
    onerror,
    onchange,
    class: className = "",
    ...rest
  }: BlessCropperProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCropper");
  const text = $derived<BlessCropperLabels>({
    size: (w: number, h: number, x: number, y: number) => `${w} by ${h} pixels, from ${x}, ${y}`,
    hint: "arrows move, + − resize",
    rotateLeft: "Rotate left",
    rotateRight: "Rotate right",
    loadError: "The image could not be loaded.",
    ...(pack() as Partial<BlessCropperLabels>),
    ...labels,
  });

  const id = $props.id();
  let stage = $state<HTMLElement | undefined>(undefined);
  let canvas = $state<HTMLCanvasElement | undefined>(undefined);
  let img = $state<HTMLImageElement | null>(null);
  let failed = $state(false);
  let rot = $state<0 | 90 | 180 | 270>(0);
  let box = $state<CropBox>({ l: 0, t: 0, r: 1, b: 1 });
  let live = $state("");

  const dims = $derived.by(() => {
    const i = img;
    if (!i) return { w: 0, h: 0 };
    return rot % 180
      ? { w: i.naturalHeight, h: i.naturalWidth }
      : { w: i.naturalWidth, h: i.naturalHeight };
  });

  /** the aspect in fractions of the displayed image; 0 = free */
  const ratio = $derived(aspect && dims.w ? (aspect * dims.h) / dims.w : 0);

  const rect = $derived.by<BlessCropRect | null>(() => {
    const { w, h } = dims;
    if (!w) return null;
    const b = box;
    return {
      x: Math.round(b.l * w),
      y: Math.round(b.t * h),
      width: Math.round((b.r - b.l) * w),
      height: Math.round((b.b - b.t) * h),
      rotation: rot,
    };
  });

  const handles = $derived(
    ratio ? ["nw", "ne", "se", "sw"] : ["nw", "n", "ne", "e", "se", "s", "sw", "w"],
  );

  const frameStyle = $derived(
    `left:${box.l * 100}%;top:${box.t * 100}%;width:${(box.r - box.l) * 100}%;height:${(box.b - box.t) * 100}%`,
  );

  /** The cropped pixels at full resolution (or at most `maxWidth` wide). */
  export function toBlob(
    o: { type?: string; quality?: number; maxWidth?: number } = {},
  ): Promise<Blob | null> {
    const r = rect;
    if (!r || !img || typeof document === "undefined") return Promise.resolve(null);
    const full = document.createElement("canvas");
    paint(full, 1);
    const k = o.maxWidth && r.width > o.maxWidth ? o.maxWidth / r.width : 1;
    const out = document.createElement("canvas");
    out.width = Math.max(1, Math.round(r.width * k));
    out.height = Math.max(1, Math.round(r.height * k));
    out.getContext("2d")?.drawImage(full, r.x, r.y, r.width, r.height, 0, 0, out.width, out.height);
    return new Promise((res) => out.toBlob(res, o.type ?? "image/png", o.quality));
  }

  export function rotate(d: 90 | -90) {
    rot = ((rot + d + 360) % 360) as 0 | 90 | 180 | 270;
  }

  export function reset() {
    box = initialBox(ratio);
  }

  function paint(c: HTMLCanvasElement, scale: number) {
    const i = img;
    const ctx = c.getContext("2d");
    if (!i || !ctx) return;
    c.width = Math.max(1, Math.round(dims.w * scale));
    c.height = Math.max(1, Math.round(dims.h * scale));
    ctx.translate(c.width / 2, c.height / 2);
    ctx.rotate((rot * Math.PI) / 180);
    ctx.drawImage(
      i,
      (-i.naturalWidth * scale) / 2,
      (-i.naturalHeight * scale) / 2,
      i.naturalWidth * scale,
      i.naturalHeight * scale,
    );
  }

  $effect(() => {
    const r = rect;
    if (r) {
      value = r;
      onchange?.(r);
    }
  });

  $effect(() => {
    const currentImg = img;
    const currentRot = rot;
    const c = canvas;
    if (!currentImg || !c) return;
    void currentRot;
    const d = dims;
    paint(c, Math.min(1, 1024 / Math.max(d.w, d.h)));
  });

  $effect(() => {
    void img;
    void rot;
    void aspect;
    box = initialBox(untrack(() => ratio));
  });

  $effect(() => {
    const currentSrc = src;
    const currentCrossOrigin = crossorigin;
    img = null;
    failed = false;
    if (typeof Image === "undefined") return;
    let active = true;
    const i = new Image();
    i.crossOrigin = currentCrossOrigin ?? null;
    i.onload = () => {
      if (!active) return;
      img = i;
      onready?.();
    };
    i.onerror = () => {
      if (!active) return;
      failed = true;
      onerror?.();
    };
    i.src = currentSrc;
    return () => {
      active = false;
    };
  });

  let act: { h: string | null; box: CropBox; x: number; y: number } | null = null;

  function at(e: PointerEvent) {
    const r = stage!.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
  }

  function down(h: string | null, e: PointerEvent) {
    if (e.button) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    e.stopPropagation();
    act = { h, box, ...at(e) };
  }

  function move(e: PointerEvent) {
    if (!act) return;
    const p = at(e);
    box = act.h
      ? resizeBox(act.box, act.h, p.x, p.y, ratio)
      : moveBox(act.box, p.x - act.x, p.y - act.y);
  }

  function up() {
    act = null;
  }

  function onKey(e: KeyboardEvent) {
    const s = e.shiftKey ? 0.1 : 0.01;
    const d: Record<string, [number, number]> = {
      ArrowLeft: [-s, 0],
      ArrowRight: [s, 0],
      ArrowUp: [0, -s],
      ArrowDown: [0, s],
    };
    if (d[e.key]) box = moveBox(box, ...d[e.key]!);
    else if (e.key === "+" || e.key === "=") box = scaleBox(box, s * 2);
    else if (e.key === "-" || e.key === "_") box = scaleBox(box, -s * 2);
    else return;
    e.preventDefault();
    const r = rect!;
    live = text.size(r.width, r.height, r.x, r.y);
  }
</script>

<div
  class={["bless-cropper", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if failed}
    <p class="bless-cropper__error" role="alert">{text.loadError}</p>
  {:else}
    <div bind:this={stage} class="bless-cropper__stage" aria-busy={!img}>
      <canvas bind:this={canvas} class="bless-cropper__canvas" aria-hidden="true"></canvas>
      {#if img}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
        <div
          class="bless-cropper__frame"
          tabindex="0"
          role="group"
          aria-label={label}
          aria-describedby={`${id}-hint`}
          style={frameStyle}
          onpointerdown={(e) => down(null, e)}
          onpointermove={move}
          onpointerup={up}
          onpointercancel={up}
          onkeydown={onKey}
        >
          {#each handles as h (h)}
            <span
              class={`bless-cropper__handle bless-cropper__handle--${h}`}
              aria-hidden="true"
              onpointerdown={(e) => down(h, e)}
              onpointermove={move}
              onpointerup={up}
              onpointercancel={up}
            ></span>
          {/each}
        </div>
      {/if}
    </div>
  {/if}
  {#if img}
    <div class="bless-cropper__foot">
      <span id={`${id}-hint`} class="bless-cropper__readout">
        {rect?.width} × {rect?.height} px · {text.hint}
      </span>
      {#if controls}
        <span class="bless-cropper__controls">
          <BlessButton
            size="sm"
            variant="ghost"
            aria-label={text.rotateLeft}
            onclick={() => rotate(-90)}
          >
            <BlessIcon name="rotate-ccw" size="sm" />
          </BlessButton>
          <BlessButton
            size="sm"
            variant="ghost"
            aria-label={text.rotateRight}
            onclick={() => rotate(90)}
          >
            <BlessIcon name="rotate-cw" size="sm" />
          </BlessButton>
        </span>
      {/if}
    </div>
  {/if}
  <span class="bless-cropper__live bless-sr" aria-live="polite">{live}</span>
</div>
