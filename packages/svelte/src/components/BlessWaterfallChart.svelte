<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWaterfallStep {
    label: string;
    /** the change in this step; leave it out on a total */
    value?: number;
    /** a bar from zero to the sum so far, such as the start or the end */
    total?: boolean;
  }

  export interface BlessWaterfallChartLabels {
    step: string;
    change: string;
    total: string;
  }

  export interface BlessWaterfallChartProps extends BlessExpressionOptions {
    steps: BlessWaterfallStep[];
    height?: number;
    /** text for one value, for example `(v) => "$" + v` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessWaterfallChartLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { niceTicks, numberText, scale } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessWaterfallChart.css";

  const PAD = 8;
  const BOTTOM = 22;

  let {
    expression,
    expressionMotion,
    steps,
    height = 280,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessWaterfallChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessWaterfallChart");
  const text = $derived<BlessWaterfallChartLabels>({
    step: "Step",
    change: "Change",
    total: "Total",
    ...(pack() as Partial<BlessWaterfallChartLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  const signed = (v: number) => (v > 0 ? `+${fmt(v)}` : fmt(v));

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  // each step from the sum before it to the sum after it; a total from zero
  const bars = $derived.by(() => {
    let sum = 0;
    return steps.map((s) => {
      const v = Number.isFinite(s.value) ? s.value! : 0;
      const from = s.total ? 0 : sum;
      if (!s.total) sum += v;
      return {
        ...s,
        from,
        to: sum,
        change: s.total ? undefined : v,
        kind: s.total ? "total" : v < 0 ? "down" : "up",
      };
    });
  });

  const ticks = $derived.by(() => {
    const all = bars.flatMap((b) => [b.from, b.to]);
    return niceTicks(Math.min(0, ...all), Math.max(0, ...all));
  });

  const frame = $derived({
    x0: 8 + 6 * Math.max(...ticks.map((t) => fmt(t).length)),
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });

  const py = $derived(scale([ticks[0]!, ticks.at(-1)!], [frame.y1, frame.y0]));
  const band = $derived((frame.x1 - frame.x0) / Math.max(1, steps.length));
  const barW = $derived(band * 0.7);
  const left = (i: number) => frame.x0 + i * band + band * 0.15;
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-waterfall", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each ticks as t (t)}
      <g>
        <line
          class={["bless-plot__grid", t === 0 ? "bless-plot__zero" : ""].filter(Boolean).join(" ")}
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
    {#each bars as b, i (i)}
      <g>
        <rect
          class={`bless-plot__mark bless-waterfall__bar bless-waterfall__bar--${b.kind}`}
          style={`--_i:${i}`}
          x={left(i)}
          y={Math.min(py(b.from), py(b.to))}
          width={barW}
          height={Math.max(1, Math.abs(py(b.to) - py(b.from)))}
        >
          <title>{b.label}: {b.change === undefined ? fmt(b.to) : signed(b.change)}</title>
        </rect>
        <!-- a line from the end of this bar to the start of the next one -->
        {#if i < bars.length - 1}
          <line
            class="bless-waterfall__link"
            x1={left(i) + barW}
            x2={left(i + 1)}
            y1={py(b.to)}
            y2={py(b.to)}
          />
        {/if}
        <text
          class="bless-plot__cat"
          x={left(i) + barW / 2}
          y={frame.y1 + 14}
          text-anchor="middle"
          dominant-baseline="middle"
        >
          {b.label}
        </text>
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.step}</th>
          <th scope="col">{text.change}</th>
          <th scope="col">{text.total}</th>
        </tr>
      </thead>
      <tbody>
        {#each bars as b, i (i)}
          <tr>
            <th scope="row">{b.label}</th>
            <td>{b.change === undefined ? "–" : signed(b.change)}</td>
            <td>{fmt(b.to)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
