<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessOrderLine {
    id: string | number;
    name: string;
    price: number;
    quantity: number;
    note?: string;
    image?: string;
  }

  export interface BlessOrderSummaryLabels {
    title: string;
    subtotal: string;
    discount: string;
    shipping: string;
    free: string;
    tax: string;
    total: string;
    quantity: (n: number) => string;
  }

  export interface BlessOrderSummaryProps extends BlessExpressionOptions {
    lines: BlessOrderLine[];
    currency?: string;
    locale?: string;
    discount?: number;
    discountLabel?: string;
    shipping?: number;
    tax?: number;
    labels?: Partial<BlessOrderSummaryLabels>;
    footer?: Snippet<[{ total: number }]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessOrderSummary.css";

  let {
    expression,
    expressionMotion,
    lines,
    currency = "USD",
    locale = "en",
    discount,
    discountLabel,
    shipping,
    tax,
    labels,
    footer,
    class: className = "",
    ...rest
  }: BlessOrderSummaryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOrderSummary");
  const text = $derived<BlessOrderSummaryLabels>({
    title: "Order summary",
    subtotal: "Subtotal",
    discount: "Discount",
    shipping: "Shipping",
    free: "Free",
    tax: "Tax",
    total: "Total",
    quantity: (n: number) => `Qty ${n}`,
    ...(pack() as Partial<BlessOrderSummaryLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const subtotal = $derived(lines.reduce((n, l) => n + l.price * l.quantity, 0));
  const total = $derived(Math.max(0, subtotal - (discount ?? 0)) + (shipping ?? 0) + (tax ?? 0));
</script>

<section
  class={["bless-ordersum", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-ordersum__title">{text.title}</p>
  <ul class="bless-ordersum__lines">
    {#each lines as l (l.id)}
      <li class="bless-ordersum__line">
        {#if l.image}
          <img class="bless-ordersum__img" src={l.image} alt="" width="48" height="48" />
        {/if}
        <div class="bless-ordersum__what">
          <span class="bless-ordersum__name">{l.name}</span>
          {#if l.note}<span class="bless-ordersum__note">{l.note}</span>{/if}
          <span class="bless-ordersum__qty">{text.quantity(l.quantity)}</span>
        </div>
        <span class="bless-ordersum__price">{money.format(l.price * l.quantity)}</span>
      </li>
    {/each}
  </ul>
  <dl class="bless-ordersum__sums">
    <div>
      <dt>{text.subtotal}</dt>
      <dd>{money.format(subtotal)}</dd>
    </div>
    {#if discount}
      <div class="is-discount">
        <dt>
          {text.discount}{#if discountLabel}{" "}({discountLabel}){/if}
        </dt>
        <dd>−{money.format(discount)}</dd>
      </div>
    {/if}
    {#if shipping !== undefined}
      <div>
        <dt>{text.shipping}</dt>
        <dd>{shipping === 0 ? text.free : money.format(shipping)}</dd>
      </div>
    {/if}
    {#if tax}
      <div>
        <dt>{text.tax}</dt>
        <dd>{money.format(tax)}</dd>
      </div>
    {/if}
    <div class="bless-ordersum__total">
      <dt>{text.total}</dt>
      <dd>{money.format(total)}</dd>
    </div>
  </dl>
  {#if footer}
    <div class="bless-ordersum__footer">{@render footer({ total })}</div>
  {/if}
</section>
