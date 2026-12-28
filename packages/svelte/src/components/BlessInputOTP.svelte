<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessInputOTPProps extends BlessExpressionOptions {
    /** id of the first cell; inside a BlessField it takes the field's */
    id?: string;
    /** submitted with the form as the joined code */
    name?: string;
    value?: string;
    length?: number;
    /** digits only (inputmode numeric) or any char */
    numeric?: boolean;
    /** indexes after which to render a separator */
    separators?: number[];
    disabled?: boolean;
    invalid?: boolean;
    label?: string;
    masked?: boolean;
    onfinish?: (code: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessInputOTP.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    name,
    value = $bindable(""),
    length = 6,
    numeric = true,
    separators = [],
    disabled = false,
    invalid = false,
    label,
    masked = false,
    onfinish,
  }: BlessInputOTPProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  const controlId = $derived(fieldId());
  const unit = $derived(label ?? (numeric ? "Digit" : "Character"));
  const isInvalid = $derived(Boolean(invalid || fs.invalid));

  const fromModel = (v: string) => Array.from({ length }, (_, i) => v[i] ?? "");
  let chars = $state<string[]>(fromModel(value));
  let inputRefs = $state<(HTMLInputElement | undefined)[]>([]);

  $effect(() => {
    const v = value;
    if (v !== chars.join("")) chars = fromModel(v);
  });

  const pattern = $derived(numeric ? /\d/ : /./);

  function commit(arr: string[]) {
    chars = arr;
    const code = arr.join("");
    value = code;
    if (arr.every(Boolean)) onfinish?.(code);
  }

  function set(i: number, ch: string) {
    const arr = chars.slice();
    arr[i] = ch;
    commit(arr);
  }

  function focus(i: number) {
    inputRefs[Math.max(0, Math.min(length - 1, i))]?.focus();
  }

  function onInput(i: number, e: Event) {
    const el = e.target as HTMLInputElement;
    const v = el.value.replace(numeric ? /\D/g : /\s/g, "");
    if (!v) {
      el.value = "";
      set(i, "");
      return;
    }
    const cs = v.split("").filter((c) => pattern.test(c));
    const arr = chars.slice();
    cs.forEach((c, k) => {
      if (i + k < length) arr[i + k] = c;
    });
    commit(arr);
    el.value = arr[i] ?? "";
    focus(i + cs.length);
  }

  function onKey(i: number, e: KeyboardEvent) {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (chars[i]) set(i, "");
      else {
        set(i - 1, "");
        focus(i - 1);
      }
    } else if (logicalKey(e) === "ArrowLeft") {
      e.preventDefault();
      focus(i - 1);
    } else if (logicalKey(e) === "ArrowRight") {
      e.preventDefault();
      focus(i + 1);
    } else if (e.key === "Delete") {
      e.preventDefault();
      set(i, "");
    }
  }

  function onPaste(i: number, e: ClipboardEvent) {
    e.preventDefault();
    const text = (e.clipboardData?.getData("text") ?? "").replace(numeric ? /\D/g : /\s/g, "");
    if (!text) return;
    const arr = chars.slice();
    text.split("").forEach((c, k) => {
      if (i + k < length) arr[i + k] = c;
    });
    commit(arr);
    focus(i + text.length);
  }
</script>

<div
  class={["bless-otp", isInvalid ? "bless-otp--invalid" : "", disabled ? "bless-otp--disabled" : ""]
    .filter(Boolean)
    .join(" ")}
  role="group"
  aria-label={label ?? "One-time code"}
  {...expressionFrame()}
>
  {#each Array.from({ length }, (_, i) => i) as i (i)}
    <input
      id={i === 0 ? controlId : undefined}
      bind:this={inputRefs[i]}
      type={masked ? "password" : "text"}
      class="bless-otp__cell"
      value={chars[i]}
      inputmode={numeric ? "numeric" : "text"}
      pattern={numeric ? "[0-9]*" : undefined}
      autocomplete={i === 0 ? "one-time-code" : "off"}
      maxlength={i === 0 ? undefined : 1}
      {disabled}
      aria-label={`${unit} ${i + 1} of ${length}`}
      aria-invalid={isInvalid || undefined}
      aria-describedby={fs.describedby}
      oninput={(e) => onInput(i, e)}
      onkeydown={(e) => onKey(i, e)}
      onpaste={(e) => onPaste(i, e)}
      onfocus={(e) => (e.currentTarget as HTMLInputElement).select()}
    />
    {#if separators.includes(i + 1)}
      <span class="bless-otp__sep" aria-hidden="true"></span>
    {/if}
  {/each}
  {#if name}
    <input type="hidden" {name} {value} />
  {/if}
</div>
