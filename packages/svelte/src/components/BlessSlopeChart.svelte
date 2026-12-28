<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSlopeItem {
    label: string;
    start: number;
    end: number;
    color?: string;
  }

  export interface BlessSlopeChartLabels {
    start: string;
    end: string;
    item: string;
    change: string;
  }

  export interface BlessSlopeChartProps extends BlessExpressionOptions {
    data: BlessSlopeItem[];
    height?: number;
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<BlessSlopeChartLabels>;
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
  import "@blessing-ui/core/styles/components/BlessSlopeChart.css";

  const TOP = 28;

  let {
    expression,
    expressionMotion,
    data,
    height = 300,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessSlopeChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessSlopeChart");
  const text = $derived<BlessSlopeChartLabels>({
    start: "Before",
    end: "After",
    item: "Item",
    change: "Change",
    ...(pack() as Partial<BlessSlopeChartLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const yt = $derived.by(() => {
    const vs = data.flatMap((d) => [d.start, d.end]);
    return vs.length ? niceTicks(Math.min(...vs), Math.max(...vs), 4) : [0, 1];
  });
  const py = $derived(scale([yt[0]!, yt.at(-1)!], [height - 12, TOP]));
  const side = $derived(
    Math.min(170, 24 + 7 * Math.max(0, ...data.map((d) => d.label.length + fmt(d.start).length))),
  );
  const x0 = $derived(side);
  const x1 = $derived(Math.max(side + 80, width.value - 70));

  const lines = $derived(
    data.map((d) => {
      const up = d.end >= d.start;
      return {
        ...d,
        up,
        color: d.color
          ? chartColor(d.color, 0)
          : up
            ? chartColor(undefined, 0)
            : "var(--bless-color-text-muted)",
      };
    }),
  );

  const sign = (n: number) => (n > 0 ? "+" : n < 0 ? "−" : "±");
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-slope", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox="0 0 {width.value} {height}" {height} class="bless-plot__svg" aria-hidden="true">
    <text class="bless-plot__cat bless-slope__col" x={x0} y="12" text-anchor="middle">
      {text.start}
    </text>
    <text class="bless-plot__cat bless-slope__col" x={x1} y="12" text-anchor="middle">
      {text.end}
    </text>
    <line class="bless-plot__grid" x1={x0} x2={x0} y1={TOP - 6} y2={height - 6} />
    <line class="bless-plot__grid" {x1} x2={x1} y1={TOP - 6} y2={height - 6} />
    {#each lines as l (l.label)}
      <g
        class={["bless-slope__line", !l.up ? "is-down" : ""].filter(Boolean).join(" ")}
        style:--_c={l.color}
      >
        <title>{l.label}: {fmt(l.start)} → {fmt(l.end)}</title>
        <line x1={x0} x2={x1} y1={py(l.start)} y2={py(l.end)} />
        <circle cx={x0} cy={py(l.start)} r="4" />
        <circle cx={x1} cy={py(l.end)} r="4" />
        <text
          class="bless-plot__tick"
          x={x0 - 10}
          y={py(l.start)}
          text-anchor="end"
          dominant-baseline="middle"
        >
          <tspan class="bless-slope__name">{l.label}</tspan>
          {fmt(l.start)}
        </text>
        <text class="bless-plot__tick" x={x1 + 10} y={py(l.end)} dominant-baseline="middle">
          {fmt(l.end)}
        </text>
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          <th scope="col">{text.start}</th>
          <th scope="col">{text.end}</th>
          <th scope="col">{text.change}</th>
        </tr>
      </thead>
      <tbody>
        {#each data as d (d.label)}
          <tr>
            <th scope="row">{d.label}</th>
            <td>{fmt(d.start)}</td>
            <td>{fmt(d.end)}</td>
            <td>{sign(d.end - d.start)}{fmt(Math.abs(d.end - d.start))}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
