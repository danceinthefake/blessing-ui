<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPriceLabels {
    off: (percent: string) => string;
    sale: (now: string, was: string) => string;
    per: (price: string, unit: string) => string;
  }

  export interface BlessPriceProps extends BlessExpressionOptions {
    amount: number;
    was?: number;
    unitPrice?: number;
    unit?: string;
    currency?: string;
    locale?: string;
    size?: "sm" | "md" | "lg";
    labels?: Partial<BlessPriceLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPrice.css";

  let {
    expression,
    expressionMotion,
    amount,
    was,
    unitPrice,
    unit,
    currency = "USD",
    locale = "en",
    size = "md",
    labels,
    class: className = "",
    ...rest
  }: BlessPriceProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPrice");
  const text = $derived<BlessPriceLabels>({
    off: (p: string) => `${p} off`,
    sale: (n: string, w: string) => `Now ${n}, was ${w}`,
    per: (p: string, u: string) => `${p} / ${u}`,
    ...(pack() as Partial<BlessPriceLabels>),
    ...labels,
  });
  const money = $derived(moneyFormat(locale, currency));
  const onSale = $derived(was !== undefined && was > amount);
  const off = $derived(
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }).format(
      onSale ? (was! - amount) / was! : 0,
    ),
  );
</script>

<span
  class={["bless-price", `is-${size}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if onSale}
    <span aria-hidden="true">
      <strong class="bless-price__now">{money.format(amount)}</strong>
      <s class="bless-price__was">{money.format(was!)}</s>
      <span class="bless-price__off">{text.off(off)}</span>
    </span>
    <span class="bless-sr">
      {text.sale(money.format(amount), money.format(was!))}, {text.off(off)}
    </span>
  {:else}
    <strong class="bless-price__now">{money.format(amount)}</strong>
  {/if}
  {#if unitPrice !== undefined && unit}
    <span class="bless-price__unit">{text.per(money.format(unitPrice), unit)}</span>
  {/if}
</span>
