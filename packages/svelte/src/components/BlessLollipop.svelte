<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLollipopItem {
    label: string;
    value: number;
    /** a token name or any CSS color, to make one item stand out */
    color?: string;
  }

  export interface BlessLollipopLabels {
    item: string;
    value: string;
  }

  export interface BlessLollipopProps extends BlessExpressionOptions {
    data: BlessLollipopItem[];
    /** put the items in order of value, high first */
    sort?: boolean;
    color?: string;
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessLollipopLabels>;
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
  import "@blessing-ui/core/styles/components/BlessLollipop.css";

  const ROW = 28;

  let {
    expression,
    expressionMotion,
    data,
    sort = false,
    color = "chart-1",
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessLollipopProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessLollipop");
  const text = $derived<BlessLollipopLabels>({
    item: "Item",
    value: "Value",
    ...(pack() as Partial<BlessLollipopLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const rows = $derived(sort ? [...data].sort((a, b) => b.value - a.value) : data);
  const xt = $derived.by(() => {
    const vs = rows.map((r) => r.value);
    return vs.length ? niceTicks(Math.min(0, ...vs), Math.max(0, ...vs), 5) : [0, 1];
  });
  const labelW = $derived(Math.min(160, 12 + 7 * Math.max(0, ...rows.map((r) => r.label.length))));
  const height = $derived(rows.length * ROW + 24);
  // room at the end for the value text
  const px = $derived(scale([xt[0]!, xt.at(-1)!], [labelW + 8, width.value - 48]));
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-lollipop", className].filter(Boolean).join(" ")}
  style:--_c={chartColor(color, 0)}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each xt as t (t)}
      <g>
        <line
          class={["bless-plot__grid", t === 0 ? "bless-plot__zero" : ""].filter(Boolean).join(" ")}
          x1={px(t)}
          x2={px(t)}
          y1={0}
          y2={height - 20}
        />
        <text class="bless-plot__tick" x={px(t)} y={height - 6} text-anchor="middle">
          {fmt(t)}
        </text>
      </g>
    {/each}
    {#each rows as r, i (r.label)}
      <g class="bless-lollipop__row" style={r.color ? `--_c:${chartColor(r.color, 0)}` : undefined}>
        <text
          class="bless-plot__cat"
          x={labelW}
          y={i * ROW + ROW / 2}
          text-anchor="end"
          dominant-baseline="middle"
        >
          {r.label}
        </text>
        <line x1={px(0)} x2={px(r.value)} y1={i * ROW + ROW / 2} y2={i * ROW + ROW / 2} />
        <circle cx={px(r.value)} cy={i * ROW + ROW / 2} r="6" />
        <text
          class="bless-plot__tick"
          x={px(r.value) + (r.value < 0 ? -10 : 10)}
          y={i * ROW + ROW / 2}
          text-anchor={r.value < 0 ? "end" : "start"}
          dominant-baseline="middle"
        >
          {fmt(r.value)}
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
          <th scope="col">{text.value}</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as r (r.label)}
          <tr>
            <th scope="row">{r.label}</th>
            <td>{fmt(r.value)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
