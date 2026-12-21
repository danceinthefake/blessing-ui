<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessHistogramLabels {
    range: string;
    count: string;
  }

  export interface BlessHistogramProps extends BlessExpressionOptions {
    /** the raw values; the chart counts them in bins */
    values: number[];
    /** about how many bins; the edges are round numbers */
    bins?: number;
    color?: string;
    height?: number;
    /** text for a bin edge, for example `(v) => v + " min"` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessHistogramLabels>;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import {
    chartColor,
    histogramBins,
    niceTicks,
    numberText,
    scale,
  } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";

  const PAD = 8;
  const BOTTOM = 22;

  let {
    expression,
    expressionMotion,
    values,
    bins = 10,
    color = "chart-1",
    height = 240,
    format,
    label = "Chart",
    labels,
    class: className = "",
    style: styleAttr = "",
    ...rest
  }: BlessHistogramProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessHistogram");
  const text = $derived<BlessHistogramLabels>({
    range: "Range",
    count: "Count",
    ...(pack() as Partial<BlessHistogramLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const data = $derived(histogramBins(values, bins));
  const yt = $derived(niceTicks(0, Math.max(1, ...data.map((b) => b.count)), 4));
  const frame = $derived({
    x0: 8 + 6 * Math.max(...yt.map((t) => numberText(t).length)),
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });
  const px = $derived(scale([data[0]?.from ?? 0, data.at(-1)?.to ?? 1], [frame.x0, frame.x1]));
  const py = $derived(scale([0, yt.at(-1)!], [frame.y1, frame.y0]));
  const edges = $derived(data.length ? [data[0]!.from, ...data.map((b) => b.to)] : []);
  const figureStyle = $derived(
    [`--_c:${chartColor(color, 0)}`, styleAttr].filter(Boolean).join(";"),
  );

  const range = (b: { from: number; to: number }) => `${fmt(b.from)}–${fmt(b.to)}`;
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-histogram", className].filter(Boolean).join(" ")}
  style={figureStyle}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each yt as t (t)}
      <g>
        <line
          class={t === 0 ? "bless-plot__grid bless-plot__zero" : "bless-plot__grid"}
          x1={frame.x0}
          x2={frame.x1}
          y1={py(t)}
          y2={py(t)}
        />
        <text
          class="bless-plot__tick"
          x={frame.x0 - 6}
          y={py(t)}
          text-anchor="end"
          dominant-baseline="middle"
        >
          {t}
        </text>
      </g>
    {/each}
    {#each edges as e (e)}
      <text
        class="bless-plot__tick"
        x={px(e)}
        y={frame.y1 + 14}
        text-anchor="middle"
        dominant-baseline="middle"
      >
        {fmt(e)}
      </text>
    {/each}
    {#each data as b, i (b.from)}
      {#if b.count}
        <rect
          class="bless-plot__mark"
          style={`--_i:${i}`}
          x={px(b.from) + 0.5}
          y={py(b.count)}
          width={Math.max(1, px(b.to) - px(b.from) - 1)}
          height={py(0) - py(b.count)}
        >
          <title>{range(b)}: {b.count}</title>
        </rect>
      {/if}
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.range}</th>
          <th scope="col">{text.count}</th>
        </tr>
      </thead>
      <tbody>
        {#each data as b (b.from)}
          <tr>
            <th scope="row">{range(b)}</th>
            <td>{b.count}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
