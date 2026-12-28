<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTimePickerProps extends BlessExpressionOptions {
    id?: string;
    /** "HH:MM" or "HH:MM:SS" */
    value?: string;
    /** minutes between options in the dropdown list */
    step?: number;
    min?: string;
    max?: string;
    /** 12-hour display in the list; the value stays "HH:MM" */
    hour12?: boolean;
    seconds?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    /** accessible name when there's no Field or <label>; defaults to "Time" outside a Field */
    label?: string;
    size?: "sm" | "md" | "lg";
    class?: string;
    "aria-describedby"?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessTimePicker.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    value = $bindable(""),
    step = 15,
    min,
    max,
    hour12 = false,
    seconds = false,
    disabled = false,
    invalid = false,
    label,
    size = "md",
    class: className = "",
    "aria-describedby": ariaDescribedby,
    ...rest
  }: BlessTimePickerProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();

  const isInvalid = $derived(Boolean(invalid || fs.invalid));
  const listId = $derived(`${fieldId()}-list`);
  const describedby = $derived(joinIds(fs.describedby, ariaDescribedby));

  function fmt(h: number, m: number) {
    return hour12
      ? `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`
      : `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  }

  // options feed a <datalist>: native picker + quick picks, no custom dropdown. `step` only spaces
  // the suggestions — on the input itself it would make any other typed minute invalid.
  const options = $derived.by(() => {
    const out: { value: string; label: string }[] = [];
    const [minH = 0, minM = 0] = (min ?? "00:00").split(":").map(Number);
    const [maxH = 23, maxM = 59] = (max ?? "23:59").split(":").map(Number);
    const inc = Math.max(1, step);
    for (let t = minH * 60 + minM; t <= maxH * 60 + maxM; t += inc) {
      const h = Math.floor(t / 60);
      const m = t % 60;
      out.push({
        value: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
        label: fmt(h, m),
      });
    }
    return out;
  });
</script>

<div
  class={[
    "bless-time",
    "bless-lean--field",
    `bless-time--${size}`,
    disabled ? "bless-time--disabled" : "",
    isInvalid ? "bless-time--invalid" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...expressionFrame()}
>
  <input
    {...rest}
    id={fieldId()}
    bind:value
    type="time"
    class="bless-time__control"
    list={listId}
    {min}
    {max}
    step={seconds ? 1 : 60}
    {disabled}
    aria-label={label ?? (fs.inField ? undefined : "Time")}
    aria-invalid={isInvalid || undefined}
    aria-describedby={describedby}
  />
  <datalist id={listId}>
    {#each options as o (o.value)}
      <option value={o.value}>{o.label}</option>
    {/each}
  </datalist>
</div>
