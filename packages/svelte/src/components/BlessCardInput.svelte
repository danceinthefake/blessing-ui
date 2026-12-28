<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessCardBrand } from "@blessing-ui/core/helpers/card";

  export interface BlessCardInputLabels {
    invalid: string;
  }

  export interface BlessCardInputProps extends BlessExpressionOptions {
    /** check the number with the Luhn algorithm once it is complete */
    validate?: boolean;
    labels?: Partial<BlessCardInputLabels>;
    /** the digits only, for example `4242424242424242` */
    value?: string;
    class?: string;
    onbrand?: (brand: BlessCardBrand) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import {
    cardBrand,
    cardDigits,
    caretAfterDigits,
    formatCard,
    luhn,
  } from "@blessing-ui/core/helpers/card";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInput from "./BlessInput.svelte";
  import "@blessing-ui/core/styles/components/BlessCardInput.css";

  let {
    expression,
    expressionMotion,
    validate = true,
    labels,
    value = $bindable(""),
    class: className = "",
    onbrand,
    ...rest
  }: BlessCardInputProps = $props();

  const pack = useLabelPack("BlessCardInput");
  const text = $derived({ invalid: "Check the card number", ...pack(), ...labels });

  const digits = $derived(cardDigits(value));
  const brand = $derived(cardBrand(digits));
  const shown = $derived(formatCard(digits));
  const complete = $derived(brand === "amex" ? digits.length === 15 : digits.length >= 13);
  const bad = $derived(validate && complete && !luhn(digits));
  let touched = $state(false);

  // Runs in capture, before the input reads the box: rewrite the box itself.
  function fix(e: Event) {
    const el = e.target as HTMLInputElement;
    const before = cardDigits(el.value.slice(0, el.selectionStart ?? el.value.length)).length;
    const d = cardDigits(el.value);
    const f = formatCard(d);
    const prev = brand;
    if (el.value !== f) {
      el.value = f;
      const at = caretAfterDigits(f, Math.min(before, d.length));
      el.setSelectionRange(at, at);
    }
    value = d;
    const nextBrand = cardBrand(d);
    if (nextBrand !== prev) onbrand?.(nextBrand);
  }
</script>

<BlessInput
  {...rest}
  class={className}
  value={shown}
  type="text"
  inputmode="numeric"
  autocomplete="cc-number"
  invalid={touched && bad}
  error={touched && bad ? text.invalid : undefined}
  oninputcapture={fix}
  onblur={() => (touched = true)}
  {expression}
  {expressionMotion}
>
  {#snippet suffix()}
    {#if brand !== "unknown"}
      <span class="bless-card-input__brand">{brand}</span>
    {/if}
  {/snippet}
</BlessInput>
