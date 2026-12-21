<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSwarmPoint {
    value: number;
    /** shown on hover */
    label?: string;
    /** the key of its group, for the color */
    group?: string;
  }

  export interface BlessBeeswarmLabels {
    group: string;
    count: string;
    min: string;
    median: string;
    max: string;
    all: string;
  }

  export interface BlessBeeswarmProps extends BlessExpressionOptions {
    data: (BlessSwarmPoint | number)[];
    /** the names and colors of the groups */
    groups?: { key: string; label: string; color?: string }[];
    /** the radius of a dot in pixels */
    radius?: number;
    height?: number;
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessBeeswarmLabels>;
    class?: string;
    [key: string]: unknown;
  }

  /**
   * Moves dots up and down from a center line, so that dots of radius `r` at the given x do not overlap.
   * A greedy swarm, as in the beeswarm package for R by Aron Eklund: in order of x, each dot takes the
   * free place nearest to the line. Returns the y offset of each dot, in the input order.
   */
  export function swarm(xs: number[], r: number): number[] {
    const order = xs.map((x, i) => [x, i] as const).sort((a, b) => a[0] - b[0]);
    const placed: { x: number; y: number }[] = [];
    const out: number[] = new Array(xs.length).fill(0);
    const d = 2 * r;
    for (const [x, i] of order) {
      const near = placed.filter((p) => x - p.x < d);
      let y = 0;
      for (let k = 0; ; k++) {
        // Try 0, +d', -d', +2d', ... in small steps.
        const cand = (k % 2 ? -1 : 1) * Math.ceil(k / 2) * r * 0.5;
        if (near.every((p) => (p.x - x) ** 2 + (p.y - cand) ** 2 >= d * d - 1e-6)) {
          y = cand;
          break;
        }
      }
      placed.push({ x, y });
      out[i] = y;
    }
    return out;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import {
    chartColor,
    niceTicks,
    numberText,
    quantile,
    scale,
  } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/components/BlessBeeswarm.css";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";

  const BOTTOM = 22;

  let {
    expression,
    expressionMotion,
    data,
    groups = [],
    radius = 5,
    height = 200,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessBeeswarmProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessBeeswarm");
  const text = $derived<BlessBeeswarmLabels>({
    group: "Group",
    count: "Count",
    min: "Lowest",
    median: "Median",
    max: "Highest",
    all: "All",
    ...(pack() as Partial<BlessBeeswarmLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const points = $derived(
    data
      .map((d) => (typeof d === "number" ? { value: d } : d))
      .filter((p) => Number.isFinite(p.value)),
  );

  const xt = $derived.by(() => {
    const vs = points.map((p) => p.value);
    return vs.length ? niceTicks(Math.min(...vs), Math.max(...vs), 6) : [0, 1];
  });

  const px = $derived(scale([xt[0]!, xt.at(-1)!], [12, width.value - 12]));
  const mid = $derived((height - BOTTOM) / 2);

  const dots = $derived.by(() => {
    const xs = points.map((p) => px(p.value));
    const ys = swarm(xs, radius);
    return points.map((p, i) => {
      const g = groups.findIndex((x) => x.key === p.group);
      return {
        ...p,
        x: xs[i]!,
        y: mid + ys[i]!,
        color: chartColor(g < 0 ? undefined : groups[g]!.color, Math.max(0, g)),
      };
    });
  });

  const summary = $derived.by(() => {
    const sets = groups.length
      ? groups.map((g) => ({
          name: g.label,
          vs: points.filter((p) => p.group === g.key).map((p) => p.value),
        }))
      : [{ name: text.all, vs: points.map((p) => p.value) }];
    return sets.map((s) => {
      const v = [...s.vs].sort((a, b) => a - b);
      return {
        name: s.name,
        n: v.length,
        min: v[0],
        med: v.length ? quantile(v, 0.5) : undefined,
        max: v.at(-1),
      };
    });
  });

  const show = (v: number | undefined) => (v === undefined ? "–" : fmt(v));
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-swarm", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  {#if groups.length}
    <ul class="bless-swarm__legend" aria-hidden="true">
      {#each groups as g, i (g.key)}
        <li><i style={`background:${chartColor(g.color, i)}`}></i>{g.label}</li>
      {/each}
    </ul>
  {/if}
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each xt as t (t)}
      <g>
        <line class="bless-plot__grid" x1={px(t)} x2={px(t)} y1="0" y2={height - BOTTOM} />
        <text class="bless-plot__tick" x={px(t)} y={height - 6} text-anchor="middle">
          {fmt(t)}
        </text>
      </g>
    {/each}
    {#each dots as d, i (i)}
      <circle class="bless-swarm__dot" cx={d.x} cy={d.y} r={radius} style={`--_c:${d.color}`}>
        <title>{d.label ? `${d.label}: ` : ""}{fmt(d.value)}</title>
      </circle>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.group}</th>
          <th scope="col">{text.count}</th>
          <th scope="col">{text.min}</th>
          <th scope="col">{text.median}</th>
          <th scope="col">{text.max}</th>
        </tr>
      </thead>
      <tbody>
        {#each summary as s (s.name)}
          <tr>
            <th scope="row">{s.name}</th>
            <td>{s.n}</td>
            <td>{show(s.min)}</td>
            <td>{show(s.med)}</td>
            <td>{show(s.max)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
