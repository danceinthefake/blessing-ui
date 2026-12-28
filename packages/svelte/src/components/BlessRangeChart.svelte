<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRangeRow {
    label: string;
    low: number;
    high: number;
    value?: number;
  }

  export interface BlessRangeChartLabels {
    item: string;
    low: string;
    high: string;
    value: string;
  }

  export interface BlessRangeChartProps extends BlessExpressionOptions {
    data: BlessRangeRow[];
    color?: string;
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<BlessRangeChartLabels>;
    class?: string;
    style?: string;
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
  import "@blessing-ui/core/styles/components/BlessRangeChart.css";

  const ROW = 30;

  let {
    expression,
    expressionMotion,
    data,
    color = "chart-1",
    format,
    label = "Chart",
    labels,
    class: className = "",
    style,
    ...rest
  }: BlessRangeChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessRangeChart");
  const text = $derived<BlessRangeChartLabels>({
    item: "Item",
    low: "Low",
    high: "High",
    value: "Mark",
    ...(pack() as Partial<BlessRangeChartLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const xt = $derived.by(() => {
    const vs = data.flatMap((d) => [d.low, d.high]);
    return vs.length ? niceTicks(Math.min(...vs), Math.max(...vs), 5) : [0, 1];
  });
  const labelW = $derived(Math.min(160, 12 + 7 * Math.max(0, ...data.map((d) => d.label.length))));
  const height = $derived(data.length * ROW + 24);
  const px = $derived(scale([xt[0]!, xt.at(-1)!], [labelW + 8, width.value - 12]));
  const marks = $derived(data.some((d) => d.value !== undefined));

  const plotStyle = $derived(
    style ? `--_c:${chartColor(color, 0)};${style}` : `--_c:${chartColor(color, 0)}`,
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-rangechart", className].filter(Boolean).join(" ")}
  style={plotStyle}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each xt as t (t)}
      <g>
        <line class="bless-plot__grid" x1={px(t)} x2={px(t)} y1="0" y2={height - 20} />
        <text class="bless-plot__tick" x={px(t)} y={height - 6} text-anchor="middle">{fmt(t)}</text>
      </g>
    {/each}
    {#each data as d, i (d.label)}
      <g class="bless-rangechart__row">
        <title>{d.label}: {fmt(d.low)} – {fmt(d.high)}</title>
        <text
          class="bless-plot__cat"
          x={labelW}
          y={i * ROW + ROW / 2}
          text-anchor="end"
          dominant-baseline="middle"
        >
          {d.label}
        </text>
        <rect
          class="bless-rangechart__bar"
          x={px(Math.min(d.low, d.high))}
          y={i * ROW + 8}
          width={Math.max(2, Math.abs(px(d.high) - px(d.low)))}
          height={ROW - 16}
        />
        {#if d.value !== undefined}
          <line
            class="bless-rangechart__mark"
            x1={px(d.value)}
            x2={px(d.value)}
            y1={i * ROW + 4}
            y2={i * ROW + ROW - 4}
          />
        {/if}
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          <th scope="col">{text.low}</th>
          <th scope="col">{text.high}</th>
          {#if marks}<th scope="col">{text.value}</th>{/if}
        </tr>
      </thead>
      <tbody>
        {#each data as d (d.label)}
          <tr>
            <th scope="row">{d.label}</th>
            <td>{fmt(d.low)}</td>
            <td>{fmt(d.high)}</td>
            {#if marks}<td>{d.value === undefined ? "–" : fmt(d.value)}</td>{/if}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
