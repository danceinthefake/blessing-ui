<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessChartRow, BlessChartSeries } from "@blessing-ui/core/helpers/chart";

  /** The rank of each key in each row: 1 is the highest value (or the lowest, with `lower`). Ties share a rank. */
  export function bumpRanks(
    rows: Record<string, unknown>[],
    keys: string[],
    lower = false,
  ): Record<string, number>[] {
    return rows.map((r) => {
      const vals = keys.map((k) => ({ k, v: Number(r[k]) || 0 }));
      const sorted = [...vals].sort((a, b) => (lower ? a.v - b.v : b.v - a.v));
      const out: Record<string, number> = {};
      sorted.forEach((s, i) => {
        out[s.k] = i && sorted[i - 1]!.v === s.v ? out[sorted[i - 1]!.k]! : i + 1;
      });
      return out;
    });
  }

  export interface BlessBumpChartLabels {
    step: string;
    rank: (rank: number, value: string) => string;
  }

  export interface BlessBumpChartProps extends BlessExpressionOptions {
    /** one row for each step, in order, with a value for each series */
    data: BlessChartRow[];
    /** the field of a row with the text of its step */
    x: string;
    series: BlessChartSeries[];
    /** a lower value ranks higher, for example a time */
    lower?: boolean;
    height?: number;
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessBumpChartLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText, scale } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessBumpChart.css";

  let {
    expression,
    expressionMotion,
    data,
    x,
    series,
    lower = false,
    height = 260,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessBumpChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessBumpChart");
  const text = $derived<BlessBumpChartLabels>({
    step: "Step",
    rank: (r: number, v: string) => `#${r} (${v})`,
    ...(pack() as Partial<BlessBumpChartLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement>();
  const width = useWidth(() => box);

  const ranks = $derived(
    bumpRanks(
      data,
      series.map((s) => s.key),
      lower,
    ),
  );
  const nameW = $derived(
    Math.min(140, 16 + 7 * Math.max(0, ...series.map((s) => (s.label ?? s.key).length))),
  );
  const BOTTOM = 22;
  const px = $derived(scale([0, Math.max(1, data.length - 1)], [28, width.value - nameW]));
  const py = $derived(scale([1, Math.max(2, series.length)], [14, height - BOTTOM - 8]));

  const lines = $derived(
    series.map((s, i) => {
      const pts = ranks.map((r, k) => [px(k), py(r[s.key]!)] as const);
      return {
        key: s.key,
        name: s.label ?? s.key,
        color: chartColor(s.color, i),
        pts,
        d: pts
          .map(([ptX, ptY], k) => `${k ? "L" : "M"}${ptX.toFixed(1)},${ptY.toFixed(1)}`)
          .join(""),
      };
    }),
  );

  const every = $derived(
    Math.max(1, Math.ceil(56 / ((width.value - 28 - nameW) / Math.max(1, data.length - 1)))),
  );

  const rankTicks = $derived(Array.from({ length: series.length }, (_, i) => i + 1));

  function num(r: BlessChartRow, k: string) {
    return Number(r[k]) || 0;
  }
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-bump", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each rankTicks as r (r)}
      <text class="bless-plot__tick" x="4" y={py(r)} dominant-baseline="middle">#{r}</text>
    {/each}
    {#each data as row, k (k)}
      {#if k % every === 0 || k === data.length - 1}
        <text class="bless-plot__tick" x={px(k)} y={height - 8} text-anchor="middle">
          {row[x]}
        </text>
      {/if}
    {/each}
    {#each lines as l (l.key)}
      <g class="bless-bump__line" style={`--_c: ${l.color}`}>
        <title>{l.name}</title>
        <path d={l.d} />
        {#each l.pts as [cx, cy], k (k)}
          <circle {cx} {cy} r="4" />
        {/each}
        {#if l.pts.length}
          <text
            class="bless-bump__name"
            x={l.pts.at(-1)![0] + 10}
            y={l.pts.at(-1)![1]}
            dominant-baseline="middle"
          >
            {l.name}
          </text>
        {/if}
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.step}</th>
          {#each series as s (s.key)}
            <th scope="col">{s.label ?? s.key}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each data as row, k (k)}
          <tr>
            <th scope="row">{row[x]}</th>
            {#each series as s (s.key)}
              <td>{text.rank(ranks[k]![s.key]!, fmt(num(row, s.key)))}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
