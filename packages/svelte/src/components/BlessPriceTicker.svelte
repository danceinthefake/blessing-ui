<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTick {
    symbol: string;
    price: number;
    change: number;
  }

  export interface BlessPriceTickerLabels {
    title: string;
  }

  export interface BlessPriceTickerProps extends BlessExpressionOptions {
    items: BlessTick[];
    currency?: string;
    locale?: string;
    speed?: number;
    labels?: Partial<BlessPriceTickerLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessMarquee from "./BlessMarquee.svelte";
  import "@blessing-ui/core/styles/components/BlessPriceTicker.css";

  let {
    expression,
    expressionMotion,
    items,
    currency,
    locale = "en",
    speed = 40,
    labels,
    class: className = "",
    ...rest
  }: BlessPriceTickerProps = $props();

  const pack = useLabelPack("BlessPriceTicker");
  const text = $derived<BlessPriceTickerLabels>({
    title: "Prices",
    ...(pack() as Partial<BlessPriceTickerLabels>),
    ...labels,
  });
  const price = $derived(
    new Intl.NumberFormat(locale, {
      ...(currency ? { style: "currency", currency } : {}),
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
  );
  const pct = $derived(
    new Intl.NumberFormat(locale, {
      style: "percent",
      signDisplay: "exceptZero",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
  );
</script>

<BlessMarquee
  class={["bless-ticker", className].filter(Boolean).join(" ")}
  {speed}
  label={text.title}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#each items as t (t.symbol)}
    <span class="bless-ticker__item">
      <strong class="bless-ticker__symbol">{t.symbol}</strong>
      {" "}
      <span class="bless-ticker__price">{price.format(t.price)}</span>
      {" "}
      <span
        class={["bless-ticker__change", t.change < 0 ? "is-down" : t.change > 0 ? "is-up" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <span aria-hidden="true">{t.change < 0 ? "▼" : t.change > 0 ? "▲" : "■"}</span>
        {pct.format(t.change / 100)}
      </span>
    </span>
  {/each}
</BlessMarquee>
