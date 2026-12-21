<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessChartRow } from "@blessing-ui/core/helpers/chart";

  export interface BlessParallelAxis {
    key: string;
    label: string;
    format?: (v: number) => string;
  }

  export interface BlessParallelCoordinatesLabels {
    item: string;
  }

  export interface BlessParallelCoordinatesProps extends BlessExpressionOptions {
    /** one line for each row */
    data: BlessChartRow[];
    /** the field with the name of a row */
    name: string;
    /** the axes, left to right; each has its own scale */
    axes: BlessParallelAxis[];
    height?: number;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessParallelCoordinatesLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, niceTicks, numberText, scale } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessParallelCoordinates.css";

  const TOP = 34;
  const BOTTOM = 20;

  let {
    expression,
    expressionMotion,
    data,
    name,
    axes,
    height = 280,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessParallelCoordinatesProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessParallelCoordinates");
  const text = $derived<BlessParallelCoordinatesLabels>({
    item: "Item",
    ...(pack() as Partial<BlessParallelCoordinatesLabels>),
    ...labels,
  });

  let box = $state<HTMLElement>();
  const width = useWidth(() => box);

  const num = (r: BlessChartRow, k: string) => Number(r[k]) || 0;
  const fmtOf = (a: BlessParallelAxis) => a.format ?? numberText;

  const axisX = $derived.by(() => {
    const n = Math.max(1, axes.length - 1);
    return axes.map((_, i) => 40 + (i / n) * (width.value - 80));
  });

  const scales = $derived(
    axes.map((a) => {
      const vs = data.map((r) => num(r, a.key));
      const t = vs.length ? niceTicks(Math.min(...vs), Math.max(...vs), 4) : [0, 1];
      return { lo: t[0]!, hi: t.at(-1)!, y: scale([t[0]!, t.at(-1)!], [height - BOTTOM, TOP]) };
    }),
  );

  const lines = $derived(
    data.map((r, i) => ({
      name: String(r[name] ?? ""),
      color: chartColor(typeof r.color === "string" ? r.color : undefined, i),
      points: axes
        .map((a, k) => `${axisX[k]!.toFixed(1)},${scales[k]!.y(num(r, a.key)).toFixed(1)}`)
        .join(" "),
    })),
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-parallel", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each axes as a, k (a.key)}
      <g>
        <line
          class="bless-parallel__axis"
          x1={axisX[k]}
          x2={axisX[k]}
          y1={TOP}
          y2={height - BOTTOM}
        />
        <text class="bless-plot__cat bless-parallel__name" x={axisX[k]} y="14" text-anchor="middle">
          {a.label}
        </text>
        <text class="bless-plot__tick" x={axisX[k]} y={TOP - 6} text-anchor="middle">
          {fmtOf(a)(scales[k]!.hi)}
        </text>
        <text class="bless-plot__tick" x={axisX[k]} y={height - 6} text-anchor="middle">
          {fmtOf(a)(scales[k]!.lo)}
        </text>
      </g>
    {/each}
    {#each lines as l, i (i)}
      <polyline class="bless-parallel__line" points={l.points} style={`--_c:${l.color}`}>
        <title>{l.name}</title>
      </polyline>
    {/each}
  </svg>
  <ul class="bless-parallel__legend" aria-hidden="true">
    {#each lines as l, i (i)}
      <li><i style={`background:${l.color}`}></i>{l.name}</li>
    {/each}
  </ul>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          {#each axes as a (a.key)}
            <th scope="col">{a.label}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each data as r, i (i)}
          <tr>
            <th scope="row">{r[name]}</th>
            {#each axes as a (a.key)}
              <td>{fmtOf(a)(num(r, a.key))}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
