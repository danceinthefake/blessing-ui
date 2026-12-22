<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPayLine {
    label: string;
    amount: number;
  }

  export interface BlessPayslipLabels {
    title: string;
    employee: string;
    period: string;
    payDate: string;
    earnings: string;
    deductions: string;
    totalEarnings: string;
    totalDeductions: string;
    net: string;
  }

  export interface BlessPayslipProps extends BlessExpressionOptions {
    employee: { name: string; id?: string; role?: string };
    company?: string;
    /** the pay period, as text, for example "November 2026" */
    period: string;
    /** the pay day, as text */
    payDate?: string;
    earnings: BlessPayLine[];
    deductions?: BlessPayLine[];
    currency?: string;
    locale?: string;
    labels?: Partial<BlessPayslipLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPayslip.css";

  let {
    expression,
    expressionMotion,
    employee,
    company,
    period,
    payDate,
    earnings,
    deductions = [],
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessPayslipProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPayslip");
  const text = $derived<BlessPayslipLabels>({
    title: "Payslip",
    employee: "Employee",
    period: "Period",
    payDate: "Pay day",
    earnings: "Earnings",
    deductions: "Deductions",
    totalEarnings: "Total earnings",
    totalDeductions: "Total deductions",
    net: "Net pay",
    ...(pack() as Partial<BlessPayslipLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const sum = (l: BlessPayLine[]) => l.reduce((n, x) => n + x.amount, 0);
  const earned = $derived(sum(earnings));
  const deducted = $derived(sum(deductions));
</script>

<article
  class={["bless-payslip", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-payslip__head">
    <div>
      <h2 class="bless-payslip__title">{text.title}</h2>
      {#if company}
        <p class="bless-payslip__company">{company}</p>
      {/if}
    </div>
    <dl class="bless-payslip__facts">
      <div>
        <dt>{text.employee}</dt>
        <dd>
          {employee.name}{#if employee.id}{" "}· {employee.id}{/if}{#if employee.role}<br
            />{employee.role}{/if}
        </dd>
      </div>
      <div>
        <dt>{text.period}</dt>
        <dd>{period}</dd>
      </div>
      {#if payDate}
        <div>
          <dt>{text.payDate}</dt>
          <dd>{payDate}</dd>
        </div>
      {/if}
    </dl>
  </header>
  <div class="bless-payslip__cols">
    <table class="bless-payslip__table">
      <caption>{text.earnings}</caption>
      <tbody>
        {#each earnings as l (l.label)}
          <tr>
            <th scope="row">{l.label}</th>
            <td>{money.format(l.amount)}</td>
          </tr>
        {/each}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">{text.totalEarnings}</th>
          <td>{money.format(earned)}</td>
        </tr>
      </tfoot>
    </table>
    {#if deductions.length}
      <table class="bless-payslip__table">
        <caption>{text.deductions}</caption>
        <tbody>
          {#each deductions as l (l.label)}
            <tr>
              <th scope="row">{l.label}</th>
              <td>−{money.format(l.amount)}</td>
            </tr>
          {/each}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">{text.totalDeductions}</th>
            <td>−{money.format(deducted)}</td>
          </tr>
        </tfoot>
      </table>
    {/if}
  </div>
  <div class="bless-payslip__net">
    <span>{text.net}</span>
    <strong>{money.format(earned - deducted)}</strong>
  </div>
</article>
