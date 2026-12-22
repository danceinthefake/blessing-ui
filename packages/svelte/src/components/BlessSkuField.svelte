<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  /** Checks a GS1 barcode number (EAN-8, UPC-A, EAN-13, or GTIN-14). */
  export function gs1Valid(code: string): boolean {
    if (!/^\d{8}$|^\d{12,14}$/.test(code)) return false;
    const digits = [...code].map(Number);
    const check = digits.pop()!;
    const sum = digits.reverse().reduce((n, d, i) => n + d * (i % 2 === 0 ? 3 : 1), 0);
    return (10 - (sum % 10)) % 10 === check;
  }

  export interface BlessSkuFieldLabels {
    hint: string;
    valid: string;
    invalid: string;
    scanned: (code: string) => string;
  }

  export interface BlessSkuFieldProps extends BlessExpressionOptions {
    kind?: "barcode" | "sku";
    label?: string;
    clearOnScan?: boolean;
    labels?: Partial<BlessSkuFieldLabels>;
    value?: string;
    class?: string;
    onscan?: (code: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSkuField.css";

  let {
    expression,
    expressionMotion,
    kind = "barcode",
    label,
    clearOnScan = false,
    labels,
    value = $bindable(""),
    class: className = "",
    onscan,
    ...rest
  }: BlessSkuFieldProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSkuField");
  const text = $derived<BlessSkuFieldLabels>({
    hint: "Scan or type the code, then press Enter.",
    valid: "The check digit is right.",
    invalid: "This barcode is not valid. Check the digits.",
    scanned: (c: string) => `Scanned ${c}`,
    ...(pack() as Partial<BlessSkuFieldLabels>),
    ...labels,
  });

  const uid = $props.id();
  let said = $state("");
  let touched = $state(false);

  const clean = (v: string) =>
    kind === "barcode" ? v.replace(/\D/g, "") : v.toUpperCase().replace(/[^A-Z0-9._-]/g, "");

  const check = $derived(
    kind !== "barcode" || !touched || !value ? "" : gs1Valid(value) ? "valid" : "invalid",
  );

  function onInput(e: Event) {
    value = clean((e.currentTarget as HTMLInputElement).value);
  }

  function submit(e: Event) {
    e.preventDefault();
    touched = true;
    if (!value || check === "invalid") return;
    onscan?.(value);
    said = text.scanned(value);
    if (clearOnScan) {
      value = "";
      touched = false;
    }
  }
</script>

<form
  class={["bless-sku", check ? `is-${check}` : "", className].filter(Boolean).join(" ")}
  onsubmit={submit}
  {...rest}
  {...expressionFrame()}
>
  <label class="bless-sku__label" for="{uid}-in">
    {label ?? (kind === "barcode" ? "Barcode" : "SKU")}
  </label>
  <div class="bless-sku__box">
    <span class="bless-sku__icon" aria-hidden="true">|||</span>
    <input
      id="{uid}-in"
      class="bless-sku__input"
      {value}
      inputmode={kind === "barcode" ? "numeric" : "text"}
      autocomplete="off"
      autocapitalize="characters"
      spellcheck="false"
      aria-invalid={check === "invalid" || undefined}
      aria-describedby="{uid}-hint {uid}-msg"
      oninput={onInput}
      onblur={() => (touched = !!value)}
    />
  </div>
  <p id="{uid}-hint" class="bless-sku__hint">{text.hint}</p>
  <p id="{uid}-msg" class="bless-sku__msg" role="status">
    {#if check === "invalid"}
      ✕ {text.invalid}
    {:else if check === "valid"}
      ✓ {text.valid}
    {/if}
  </p>
  <span class="bless-sr" aria-live="polite">{said}</span>
</form>
