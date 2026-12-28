<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRangeProps extends BlessExpressionOptions {
    id?: string;
    name?: string;
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    showValue?: boolean;
    format?: (v: number) => string;
    disabled?: boolean;
    gap?: number;
    value?: [number, number];
    onchange?: (value: [number, number]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessRange.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    name,
    min = 0,
    max = 100,
    step = 1,
    label,
    showValue = false,
    format,
    disabled = false,
    gap = 0,
    value = $bindable<[number, number]>([25, 75]),
    onchange,
    class: className = "",
    ...rest
  }: BlessRangeProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const lowId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  const fmt = (v: number) => (format ?? String)(v);
  const pct = (v: number) => ((v - min) / (max - min || 1)) * 100;
  const lo = $derived(value[0]);
  const hi = $derived(value[1]);

  function setLo(e: Event) {
    const el = e.currentTarget as HTMLInputElement;
    const v = Math.min(Number(el.value), hi - gap);
    value = [v, hi];
    el.value = String(v);
    onchange?.(value);
  }
  function setHi(e: Event) {
    const el = e.currentTarget as HTMLInputElement;
    const v = Math.max(Number(el.value), lo + gap);
    value = [lo, v];
    el.value = String(v);
    onchange?.(value);
  }
</script>

<div
  class={["bless-range", disabled ? "bless-range--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  style={`--_lo: ${pct(lo)}%; --_hi: ${pct(hi)}%`}
  {...rest}
  {...expressionFrame()}
>
  {#if label || showValue}
    <div class="bless-range__head">
      {#if label}
        <label for={lowId()} class="bless-range__label">{label}</label>
      {/if}
      {#if showValue}
        <span class="bless-range__value">{fmt(lo)} – {fmt(hi)}</span>
      {/if}
    </div>
  {/if}
  <div class="bless-range__track">
    <span class="bless-range__fill" aria-hidden="true"></span>
    <input
      id={lowId()}
      {name}
      type="range"
      class="bless-range__input"
      {min}
      {max}
      {step}
      value={lo}
      {disabled}
      aria-label={`${label ?? "Range"} minimum`}
      aria-valuetext={fmt(lo)}
      aria-describedby={fs.describedby}
      oninput={setLo}
    />
    <input
      {name}
      type="range"
      class="bless-range__input"
      {min}
      {max}
      {step}
      value={hi}
      {disabled}
      aria-label={`${label ?? "Range"} maximum`}
      aria-valuetext={fmt(hi)}
      aria-describedby={fs.describedby}
      oninput={setHi}
    />
  </div>
</div>
