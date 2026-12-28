<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessScatterPoint {
    x: number;
    y: number;
    /** makes a bubble: the area of the dot grows with it */
    size?: number;
    /** the name of the point, in the hover and the table */
    label?: string;
    /** the id of the group in `groups`, for its color */
    group?: string;
  }

  export interface BlessScatterGroup {
    id: string;
    label?: string;
    color?: string;
  }

  export interface BlessScatterChartLabels {
    point: string;
    group: string;
    size: string;
  }

  export interface BlessScatterChartProps extends BlessExpressionOptions {
    points: BlessScatterPoint[];
    /** the names and colors of the groups, in the order of the legend */
    groups?: BlessScatterGroup[];
    /** the name of each axis, under it and in the table */
    xLabel?: string;
    yLabel?: string;
    height?: number;
    /** text for a y value; `formatX` for an x value */
    format?: (v: number) => string;
    formatX?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessScatterChartLabels>;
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
  import "@blessing-ui/core/styles/components/BlessScatterChart.css";

  const PAD = 12;
  const BOTTOM = 40;

  let {
    expression,
    expressionMotion,
    points,
    groups = [],
    xLabel = "x",
    yLabel = "y",
    height = 280,
    format,
    formatX,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessScatterChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessScatterChart");
  const text = $derived<BlessScatterChartLabels>({
    point: "Point",
    group: "Group",
    size: "Size",
    ...(pack() as Partial<BlessScatterChartLabels>),
    ...labels,
  });
  const fy = $derived(format ?? numberText);
  const fx = $derived(formatX ?? numberText);

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const valid = $derived(points.filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y)));
  const range = (vs: number[]) =>
    vs.length ? niceTicks(Math.min(...vs), Math.max(...vs)) : [0, 1];
  const xt = $derived(range(valid.map((p) => p.x)));
  const yt = $derived(range(valid.map((p) => p.y)));

  const frame = $derived({
    x0: 22 + 6 * Math.max(...yt.map((t) => fy(t).length)),
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });
  const px = $derived(scale([xt[0]!, xt.at(-1)!], [frame.x0, frame.x1]));
  const py = $derived(scale([yt[0]!, yt.at(-1)!], [frame.y1, frame.y0]));

  function groupOf(id?: string) {
    return groups.findIndex((g) => g.id === id);
  }

  const hasSize = $derived(valid.some((p) => p.size != null));
  const maxSize = $derived(Math.max(1e-9, ...valid.map((p) => Math.abs(p.size ?? 0))));
  const hasLabel = $derived(valid.some((p) => p.label));

  const dots = $derived(
    valid
      .map((p, i) => {
        const g = groupOf(p.group);
        return {
          key: i,
          cx: px(p.x),
          cy: py(p.y),
          r: hasSize ? 3 + 15 * Math.sqrt(Math.abs(p.size ?? 0) / maxSize) : 4,
          color: chartColor(groups[g]?.color, Math.max(0, g)),
          title: `${p.label ? `${p.label}: ` : ""}${xLabel} ${fx(p.x)}, ${yLabel} ${fy(p.y)}${p.size != null ? `, ${text.size} ${fy(p.size)}` : ""}`,
        };
      })
      .sort((a, b) => b.r - a.r),
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-scatter", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox="0 0 {width.value} {height}" {height} class="bless-plot__svg" aria-hidden="true">
    {#each yt as t (t)}
      <g>
        <line
          class="bless-plot__grid"
          class:bless-plot__zero={t === 0}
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
          {fy(t)}
        </text>
      </g>
    {/each}
    {#each xt as t (t)}
      <g>
        <line
          class="bless-plot__grid"
          class:bless-plot__zero={t === 0}
          x1={px(t)}
          x2={px(t)}
          y1={frame.y0}
          y2={frame.y1}
        />
        <text
          class="bless-plot__tick"
          x={px(t)}
          y={frame.y1 + 14}
          text-anchor="middle"
          dominant-baseline="middle"
        >
          {fx(t)}
        </text>
      </g>
    {/each}
    <text class="bless-plot__cat" x={(frame.x0 + frame.x1) / 2} y={height - 6} text-anchor="middle">
      {xLabel}
    </text>
    <text
      class="bless-plot__cat"
      transform="translate(10 {(frame.y0 + frame.y1) / 2}) rotate(-90)"
      text-anchor="middle"
      dominant-baseline="middle"
    >
      {yLabel}
    </text>
    {#each dots as d, i (d.key)}
      <circle
        class="bless-plot__mark bless-scatter__dot"
        cx={d.cx}
        cy={d.cy}
        r={d.r}
        style:--_c={d.color}
        style:--_i={i}
      >
        <title>{d.title}</title>
      </circle>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          {#if hasLabel}
            <th scope="col">{text.point}</th>
          {/if}
          {#if groups.length}
            <th scope="col">{text.group}</th>
          {/if}
          <th scope="col">{xLabel}</th>
          <th scope="col">{yLabel}</th>
          {#if hasSize}
            <th scope="col">{text.size}</th>
          {/if}
        </tr>
      </thead>
      <tbody>
        {#each valid as p, i (i)}
          <tr>
            {#if hasLabel}
              <td>{p.label}</td>
            {/if}
            {#if groups.length}
              <td>{groups[groupOf(p.group)]?.label ?? p.group}</td>
            {/if}
            <td>{fx(p.x)}</td>
            <td>{fy(p.y)}</td>
            {#if hasSize}
              <td>{p.size == null ? "–" : fy(p.size)}</td>
            {/if}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
