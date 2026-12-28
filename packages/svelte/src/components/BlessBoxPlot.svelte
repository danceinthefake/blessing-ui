<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessBoxGroup {
    label: string;
    /** the raw values; the chart computes the quartiles */
    values: number[];
    color?: string;
  }

  export interface BlessBoxPlotLabels {
    group: string;
    min: string;
    q1: string;
    median: string;
    q3: string;
    max: string;
    outliers: string;
  }

  export interface BlessBoxPlotProps extends BlessExpressionOptions {
    groups: BlessBoxGroup[];
    height?: number;
    /** text for one value, for example `(v) => v + " ms"` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessBoxPlotLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import {
    boxStats,
    chartColor,
    niceTicks,
    numberText,
    scale,
  } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessBoxPlot.css";

  let {
    expression,
    expressionMotion,
    groups,
    height = 280,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessBoxPlotProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessBoxPlot");
  const text = $derived<BlessBoxPlotLabels>({
    group: "Group",
    min: "Low",
    q1: "Lower quartile",
    median: "Median",
    q3: "Upper quartile",
    max: "High",
    outliers: "Outliers",
    ...(pack() as Partial<BlessBoxPlotLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement>();
  const width = useWidth(() => box);

  const stats = $derived(groups.map((g) => boxStats(g.values)));
  const ticks = $derived.by(() => {
    const all = stats.flatMap((s) => (s ? [s.min, s.max, ...s.outliers] : []));
    return all.length ? niceTicks(Math.min(...all), Math.max(...all)) : [0, 1];
  });

  const PAD = 8;
  const BOTTOM = 22;
  const frame = $derived({
    x0: 8 + 6 * Math.max(...ticks.map((t) => fmt(t).length)),
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });
  const py = $derived(scale([ticks[0]!, ticks.at(-1)!], [frame.y1, frame.y0]));
  const slot = $derived((frame.x1 - frame.x0) / Math.max(1, groups.length));

  const boxes = $derived(
    groups.map((g, i) => {
      const s = stats[i];
      const mid = frame.x0 + (i + 0.5) * slot;
      const half = Math.min(36, slot * 0.3);
      return {
        key: i,
        label: g.label,
        mid,
        half,
        color: chartColor(g.color, i),
        s: s && {
          ...s,
          y: {
            min: py(s.min),
            q1: py(s.q1),
            median: py(s.median),
            q3: py(s.q3),
            max: py(s.max),
          },
          out: s.outliers.map((v) => ({ v, y: py(v) })),
          title: `${g.label}: ${text.median} ${fmt(s.median)}, ${text.q1} ${fmt(s.q1)}, ${text.q3} ${fmt(s.q3)}, ${text.min} ${fmt(s.min)}, ${text.max} ${fmt(s.max)}`,
        },
      };
    }),
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-boxplot", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each ticks as t (t)}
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
          {fmt(t)}
        </text>
      </g>
    {/each}
    {#each boxes as b (b.key)}
      <g style={`--_c: ${b.color}`}>
        <text
          class="bless-plot__cat"
          x={b.mid}
          y={frame.y1 + 14}
          text-anchor="middle"
          dominant-baseline="middle"
        >
          {b.label}
        </text>
        {#if b.s}
          <g class="bless-boxplot__group">
            <title>{b.s.title}</title>
            <line
              class="bless-boxplot__whisker"
              x1={b.mid}
              x2={b.mid}
              y1={b.s.y.max}
              y2={b.s.y.q3}
            />
            <line
              class="bless-boxplot__whisker"
              x1={b.mid}
              x2={b.mid}
              y1={b.s.y.q1}
              y2={b.s.y.min}
            />
            <line
              class="bless-boxplot__whisker"
              x1={b.mid - b.half / 2}
              x2={b.mid + b.half / 2}
              y1={b.s.y.max}
              y2={b.s.y.max}
            />
            <line
              class="bless-boxplot__whisker"
              x1={b.mid - b.half / 2}
              x2={b.mid + b.half / 2}
              y1={b.s.y.min}
              y2={b.s.y.min}
            />
            <rect
              class="bless-boxplot__box"
              x={b.mid - b.half}
              y={b.s.y.q3}
              width={b.half * 2}
              height={Math.max(1, b.s.y.q1 - b.s.y.q3)}
            />
            <line
              class="bless-boxplot__median"
              x1={b.mid - b.half}
              x2={b.mid + b.half}
              y1={b.s.y.median}
              y2={b.s.y.median}
            />
            {#each b.s.out as o, k (k)}
              <circle class="bless-boxplot__out" cx={b.mid} cy={o.y} r="3" />
            {/each}
          </g>
        {/if}
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.group}</th>
          <th scope="col">{text.min}</th>
          <th scope="col">{text.q1}</th>
          <th scope="col">{text.median}</th>
          <th scope="col">{text.q3}</th>
          <th scope="col">{text.max}</th>
          <th scope="col">{text.outliers}</th>
        </tr>
      </thead>
      <tbody>
        {#each boxes as b (b.key)}
          <tr>
            <th scope="row">{b.label}</th>
            {#if b.s}
              <td>{fmt(b.s.min)}</td>
              <td>{fmt(b.s.q1)}</td>
              <td>{fmt(b.s.median)}</td>
              <td>{fmt(b.s.q3)}</td>
              <td>{fmt(b.s.max)}</td>
              <td>{b.s.outliers.map(fmt).join(", ") || "–"}</td>
            {:else}
              <td colspan="6">–</td>
            {/if}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
