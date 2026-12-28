<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDateTimePickerLabels {
    time: string;
  }

  export interface BlessDateTimePickerProps extends BlessExpressionOptions {
    id?: string;
    min?: string;
    max?: string;
    step?: number;
    hour12?: boolean;
    locale?: string;
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    size?: "sm" | "md" | "lg";
    labels?: Partial<BlessDateTimePickerLabels>;
    /** `YYYY-MM-DDTHH:MM` in local time */
    value?: string | undefined;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useFieldId } from "../runes/useFieldId.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessDatePicker from "./BlessDatePicker.svelte";
  import BlessTimePicker from "./BlessTimePicker.svelte";
  import "@blessing-ui/core/styles/components/BlessDateTimePicker.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    min,
    max,
    step = 15,
    hour12 = false,
    locale,
    placeholder,
    disabled = false,
    invalid = false,
    size = "md",
    labels,
    value = $bindable<string | undefined>(),
    class: className = "",
    ...rest
  }: BlessDateTimePickerProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDateTimePicker");
  const text = $derived({ time: "Time", ...pack(), ...labels });

  const generatedId = $props.id();
  const getId = useFieldId(() => idProp, generatedId);
  const fieldId = $derived(getId());

  let date = $state<string | undefined>(value?.slice(0, 10) || undefined);
  let time = $state(value?.slice(11, 16) ?? "");

  function joined() {
    return date && time ? `${date}T${time}` : undefined;
  }

  // Read the parts only. An inbound value must not be replaced by the parts from the last run.
  $effect(() => {
    const next = joined();
    untrack(() => {
      if (next !== value) value = next;
    });
  });

  $effect(() => {
    if (value === joined()) return;
    date = value?.slice(0, 10) || undefined;
    time = value?.slice(11, 16) ?? "";
  });

  const minTime = $derived(min && date === min.slice(0, 10) ? min.slice(11, 16) : undefined);
  const maxTime = $derived(max && date === max.slice(0, 10) ? max.slice(11, 16) : undefined);
</script>

<div
  class={["bless-datetime", className].filter(Boolean).join(" ")}
  role="group"
  {...rest}
  {...expressionFrame()}
>
  <BlessDatePicker
    id={fieldId}
    bind:value={date}
    min={min?.slice(0, 10)}
    max={max?.slice(0, 10)}
    {locale}
    {placeholder}
    {disabled}
    {invalid}
    {size}
  />
  <BlessTimePicker
    id={`${fieldId}-time`}
    bind:value={time}
    min={minTime}
    max={maxTime}
    {step}
    {hour12}
    {disabled}
    {invalid}
    {size}
    label={text.time}
  />
</div>
