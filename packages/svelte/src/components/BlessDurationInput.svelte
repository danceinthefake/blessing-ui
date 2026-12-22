<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDurationInputLabels {
    invalid: string;
  }

  export interface BlessDurationInputProps extends BlessExpressionOptions {
    /** show and read seconds (`h:mm:ss`). Off gives `h:mm`. */
    seconds?: boolean;
    /** the smallest value, in seconds */
    min?: number;
    /** the largest value, in seconds */
    max?: number;
    labels?: Partial<BlessDurationInputLabels>;
    /** the duration in seconds, or `null` when the field is empty or unreadable */
    value?: number | null;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { formatDuration, parseDuration } from "@blessing-ui/core/helpers/duration";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";

  let {
    expression,
    expressionMotion,
    seconds = true,
    min,
    max,
    labels,
    value = $bindable<number | null>(null),
    ...rest
  }: BlessDurationInputProps = $props();

  const pack = useLabelPack("BlessDurationInput");
  const text = $derived<BlessDurationInputLabels>({
    invalid: "Enter a time such as 1:30 or 1h 30m",
    ...(pack() as Partial<BlessDurationInputLabels>),
    ...labels,
  });

  let shown = $state("");
  let bad = $state(false);

  $effect(() => {
    const v = value;
    if (v !== parseDuration(shown, seconds)) shown = v == null ? "" : formatDuration(v, seconds);
  });

  function onInput(v: string | number) {
    shown = String(v);
    const s = parseDuration(shown, seconds);
    value = s == null ? null : Math.min(max ?? Infinity, Math.max(min ?? 0, s));
    bad = false;
  }

  function onBlur() {
    if (!shown.trim()) {
      value = null;
      return;
    }
    if (value == null) bad = true;
    else shown = formatDuration(value, seconds);
  }
</script>

<BlessInput
  {...rest}
  value={shown}
  type="text"
  autocomplete="off"
  placeholder={seconds ? "0:00:00" : "0:00"}
  invalid={bad}
  error={bad ? text.invalid : undefined}
  onchange={onInput}
  onblur={onBlur}
  {expression}
  {expressionMotion}
/>
