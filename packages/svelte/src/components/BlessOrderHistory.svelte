<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessOrderStatus = "processing" | "shipped" | "delivered" | "cancelled";

  export interface BlessPastOrder {
    id: string;
    number: string;
    date: string;
    status: BlessOrderStatus;
    total: number;
    items: { name: string; quantity: number; image?: string }[];
    href?: string;
  }

  export interface BlessOrderHistoryLabels {
    title: string;
    processing: string;
    shipped: string;
    delivered: string;
    cancelled: string;
    again: string;
    view: string;
    items: (count: number) => string;
    more: (count: number) => string;
  }

  export interface BlessOrderHistoryProps extends BlessExpressionOptions {
    orders: BlessPastOrder[];
    currency?: string;
    locale?: string;
    labels?: Partial<BlessOrderHistoryLabels>;
    class?: string;
    onagain?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessOrderHistory.css";

  let {
    expression,
    expressionMotion,
    orders,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    onagain,
    ...rest
  }: BlessOrderHistoryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOrderHistory");
  const text = $derived<BlessOrderHistoryLabels>({
    title: "Orders",
    processing: "Processing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
    again: "Buy again",
    view: "View order",
    items: (n: number) => (n === 1 ? "1 item" : `${n} items`),
    more: (n: number) => `+${n}`,
    ...(pack() as Partial<BlessOrderHistoryLabels>),
    ...labels,
  });

  const MARK: Record<BlessOrderStatus, string> = {
    processing: "…",
    shipped: "→",
    delivered: "✓",
    cancelled: "✕",
  };

  const money = $derived(moneyFormat(locale, currency));
  const count = (o: BlessPastOrder) => o.items.reduce((n, i) => n + i.quantity, 0);
</script>

<section
  class={["bless-orders", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#each orders as o (o.id)}
    <article class={["bless-orders__order", `is-${o.status}`].join(" ")}>
      <header class="bless-orders__head">
        <h3 class="bless-orders__number">{o.number}</h3>
        <span class="bless-orders__date">{o.date}</span>
        <span class="bless-orders__status">
          <span aria-hidden="true">{MARK[o.status]}</span>
          {text[o.status]}
        </span>
      </header>
      <div class="bless-orders__body">
        <div
          class="bless-orders__thumbs"
          role="img"
          aria-label={o.items.map((i) => `${i.quantity} × ${i.name}`).join(", ")}
        >
          {#each o.items.slice(0, 3) as it, k (k)}
            <span class="bless-orders__thumb">
              {#if it.image}
                <img src={it.image} alt="" />
              {:else}
                {it.name.charAt(0)}
              {/if}
            </span>
          {/each}
          {#if o.items.length > 3}
            <span class="bless-orders__thumb is-more">{text.more(o.items.length - 3)}</span>
          {/if}
        </div>
        <div class="bless-orders__sum">
          <span>{text.items(count(o))}</span>
          <strong>{money.format(o.total)}</strong>
        </div>
      </div>
      <footer class="bless-orders__actions">
        {#if o.href}
          <a class="bless-orders__link" href={o.href}>
            {text.view} <span class="bless-sr">{o.number}</span>
          </a>
        {/if}
        {#if o.status !== "processing"}
          <button type="button" class="bless-orders__again" onclick={() => onagain?.(o.id)}>
            {text.again} <span class="bless-sr">{o.number}</span>
          </button>
        {/if}
      </footer>
    </article>
  {/each}
</section>
