<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessColorPickerProps extends BlessExpressionOptions {
    id?: string;
    /** preset swatches: hex, or { value, label } */
    swatches?: (string | { value: string; label: string })[];
    disabled?: boolean;
    /** accessible name when there is no visible label */
    label?: string;
    /** show the hex next to the well */
    showValue?: boolean;
    value?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useFieldId } from "../runes/useFieldId.svelte";
  import BlessColorSwatches from "./BlessColorSwatches.svelte";
  import "@blessing-ui/core/styles/components/BlessColorPicker.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    swatches = [],
    disabled = false,
    label,
    showValue = true,
    value = $bindable("#e85078"),
    class: className = "",
    ...rest
  }: BlessColorPickerProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
</script>

<div
  class={["bless-color", disabled ? "bless-color--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...expressionFrame()}
>
  <label for={fieldId()} class="bless-color__well" style={`--_c: ${value}`}>
    <input
      {...rest}
      id={fieldId()}
      type="color"
      class="bless-color__input"
      bind:value
      {disabled}
      aria-label={label}
    />
  </label>
  {#if showValue}
    <output for={fieldId()} class="bless-color__value">{value}</output>
  {/if}
  {#if swatches.length}
    <BlessColorSwatches
      bind:value
      class="bless-color__swatches"
      size="sm"
      {swatches}
      {disabled}
      labels={{ label: `${label ?? "Colour"} presets` }}
    />
  {/if}
</div>
