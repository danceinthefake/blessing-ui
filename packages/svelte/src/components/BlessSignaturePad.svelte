<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessSignaturePadLabels {
    clear: string;
  }

  export interface BlessSignaturePadProps extends BlessExpressionOptions {
    height?: number;
    lineWidth?: number;
    color?: string;
    label?: string;
    /** shown under an empty pad */
    hint?: string;
    disabled?: boolean;
    /** export format */
    type?: "image/png" | "image/jpeg" | "image/webp";
    labels?: Partial<BlessSignaturePadLabels>;
    /** data URL of the drawing; empty when blank */
    value?: string;
    class?: string;
    onend?: (dataUrl: string) => void;
    actions?: Snippet<[{ clear: () => void; empty: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessSignaturePad.css";

  let {
    expression,
    expressionMotion,
    height = 160,
    lineWidth = 2,
    color,
    label = "Signature",
    hint = "Sign above",
    disabled = false,
    type = "image/png",
    labels,
    value = $bindable(""),
    class: className = "",
    onend,
    actions,
    ...rest
  }: BlessSignaturePadProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSignaturePad");
  const text = $derived<BlessSignaturePadLabels>({
    clear: "Clear",
    ...(pack() as Partial<BlessSignaturePadLabels>),
    ...labels,
  });

  let canvas = $state<HTMLCanvasElement | undefined>();
  let empty = $state(true);
  let ctx: CanvasRenderingContext2D | null = null;
  let drawing = false;

  function fit() {
    const c = canvas;
    if (!c || typeof window === "undefined") return;
    const dpr = window.devicePixelRatio || 1;
    const w = c.clientWidth;
    c.width = w * dpr;
    c.height = height * dpr;
    ctx = c.getContext("2d");
    ctx!.scale(dpr, dpr);
    ctx!.lineCap = ctx!.lineJoin = "round";
    if (value) {
      const img = new Image();
      img.onload = () => ctx?.drawImage(img, 0, 0, w, height);
      img.src = value;
    }
  }

  const pos = (e: PointerEvent) => {
    const r = canvas!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  function down(e: PointerEvent) {
    if (disabled || !ctx) return;
    canvas!.setPointerCapture(e.pointerId);
    drawing = true;
    ctx.strokeStyle = color || getComputedStyle(canvas!).color;
    ctx.lineWidth = lineWidth;
    ctx.beginPath();
    ctx.moveTo(...pos(e));
  }

  function move(e: PointerEvent) {
    if (!drawing || !ctx) return;
    ctx.lineTo(...pos(e));
    ctx.stroke();
    empty = false;
  }

  function up() {
    if (!drawing) return;
    drawing = false;
    const url = empty ? "" : canvas!.toDataURL(type);
    value = url;
    onend?.(url);
  }

  export function clear() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    empty = true;
    value = "";
  }

  export function isEmpty() {
    return empty;
  }

  $effect(() => {
    const c = canvas;
    if (!c || typeof ResizeObserver === "undefined") return;
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(c);
    return () => ro.disconnect();
  });

  $effect(() => {
    if (value === "" && !empty) clear();
  });
</script>

<div
  class={["bless-signature", disabled ? "bless-signature--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_interactive_element_to_noninteractive_role (the canvas is the picture of the signature; Delete clears it) -->
  <canvas
    bind:this={canvas}
    class="bless-signature__canvas"
    style:height="{height}px"
    role="img"
    aria-label={label}
    tabindex="0"
    onpointerdown={down}
    onpointermove={move}
    onpointerup={up}
    onpointercancel={up}
    onkeydown={(e) => e.key === "Delete" && clear()}
  ></canvas>
  <div class="bless-signature__bar">
    <span class="bless-signature__hint">{empty ? hint : ""}</span>
    {#if actions}
      {@render actions({ clear, empty })}
    {:else}
      <BlessButton size="sm" variant="outline" disabled={empty || disabled} onclick={clear}>
        {text.clear}
      </BlessButton>
    {/if}
  </div>
</div>
