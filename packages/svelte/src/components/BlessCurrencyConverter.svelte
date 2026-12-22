<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCurrencyConverterLabels {
    amount: string;
    from: string;
    to: string;
    swap: string;
    result: string;
    updated: (when: string) => string;
  }

  export interface BlessCurrencyConverterProps extends BlessExpressionOptions {
    /** units of each currency for one unit of a common base, for example `{ USD: 1, IDR: 16250 }` */
    rates: Record<string, number>;
    locale?: string;
    /** when the rates were last updated, as text */
    updated?: string;
    amount?: number;
    from?: string;
    to?: string;
    labels?: Partial<BlessCurrencyConverterLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessCurrencyConverter.css";

  let {
    expression,
    expressionMotion,
    rates,
    locale = "en",
    updated,
    amount = $bindable(1),
    from = $bindable("USD"),
    to = $bindable("EUR"),
    labels,
    class: className = "",
    ...rest
  }: BlessCurrencyConverterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCurrencyConverter");
  const text = $derived<BlessCurrencyConverterLabels>({
    amount: "Amount",
    from: "From",
    to: "To",
    swap: "Swap the currencies",
    result: "Result",
    updated: (w: string) => `Rates of ${w}`,
    ...(pack() as Partial<BlessCurrencyConverterLabels>),
    ...labels,
  });

  const codes = $derived(Object.keys(rates).sort());
  const rate = $derived((rates[to] ?? NaN) / (rates[from] ?? NaN));
  const displayNames = $derived(new Intl.DisplayNames([locale], { type: "currency" }));

  function fmt(code: string, n: number): string {
    return Number.isFinite(n) ? moneyFormat(locale, code).format(n) : "—";
  }

  function name(code: string): string {
    return displayNames.of(code) ?? code;
  }

  function swap() {
    [from, to] = [to, from];
  }
</script>

<div class={["bless-fx", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-fx__row">
    <label class="bless-fx__field">
      <span class="bless-fx__label">{text.amount}</span>
      <input
        class="bless-fx__input"
        type="number"
        inputmode="decimal"
        min="0"
        step="any"
        value={amount}
        oninput={(e) => {
          amount = e.currentTarget.valueAsNumber || 0;
        }}
      />
    </label>
    <label class="bless-fx__field">
      <span class="bless-fx__label">{text.from}</span>
      <select bind:value={from} class="bless-fx__input">
        {#each codes as c (c)}
          <option value={c}>{c} · {name(c)}</option>
        {/each}
      </select>
    </label>
    <button
      type="button"
      class="bless-fx__swap"
      aria-label={text.swap}
      title={text.swap}
      onclick={swap}
    >
      ⇄
    </button>
    <label class="bless-fx__field">
      <span class="bless-fx__label">{text.to}</span>
      <select bind:value={to} class="bless-fx__input">
        {#each codes as c (c)}
          <option value={c}>{c} · {name(c)}</option>
        {/each}
      </select>
    </label>
  </div>
  <output class="bless-fx__result" aria-label={text.result} aria-live="polite">
    {fmt(to, amount * rate)}
  </output>
  <p class="bless-fx__rate">
    {fmt(from, 1)} = {fmt(to, rate)}{#if updated}{" · "}{text.updated(updated)}{/if}
  </p>
</div>
