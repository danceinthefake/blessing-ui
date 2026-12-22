<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessChartRow, BlessChartSeries } from "@blessing-ui/core/helpers/chart";

  export interface BlessMarimekkoLabels {
    column: string;
    share: string;
  }

  export interface BlessMarimekkoProps extends BlessExpressionOptions {
    /** one column for each row, with a value for each series */
    data: BlessChartRow[];
    /** the field with the name of the column */
    x: string;
    /** the parts of each column, from the bottom up */
    series: BlessChartSeries[];
    height?: number;
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessMarimekkoLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessMarimekko.css";

  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 0 });
  const num = (r: BlessChartRow, k: string) => Math.max(0, Number(r[k]) || 0);

  let {
    expression,
    expressionMotion,
    data,
    x,
    series,
    height = 280,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessMarimekkoProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMarimekko");
  const text = $derived<BlessMarimekkoLabels>({
    column: "Column",
    share: "Share of all",
    ...(pack() as Partial<BlessMarimekkoLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);

  const cols = $derived.by(() => {
    const totals = data.map((r) => series.reduce((n, s) => n + num(r, s.key), 0));
    const all = totals.reduce((a, b) => a + b, 0) || 1;
    return data.map((r, i) => ({
      name: String(r[x] ?? ""),
      share: totals[i]! / all,
      parts: series.map((s, k) => ({
        key: s.key,
        name: s.label ?? s.key,
        value: num(r, s.key),
        share: totals[i] ? num(r, s.key) / totals[i]! : 0,
        color: chartColor(s.color, k),
      })),
    }));
  });
</script>

<figure
  class={["bless-mekko", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-mekko__legend" aria-hidden="true">
    {#each series as s, k (s.key)}
      <li>
        <i style={`background: ${chartColor(s.color, k)}`}></i>{s.label ?? s.key}
      </li>
    {/each}
  </ul>
  <div class="bless-mekko__plot" style={`block-size: ${height}px`} aria-hidden="true">
    {#each cols as c, i (i)}
      <div
        class="bless-mekko__col"
        style={`flex-grow: ${c.share}`}
        title={`${c.name}: ${pct.format(c.share)}`}
      >
        {#each [...c.parts].reverse() as p (p.key)}
          <span
            class="bless-mekko__part"
            style={`flex-grow: ${p.share}; --_c: ${p.color}`}
            title={`${c.name} · ${p.name}: ${fmt(p.value)} (${pct.format(p.share)})`}
          >
            {#if p.share >= 0.12 && c.share >= 0.08}
              <span class="bless-mekko__pct">{pct.format(p.share)}</span>
            {/if}
          </span>
        {/each}
      </div>
    {/each}
  </div>
  <div class="bless-mekko__axis" aria-hidden="true">
    {#each cols as c, i (i)}
      <span style={`flex-grow: ${c.share}`}>
        {c.name} <b>{pct.format(c.share)}</b>
      </span>
    {/each}
  </div>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.column}</th>
          {#each series as s (s.key)}
            <th scope="col">{s.label ?? s.key}</th>
          {/each}
          <th scope="col">{text.share}</th>
        </tr>
      </thead>
      <tbody>
        {#each cols as c, i (i)}
          <tr>
            <th scope="row">{c.name}</th>
            {#each c.parts as p (p.key)}
              <td>{fmt(p.value)} ({pct.format(p.share)})</td>
            {/each}
            <td>{pct.format(c.share)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
