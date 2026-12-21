<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDumbbellRow {
    label: string;
    /** the first value, for example before or the plan */
    start: number;
    /** the second value, for example after or the actual */
    end: number;
  }

  export interface BlessDumbbellLabels {
    start: string;
    end: string;
    row: string;
    change: string;
  }

  export interface BlessDumbbellProps extends BlessExpressionOptions {
    data: BlessDumbbellRow[];
    /** the color of the end dot; the start dot is gray and hollow */
    color?: string;
    /** text for one value, for example `(v) => v + "%"` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessDumbbellLabels>;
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
  import "@blessing-ui/core/styles/components/BlessDumbbell.css";

  let {
    expression,
    expressionMotion,
    data,
    color = "chart-1",
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessDumbbellProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessDumbbell");
  const ROW = 32;

  const text = $derived<BlessDumbbellLabels>({
    start: "Before",
    end: "After",
    row: "Item",
    change: "Change",
    ...(pack() as Partial<BlessDumbbellLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);

  let box = $state<HTMLElement | undefined>(undefined);
  const width = useWidth(() => box);

  const xt = $derived.by(() => {
    const vs = data.flatMap((r) => [r.start, r.end]);
    return vs.length ? niceTicks(Math.min(0, ...vs), Math.max(...vs), 5) : [0, 1];
  });

  // the names sit in a column at the start; about 7 pixels for each letter, at most 160
  const labelW = $derived(Math.min(160, 12 + 7 * Math.max(0, ...data.map((r) => r.label.length))));
  const height = $derived(data.length * ROW + 24);
  const px = $derived(scale([xt[0]!, xt.at(-1)!], [labelW + 8, width.value - 12]));

  function sign(n: number): string {
    if (n > 0) return "+";
    if (n < 0) return "−";
    return "±";
  }

  function change(r: BlessDumbbellRow): string {
    return `${sign(r.end - r.start)}${fmt(Math.abs(r.end - r.start))}`;
  }
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-dumbbell", className].filter(Boolean).join(" ")}
  style:--_c={chartColor(color, 0)}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div class="bless-dumbbell__legend" aria-hidden="true">
    <span><i class="bless-dumbbell__dot is-start"></i>{text.start}</span>
    <span><i class="bless-dumbbell__dot"></i>{text.end}</span>
  </div>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each xt as t (t)}
      <g>
        <line class="bless-plot__grid" x1={px(t)} x2={px(t)} y1="0" y2={height - 20} />
        <text class="bless-plot__tick" x={px(t)} y={height - 8} text-anchor="middle">
          {fmt(t)}
        </text>
      </g>
    {/each}
    {#each data as r, i (r.label)}
      <g class="bless-dumbbell__row">
        <title>
          {r.label}: {text.start}
          {fmt(r.start)}, {text.end}
          {fmt(r.end)}
        </title>
        <text
          class="bless-plot__cat"
          x={labelW}
          y={i * ROW + ROW / 2}
          text-anchor="end"
          dominant-baseline="middle"
        >
          {r.label}
        </text>
        <line
          class="bless-dumbbell__bar"
          x1={px(r.start)}
          x2={px(r.end)}
          y1={i * ROW + ROW / 2}
          y2={i * ROW + ROW / 2}
        />
        <circle class="bless-dumbbell__start" cx={px(r.start)} cy={i * ROW + ROW / 2} r="5" />
        <circle class="bless-dumbbell__end" cx={px(r.end)} cy={i * ROW + ROW / 2} r="6" />
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.row}</th>
          <th scope="col">{text.start}</th>
          <th scope="col">{text.end}</th>
          <th scope="col">{text.change}</th>
        </tr>
      </thead>
      <tbody>
        {#each data as r (r.label)}
          <tr>
            <th scope="row">{r.label}</th>
            <td>{fmt(r.start)}</td>
            <td>{fmt(r.end)}</td>
            <td>{change(r)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
