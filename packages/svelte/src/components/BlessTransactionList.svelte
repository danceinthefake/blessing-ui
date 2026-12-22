<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTransaction {
    id: string;
    title: string;
    /** money in is positive, money out is negative */
    amount: number;
    /** YYYY-MM-DD */
    date: string;
    category?: string;
    /** an emoji or a short text for the category */
    icon?: string;
    pending?: boolean;
  }

  export interface BlessTransactionListLabels {
    title: string;
    pending: string;
    total: (sum: string) => string;
  }

  export interface BlessTransactionListProps extends BlessExpressionOptions {
    transactions: BlessTransaction[];
    currency?: string;
    locale?: string;
    labels?: Partial<BlessTransactionListLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessTransactionList.css";

  let {
    expression,
    expressionMotion,
    transactions,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessTransactionListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTransactionList");
  const text = $derived<BlessTransactionListLabels>({
    title: "Transactions",
    pending: "pending",
    total: (s: string) => `Day total ${s}`,
    ...(pack() as Partial<BlessTransactionListLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  // the sign is always written, so money in and out do not rest on the color
  const signed = (n: number) => `${n < 0 ? "−" : "+"}${money.format(Math.abs(n))}`;
  const dayName = $derived(
    new Intl.DateTimeFormat(locale, {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    }),
  );

  // newest day first; the rows keep their order inside a day
  const days = $derived.by(() => {
    const map = new Map<string, BlessTransaction[]>();
    for (const t of transactions) map.set(t.date, [...(map.get(t.date) ?? []), t]);
    return [...map.entries()]
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([date, rows]) => ({
        date,
        name: dayName.format(new Date(`${date}T00:00:00Z`)),
        total: rows.reduce((n, r) => n + r.amount, 0),
        rows,
      }));
  });
</script>

<section
  class={["bless-txns", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#each days as d (d.date)}
    <div class="bless-txns__day">
      <h3 class="bless-txns__head">
        <span>{d.name}</span>{" "}
        <span class="bless-txns__total">{text.total(signed(d.total))}</span>
      </h3>
      <ul class="bless-stagger bless-txns__list">
        {#each d.rows as t (t.id)}
          <li class="bless-txns__row">
            <span class="bless-txns__icon" aria-hidden="true">{t.icon ?? t.title.charAt(0)}</span>
            <span class="bless-txns__main">
              <span class="bless-txns__title">{t.title}</span>
              {#if t.category || t.pending}
                <span class="bless-txns__meta">
                  {t.category ?? ""}{#if t.category && t.pending}{" · "}{/if}{#if t.pending}<span
                      class="bless-txns__pending"
                    >
                      {text.pending}
                    </span>{/if}
                </span>
              {/if}
            </span>
            <span
              class={["bless-txns__amount", t.amount > 0 ? "is-in" : ""].filter(Boolean).join(" ")}
            >
              {signed(t.amount)}
            </span>
          </li>
        {/each}
      </ul>
    </div>
  {/each}
</section>
