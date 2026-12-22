<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessInputNumberLabels {
    decrease: string;
    increase: string;
  }

  export interface BlessInputNumberProps extends BlessExpressionOptions {
    id?: string;
    /** submitted with the form as the plain number, not the formatted text */
    name?: string;
    value?: number | null;
    min?: number;
    max?: number;
    step?: number;
    /** ± buttons */
    buttons?: boolean;
    prefix?: string;
    suffix?: string;
    /** Intl.NumberFormat options used while not focused */
    format?: Intl.NumberFormatOptions;
    locale?: string;
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
    invalid?: boolean;
    label?: string;
    labels?: Partial<BlessInputNumberLabels>;
    class?: string;
    "aria-describedby"?: string;
    onchange?: (value: number | null) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { joinIds, useFieldId, useFieldState } from "../runes/useFieldId.svelte";
  import "@blessing-ui/core/styles/components/BlessInputNumber.css";

  let {
    expression,
    expressionMotion,
    id: idProp,
    name,
    value = $bindable<number | null>(null),
    min,
    max,
    step = 1,
    buttons = true,
    prefix,
    suffix,
    format,
    locale,
    size = "md",
    disabled = false,
    invalid = false,
    label,
    labels,
    class: className = "",
    "aria-describedby": ariaDescribedby,
    onchange,
    ...rest
  }: BlessInputNumberProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessInputNumber");
  const text = $derived<BlessInputNumberLabels>({
    decrease: "Decrease",
    increase: "Increase",
    ...(pack() as Partial<BlessInputNumberLabels>),
    ...labels,
  });

  const generatedId = $props.id();
  const fieldId = useFieldId(() => idProp, generatedId);
  const fs = useFieldState();
  let focused = $state(false);
  let draft = $state("");

  const fmt = $derived(new Intl.NumberFormat(locale, format));
  const dec = $derived(
    new Intl.NumberFormat(locale).formatToParts(1.1).find((p) => p.type === "decimal")?.value ??
      ".",
  );
  const plain = (v: number | null) => (v == null ? "" : String(v).replace(".", dec));
  const shown = $derived(value == null ? "" : format ? fmt.format(value) : plain(value));
  const valuetext = $derived(
    value == null
      ? undefined
      : [prefix, format ? fmt.format(value) : value, suffix]
          .filter((x) => x != null && x !== "")
          .join(" "),
  );
  const decimals = $derived((String(step).split(".")[1] ?? "").length);
  const controlId = $derived(fieldId());
  const isInvalid = $derived(Boolean(invalid || fs.invalid));

  function clamp(v: number) {
    const base = min ?? 0;
    const snapped = Number((base + Math.round((v - base) / step) * step).toFixed(decimals));
    return Math.min(max ?? Infinity, Math.max(min ?? -Infinity, snapped));
  }

  function parse(text: string): number | null {
    let raw = text;
    if (dec !== ".") raw = raw.replaceAll(".", "").replace(dec, ".");
    const m = /^-?\d*\.?\d*/.exec(raw.replace(/[^\d.-]/g, ""));
    raw = m?.[0] ?? "";
    return /\d/.test(raw) ? Number(raw) : null;
  }

  $effect(() => {
    const v = value;
    if (v !== parse(draft)) draft = plain(v);
  });

  function onInput(e: Event) {
    draft = (e.currentTarget as HTMLInputElement).value;
    value = parse(draft);
    onchange?.(value);
  }

  function onFocus() {
    draft = plain(value);
    focused = true;
  }

  function onBlur() {
    focused = false;
    if (value != null) value = clamp(value);
  }

  function nudge(d: number) {
    value = clamp((value ?? min ?? 0) + d * step);
    onchange?.(value);
  }

  function onKey(e: KeyboardEvent) {
    const by = ({ ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 } as Record<string, number>)[
      e.key
    ];
    const to = e.key === "Home" ? min : e.key === "End" ? max : undefined;
    if (by) nudge(by);
    else if (to != null) {
      value = to;
      onchange?.(value);
    } else return;
    e.preventDefault();
  }
</script>

<div
  class={[
    "bless-number",
    "bless-lean--field",
    `bless-number--${size}`,
    disabled ? "bless-number--disabled" : "",
    isInvalid ? "bless-number--invalid" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...expressionFrame()}
>
  {#if buttons}
    <button
      type="button"
      class="bless-number__btn"
      aria-label={text.decrease}
      disabled={disabled || (min != null && (value ?? 0) <= min)}
      tabindex="-1"
      onclick={() => nudge(-1)}
    >
      −
    </button>
  {/if}
  {#if prefix}
    <span class="bless-number__affix">{prefix}</span>
  {/if}
  <input
    {...rest}
    id={controlId}
    type="text"
    inputmode="decimal"
    class="bless-number__control"
    value={focused ? draft : shown}
    {disabled}
    aria-label={label}
    aria-invalid={isInvalid || undefined}
    aria-describedby={joinIds(fs.describedby, ariaDescribedby)}
    role="spinbutton"
    aria-valuenow={value ?? undefined}
    aria-valuetext={valuetext}
    aria-valuemin={min}
    aria-valuemax={max}
    onfocus={onFocus}
    onblur={onBlur}
    oninput={onInput}
    onkeydown={onKey}
  />
  {#if name}
    <input type="hidden" {name} value={value ?? ""} />
  {/if}
  {#if suffix}
    <span class="bless-number__affix">{suffix}</span>
  {/if}
  {#if buttons}
    <button
      type="button"
      class="bless-number__btn"
      aria-label={text.increase}
      disabled={disabled || (max != null && (value ?? 0) >= max)}
      tabindex="-1"
      onclick={() => nudge(1)}
    >
      +
    </button>
  {/if}
</div>
