<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessParetoItem {
    label: string;
    value: number;
  }

  /** The items from high to low, with the running share of the total after each one. */
  export function paretoRows<T extends BlessParetoItem>(items: T[]): (T & { running: number })[] {
    const sorted = [...items].filter((d) => d.value > 0).sort((a, b) => b.value - a.value);
    const total = sorted.reduce((n, d) => n + d.value, 0) || 1;
    let sum = 0;
    return sorted.map((d) => ({ ...d, running: (sum += d.value) / total }));
  }

  export interface BlessParetoLabels {
    item: string;
    value: string;
    running: string;
  }

  export interface BlessParetoProps extends BlessExpressionOptions {
    data: BlessParetoItem[];
    /** the share that marks "the few": a dashed line, and the bars up to it are in full color */
    cut?: number;
    color?: string;
    height?: number;
    /** text for one value, for example `(v) => v + " min"` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessParetoLabels>;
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
  import "@blessing-ui/core/styles/components/BlessPareto.css";

  const BOTTOM = 22;
  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 0 });

  let {
    expression,
    expressionMotion,
    data,
    cut = 0.8,
    color = "chart-1",
    height = 260,
    format,
    label = "Chart",
    labels,
    class: className = "",
    style = "",
    ...rest
  }: BlessParetoProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessPareto");
  const text = $derived<BlessParetoLabels>({
    item: "Item",
    value: "Value",
    running: "Running share",
    ...(pack() as Partial<BlessParetoLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement>();
  const width = useWidth(() => box);

  const rows = $derived(paretoRows(data));
  const yt = $derived(niceTicks(0, Math.max(1, ...rows.map((r) => r.value)), 4));
  const frame = $derived({
    x0: 8 + 6 * Math.max(...yt.map((t) => fmt(t).length)),
    x1: width.value - 34,
    y0: 8,
    y1: height - BOTTOM,
  });
  const py = $derived(scale([0, yt.at(-1)!], [frame.y1, frame.y0]));
  const ps = $derived(scale([0, 1], [frame.y1, frame.y0]));
  const step = $derived((frame.x1 - frame.x0) / Math.max(1, rows.length));
  const cx = (i: number) => frame.x0 + (i + 0.5) * step;

  // the bars up to and with the first one that reaches the cut are "the few"
  const few = $derived.by(() => {
    const i = rows.findIndex((r) => r.running >= cut - 1e-9);
    return i < 0 ? rows.length : i + 1;
  });

  const line = $derived(
    rows.map((r, i) => `${cx(i).toFixed(1)},${ps(r.running).toFixed(1)}`).join(" "),
  );
  const every = $derived(Math.max(1, Math.ceil(56 / step)));
  const mergedStyle = $derived(
    style ? `--_c:${chartColor(color, 0)};${style}` : `--_c:${chartColor(color, 0)}`,
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-pareto", className].filter(Boolean).join(" ")}
  style={mergedStyle}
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
          {fmt(t)}
        </text>
      </g>
    {/each}
    {#each [0, 0.5, 1] as s (s)}
      <text class="bless-plot__tick" x={frame.x1 + 6} y={ps(s)} dominant-baseline="middle">
        {pct.format(s)}
      </text>
    {/each}
    <line class="bless-pareto__cut" x1={frame.x0} x2={frame.x1} y1={ps(cut)} y2={ps(cut)} />
    {#each rows as r, i (i)}
      <rect
        class={["bless-plot__mark", i >= few ? "is-rest" : ""].filter(Boolean).join(" ")}
        style={`--_i:${i}`}
        x={cx(i) - step * 0.35}
        y={py(r.value)}
        width={step * 0.7}
        height={py(0) - py(r.value)}
      >
        <title>{r.label}: {fmt(r.value)} ({pct.format(r.running)})</title>
      </rect>
      {#if i % every === 0}
        <text
          class="bless-plot__tick"
          x={cx(i)}
          y={frame.y1 + 14}
          text-anchor="middle"
          dominant-baseline="middle"
        >
          {r.label}
        </text>
      {/if}
    {/each}
    <polyline class="bless-pareto__line" points={line} />
    {#each rows as r, i (i)}
      <circle class="bless-pareto__dot" cx={cx(i)} cy={ps(r.running)} r="3" />
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          <th scope="col">{text.value}</th>
          <th scope="col">{text.running}</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as r, i (i)}
          <tr>
            <th scope="row">{r.label}</th>
            <td>{fmt(r.value)}</td>
            <td>{pct.format(r.running)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
