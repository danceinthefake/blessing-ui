<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessKnobProps extends BlessExpressionOptions {
    id?: string;
    value?: number;
    min?: number;
    max?: number;
    step?: number;
    size?: "sm" | "md" | "lg";
    label?: string;
    showValue?: boolean;
    format?: (v: number) => string;
    disabled?: boolean;
    sweep?: number;
    onchange?: (value: number) => void;
    class?: string;
    "aria-describedby"?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessKnob.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    value = $bindable(0),
    min = 0,
    max = 100,
    step = 1,
    size = "md",
    label,
    showValue = true,
    format,
    disabled = false,
    sweep = 270,
    onchange,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    ...rest
  }: BlessKnobProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  let dial = $state<HTMLElement | undefined>();

  const controlId = $derived(fieldId());
  const ratio = $derived((value - min) / (max - min || 1));
  const startDeg = $derived(180 + (360 - sweep) / 2);
  const deg = $derived(startDeg + ratio * sweep);
  const displayText = $derived((format ?? String)(value));
  const decimals = $derived((String(step).split(".")[1] ?? "").length);

  function snap(v: number) {
    return Math.min(
      max,
      Math.max(min, Number((min + Math.round((v - min) / step) * step).toFixed(decimals))),
    );
  }

  function fromPointer(e: PointerEvent, dragging = false) {
    const r = dial!.getBoundingClientRect();
    const a =
      (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) /
      Math.PI;
    let d = (a - 90 + 360) % 360;
    const gap = (360 - sweep) / 2;
    d = Math.min(sweep, Math.max(0, d - gap));
    const next = snap(min + (d / sweep) * (max - min));
    if (dragging && Math.abs(next - value) > (max - min) / 2) {
      value = value > (min + max) / 2 ? max : min;
      onchange?.(value);
      return;
    }
    value = next;
    onchange?.(value);
  }

  function onDown(e: PointerEvent) {
    if (disabled) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    fromPointer(e);
  }

  function onMove(e: PointerEvent) {
    if ((e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) fromPointer(e, true);
  }
</script>

<div
  class={["bless-knob", `bless-knob--${size}`, disabled ? "bless-knob--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_static_element_interactions (pointer drag on the dial; the range input inside takes the keys) -->
  <div
    bind:this={dial}
    class="bless-knob__dial"
    style:--_start={`${startDeg}deg`}
    style:--_sweep={`${sweep}deg`}
    style:--_fill={`${ratio * sweep}deg`}
    style:--_deg={`${deg}deg`}
    onpointerdown={onDown}
    onpointermove={onMove}
  >
    <span class="bless-knob__hand" aria-hidden="true"></span>
    <input
      {...rest}
      id={controlId}
      type="range"
      class="bless-knob__input"
      bind:value
      {min}
      {max}
      {step}
      {disabled}
      aria-label={label || fs.inField ? undefined : "Value"}
      aria-valuetext={displayText}
      aria-describedby={joinIds(fs.describedby, ariaDescribedby)}
      onchange={() => onchange?.(value)}
    />
    {#if showValue}
      <span class="bless-knob__value" aria-hidden="true">{displayText}</span>
    {/if}
  </div>
  {#if label}
    <label for={controlId} class="bless-knob__label">{label}</label>
  {/if}
</div>
