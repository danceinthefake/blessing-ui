<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessInputMaskProps extends BlessExpressionOptions {
    /** # digit · A letter · * letter or digit · anything else is a literal */
    mask: string;
    /** placeholder shown when empty; defaults to the mask with tokens as _ */
    placeholder?: string;
    value?: string;
    onraw?: (raw: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { applyMask, unmask } from "@blessing-ui/core/helpers/mask";
  import BlessInput from "./BlessInput.svelte";

  let {
    expression,
    expressionMotion,
    mask,
    placeholder,
    value = $bindable(""),
    onraw,
    ...rest
  }: BlessInputMaskProps = $props();

  const ph = $derived(placeholder ?? mask.replace(/[#A*]/g, "_"));
  const numeric = $derived(!/[A*]/.test(mask));

  function onInput(v: string | number) {
    const masked = applyMask(mask, String(v));
    value = masked;
    onraw?.(unmask(mask, masked));
  }

  function fix(e: Event) {
    const el = e.target as HTMLInputElement;
    const masked = applyMask(mask, el.value);
    if (el.value === masked) return;
    const at = applyMask(mask, el.value.slice(0, el.selectionStart ?? el.value.length)).length;
    el.value = masked;
    el.setSelectionRange(at, at);
  }
</script>

<BlessInput
  inputmode={numeric ? "numeric" : undefined}
  {...rest}
  {value}
  placeholder={ph}
  onchange={onInput}
  oninputcapture={fix}
  {expression}
  {expressionMotion}
/>
