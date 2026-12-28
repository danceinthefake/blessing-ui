<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTokenUsage {
    input: number;
    output: number;
    cached?: number;
  }

  export interface BlessTokenPrices {
    input: number;
    output: number;
    cached?: number;
  }

  export function tokenCost(u: BlessTokenUsage, p: BlessTokenPrices) {
    const input = (u.input * p.input) / 1e6;
    const cached = ((u.cached ?? 0) * (p.cached ?? p.input)) / 1e6;
    const output = (u.output * p.output) / 1e6;
    return { input, cached, output, total: input + cached + output };
  }

  export interface BlessTokenCostProps extends BlessExpressionOptions {
    usage: BlessTokenUsage;
    prices: BlessTokenPrices;
    model?: string;
    currency?: string;
    locale?: string;
    labels?: Partial<{
      caption: (model?: string) => string;
      kind: string;
      tokens: string;
      price: string;
      cost: string;
      input: string;
      cached: string;
      output: string;
      total: string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessTokenCost.css";

  let {
    expression,
    expressionMotion,
    usage,
    prices,
    model,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessTokenCostProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTokenCost");
  const text = $derived({
    caption: (m?: string) => (m ? `Cost of the request, ${m}` : "Cost of the request"),
    kind: "Tokens",
    tokens: "Count",
    price: "Price per million",
    cost: "Cost",
    input: "Input",
    cached: "Cached input",
    output: "Output",
    total: "Total",
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  const cost = $derived(tokenCost(usage, prices));
  const num = $derived(new Intl.NumberFormat(locale));

  function money(v: number) {
    const cents = Math.abs(Math.round(v * 100) - v * 100) < 1e-6;
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      ...(cents ? {} : { maximumSignificantDigits: 3 }),
    }).format(v);
  }

  const rows = $derived.by(() => {
    const base = [
      { key: "input" as const, n: usage.input, price: prices.input, cost: cost.input },
      ...(usage.cached
        ? [
            {
              key: "cached" as const,
              n: usage.cached,
              price: prices.cached ?? prices.input,
              cost: cost.cached,
            },
          ]
        : []),
      { key: "output" as const, n: usage.output, price: prices.output, cost: cost.output },
    ];
    return base;
  });

  const allTokens = $derived(rows.reduce((a, r) => a + r.n, 0));
</script>

<table
  class={["bless-tokens", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <caption>{text.caption(model)}</caption>
  <thead>
    <tr>
      <th scope="col">{text.kind}</th>
      <th scope="col" class="is-num">{text.tokens}</th>
      <th scope="col" class="is-num">{text.price}</th>
      <th scope="col" class="is-num">{text.cost}</th>
    </tr>
  </thead>
  <tbody>
    {#each rows as r (r.key)}
      <tr>
        <th scope="row">{text[r.key]}</th>
        <td class="is-num">{num.format(r.n)}</td>
        <td class="is-num">{money(r.price)}</td>
        <td class="is-num">{money(r.cost)}</td>
      </tr>
    {/each}
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">{text.total}</th>
      <td class="is-num">{num.format(allTokens)}</td>
      <td></td>
      <td class="is-num">{money(cost.total)}</td>
    </tr>
  </tfoot>
</table>
