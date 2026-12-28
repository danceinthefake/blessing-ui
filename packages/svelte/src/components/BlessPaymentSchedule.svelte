<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPaymentRow {
    n: number;
    /** YYYY-MM */
    month: string;
    payment: number;
    principal: number;
    interest: number;
    balance: number;
  }

  /**
   * The schedule of a loan with equal monthly payments: the annuity formula
   * P · r / (1 − (1 + r)^−n), with r the monthly rate. A rate of 0 splits the principal evenly.
   */
  export function amortize(principal: number, yearlyRate: number, months: number, start: string) {
    const r = yearlyRate / 100 / 12;
    const pay = r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
    const [y, m] = start.split("-").map(Number) as [number, number];
    const rows: BlessPaymentRow[] = [];
    let balance = principal;
    for (let i = 0; i < months; i++) {
      const interest = balance * r;
      // the last payment takes what is left, so the balance ends at exactly 0
      const part = i === months - 1 ? balance : pay - interest;
      balance -= part;
      const d = new Date(Date.UTC(y, m - 1 + i, 1));
      rows.push({
        n: i + 1,
        month: d.toISOString().slice(0, 7),
        payment: part + interest,
        principal: part,
        interest,
        balance: Math.max(0, balance),
      });
    }
    return rows;
  }

  export interface BlessPaymentScheduleLabels {
    title: string;
    number: string;
    month: string;
    payment: string;
    principal: string;
    interest: string;
    balance: string;
    paid: string;
    totals: (paid: string, interest: string) => string;
  }

  export interface BlessPaymentScheduleProps extends BlessExpressionOptions {
    principal: number;
    /** the yearly interest rate in percent */
    rate: number;
    months: number;
    /** the month of the first payment, YYYY-MM */
    start: string;
    /** how many payments are already paid */
    paid?: number;
    currency?: string;
    locale?: string;
    labels?: Partial<BlessPaymentScheduleLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPaymentSchedule.css";

  let {
    expression,
    expressionMotion,
    principal,
    rate,
    months,
    start,
    paid = 0,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessPaymentScheduleProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPaymentSchedule");
  const text = $derived<BlessPaymentScheduleLabels>({
    title: "Payment schedule",
    number: "No.",
    month: "Month",
    payment: "Payment",
    principal: "Principal",
    interest: "Interest",
    balance: "Balance",
    paid: "paid",
    totals: (p: string, i: string) => `You pay ${p} in all, of which ${i} is interest.`,
    ...(pack() as Partial<BlessPaymentScheduleLabels>),
    ...labels,
  });

  const rows = $derived(amortize(principal, rate, months, start));
  const money = $derived(moneyFormat(locale, currency));
  const monthName = $derived(
    new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }),
  );
  const total = $derived(rows.reduce((n, r) => n + r.payment, 0));
  const interest = $derived(rows.reduce((n, r) => n + r.interest, 0));
</script>

<div
  class={["bless-payments", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-payments__totals">
    {text.totals(money.format(total), money.format(interest))}
  </p>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
  <div class="bless-payments__scroll" tabindex="0" role="region" aria-label={text.title}>
    <table class="bless-payments__table">
      <thead>
        <tr>
          <th scope="col">{text.number}</th>
          <th scope="col">{text.month}</th>
          <th scope="col">{text.payment}</th>
          <th scope="col">{text.principal}</th>
          <th scope="col">{text.interest}</th>
          <th scope="col">{text.balance}</th>
        </tr>
      </thead>
      <tbody class="bless-stagger">
        {#each rows as r (r.n)}
          <tr class={r.n <= paid ? "is-paid" : undefined}>
            <th scope="row">
              {r.n}{#if r.n <= paid}<span class="bless-payments__paid">
                  {" ✓ "}{text.paid}
                </span>{/if}
            </th>
            <td>{monthName.format(new Date(`${r.month}-01T00:00:00Z`))}</td>
            <td>{money.format(r.payment)}</td>
            <td>{money.format(r.principal)}</td>
            <td>{money.format(r.interest)}</td>
            <td>{money.format(r.balance)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
