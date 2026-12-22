<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSliderProps extends BlessExpressionOptions {
    id?: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    /** show current value bubble */
    showValue?: boolean;
    format?: (v: number) => string;
    label?: string;
    value?: number;
    invalid?: boolean;
    class?: string;
    "aria-describedby"?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessSlider.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    showValue = false,
    format,
    label,
    value = $bindable(0),
    invalid = false,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    ...rest
  }: BlessSliderProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  const invalidNow = $derived(invalid || fs.invalid);
  const describedby = $derived(joinIds(fs.describedby, ariaDescribedby));
  const pct = $derived(((value - min) / (max - min || 1)) * 100);
  const display = $derived((format ?? String)(value));
</script>

<div
  class={["bless-slider", disabled ? "bless-slider--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  style:--_p="{pct}%"
  {...expressionFrame()}
>
  {#if label || showValue}
    <div class="bless-slider__head">
      {#if label}
        <label for={fieldId()} class="bless-slider__label">{label}</label>
      {/if}
      {#if showValue}
        <output for={fieldId()} class="bless-slider__value">{display}</output>
      {/if}
    </div>
  {/if}
  <input
    {...rest}
    id={fieldId()}
    value={Number.isFinite(value) ? value : min}
    oninput={(e) => (value = e.currentTarget.valueAsNumber)}
    type="range"
    {min}
    {max}
    {step}
    {disabled}
    class="bless-slider__input"
    aria-valuetext={format ? display : undefined}
    aria-invalid={invalidNow || undefined}
    aria-describedby={describedby}
  />
</div>
