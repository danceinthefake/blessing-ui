<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessInvoiceLine {
    description: string;
    quantity: number;
    price: number;
    tax?: number;
  }

  export type BlessInvoiceStatus = "draft" | "sent" | "paid" | "overdue";

  export interface BlessInvoiceParty {
    name: string;
    lines?: string[];
  }

  export function invoiceTotals(lines: BlessInvoiceLine[]) {
    const subtotal = lines.reduce((n, l) => n + l.quantity * l.price, 0);
    const taxes = new Map<number, number>();
    for (const l of lines)
      if (l.tax) taxes.set(l.tax, (taxes.get(l.tax) ?? 0) + (l.quantity * l.price * l.tax) / 100);
    const tax = [...taxes.values()].reduce((n, t) => n + t, 0);
    return {
      subtotal,
      taxes: [...taxes.entries()].sort(([a], [b]) => a - b),
      total: subtotal + tax,
    };
  }

  export interface BlessInvoiceProps extends BlessExpressionOptions {
    number: string;
    issued: string;
    due?: string;
    from: BlessInvoiceParty;
    to: BlessInvoiceParty;
    lines: BlessInvoiceLine[];
    status?: BlessInvoiceStatus;
    paid?: number;
    notes?: string;
    currency?: string;
    locale?: string;
    labels?: Partial<
      Record<BlessInvoiceStatus, string> & {
        invoice: string;
        from: string;
        to: string;
        issued: string;
        due: string;
        item: string;
        quantity: string;
        price: string;
        amount: string;
        subtotal: string;
        tax: (rate: number) => string;
        total: string;
        paidAmount: string;
        balance: string;
      }
    >;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessInvoice.css";

  let {
    expression,
    expressionMotion,
    number,
    issued,
    due,
    from,
    to,
    lines,
    status = "draft",
    paid = 0,
    notes,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessInvoiceProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessInvoice");
  const text = $derived({
    invoice: "Invoice",
    from: "From",
    to: "Bill to",
    issued: "Issued",
    due: "Due",
    item: "Item",
    quantity: "Qty",
    price: "Price",
    amount: "Amount",
    subtotal: "Subtotal",
    tax: (r: number) => `Tax ${r}%`,
    total: "Total",
    paidAmount: "Paid",
    balance: "Amount due",
    draft: "Draft",
    sent: "Sent",
    paid: "Paid",
    overdue: "Overdue",
    ...pack(),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const totals = $derived(invoiceTotals(lines));
  const day = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));

  const MARK: Record<BlessInvoiceStatus, string> = {
    draft: "○",
    sent: "→",
    paid: "✓",
    overdue: "!",
  };
</script>

<article
  class={["bless-invoice", `is-${status}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-invoice__head">
    <div>
      <h2 class="bless-invoice__title">{text.invoice}</h2>
      <p class="bless-invoice__number">{number}</p>
    </div>
    <p class="bless-invoice__status">
      <span aria-hidden="true">{MARK[status]}</span>
      {text[status]}
    </p>
  </header>
  <div class="bless-invoice__parties">
    <section>
      <h3 class="bless-invoice__label">{text.from}</h3>
      <p>
        <strong>{from.name}</strong>
        {#each from.lines ?? [] as l (l)}
          <br />{l}
        {/each}
      </p>
    </section>
    <section>
      <h3 class="bless-invoice__label">{text.to}</h3>
      <p>
        <strong>{to.name}</strong>
        {#each to.lines ?? [] as l (l)}
          <br />{l}
        {/each}
      </p>
    </section>
    <dl class="bless-invoice__dates">
      <div>
        <dt>{text.issued}</dt>
        <dd><time datetime={issued}>{day(issued)}</time></dd>
      </div>
      {#if due}
        <div>
          <dt>{text.due}</dt>
          <dd><time datetime={due}>{day(due)}</time></dd>
        </div>
      {/if}
    </dl>
  </div>
  <div class="bless-invoice__scroll">
    <table class="bless-invoice__table">
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          <th scope="col">{text.quantity}</th>
          <th scope="col">{text.price}</th>
          <th scope="col">{text.amount}</th>
        </tr>
      </thead>
      <tbody>
        {#each lines as l, i (i)}
          <tr>
            <td>
              {l.description}{#if l.tax}
                <span class="bless-invoice__rate">{" · "}{text.tax(l.tax)}</span>
              {/if}
            </td>
            <td>{l.quantity}</td>
            <td>{money.format(l.price)}</td>
            <td>{money.format(l.quantity * l.price)}</td>
          </tr>
        {/each}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" colspan="3">{text.subtotal}</th>
          <td>{money.format(totals.subtotal)}</td>
        </tr>
        {#each totals.taxes as [rate, amount] (rate)}
          <tr>
            <th scope="row" colspan="3">{text.tax(rate)}</th>
            <td>{money.format(amount)}</td>
          </tr>
        {/each}
        <tr class="is-total">
          <th scope="row" colspan="3">{text.total}</th>
          <td>{money.format(totals.total)}</td>
        </tr>
        {#if paid}
          <tr>
            <th scope="row" colspan="3">{text.paidAmount}</th>
            <td>−{money.format(paid)}</td>
          </tr>
        {/if}
        <tr class="is-due">
          <th scope="row" colspan="3">{text.balance}</th>
          <td>{money.format(Math.max(0, totals.total - paid))}</td>
        </tr>
      </tfoot>
    </table>
  </div>
  {#if notes}
    <div class="bless-invoice__notes">{notes}</div>
  {/if}
</article>
