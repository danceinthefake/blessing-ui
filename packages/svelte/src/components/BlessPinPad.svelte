<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPinPadLabels {
    /** the name of the pad */
    pin: string;
    entered: (n: number, length: number) => string;
    delete: string;
    clear: string;
  }

  export interface BlessPinPadProps extends BlessExpressionOptions {
    value?: string;
    /** digits in the PIN */
    length?: number;
    /** submitted with the form as the PIN */
    name?: string;
    disabled?: boolean;
    /** the PIN was wrong: the dots turn red until the next key */
    invalid?: boolean;
    labels?: Partial<BlessPinPadLabels>;
    class?: string;
    onchange?: (pin: string) => void;
    onfinish?: (pin: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPinPad.css";

  const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

  let {
    expression,
    expressionMotion,
    value = $bindable(""),
    length = 4,
    name,
    disabled = false,
    invalid = false,
    labels,
    class: className = "",
    onchange,
    onfinish,
    ...rest
  }: BlessPinPadProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPinPad");
  const text = $derived<BlessPinPadLabels>({
    pin: "PIN",
    entered: (n: number, l: number) => `${n} of ${l} digits entered`,
    delete: "Delete",
    clear: "Clear",
    ...(pack() as Partial<BlessPinPadLabels>),
    ...labels,
  });

  const full = $derived(value.length >= length);
  const dots = $derived(Array.from({ length }, (_, idx) => idx + 1));

  function press(d: string) {
    if (disabled || full) return;
    const next = value + d;
    value = next;
    onchange?.(next);
    if (next.length >= length) onfinish?.(next);
  }

  function back() {
    if (disabled) return;
    const next = value.slice(0, -1);
    value = next;
    onchange?.(next);
  }

  function clear() {
    if (disabled) return;
    value = "";
    onchange?.("");
  }

  // a hardware keyboard works too, while focus is anywhere inside the pad
  function onKey(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === "Backspace") back();
    else if (e.key === "Delete") clear();
    else return;
    e.preventDefault();
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  class={[
    "bless-pinpad",
    invalid ? "bless-pinpad--invalid" : "",
    disabled ? "bless-pinpad--disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  role="group"
  aria-label={text.pin}
  onkeydown={onKey}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-pinpad__dots" aria-hidden="true">
    {#each dots as i (i)}
      <span
        class={["bless-pinpad__dot", i <= value.length ? "bless-pinpad__dot--on" : ""]
          .filter(Boolean)
          .join(" ")}
      ></span>
    {/each}
  </div>
  <span class="bless-sr" aria-live="polite">{text.entered(value.length, length)}</span>
  {#if name}
    <input type="hidden" {name} {value} />
  {/if}
  <div class="bless-pinpad__keys">
    {#each DIGITS as d (d)}
      <BlessButton variant="outline" size="lg" {disabled} onclick={() => press(d)}>{d}</BlessButton>
    {/each}
    <BlessButton variant="ghost" size="lg" {disabled} onclick={clear}>{text.clear}</BlessButton>
    <BlessButton variant="outline" size="lg" {disabled} onclick={() => press("0")}>0</BlessButton>
    <BlessButton variant="ghost" size="lg" {disabled} aria-label={text.delete} onclick={back}>
      <span aria-hidden="true">⌫</span>
    </BlessButton>
  </div>
</div>
