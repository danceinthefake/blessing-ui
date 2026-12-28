<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDonutSlice {
    label: string;
    value: number;
    /** a token name or any CSS color; default: the chart colors in order */
    color?: string;
  }

  export interface BlessDonutChartLabels {
    total: string;
  }

  export interface BlessDonutChartProps extends BlessExpressionOptions {
    data: BlessDonutSlice[];
    /** a full pie, with no hole and no total */
    pie?: boolean;
    /** the width of the circle in pixels */
    size?: number;
    /** text for one value, for example `(v) => v + " GB"` */
    format?: (v: number) => string;
    /** names the chart for screen readers */
    label?: string;
    labels?: Partial<BlessDonutChartLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessDonutChart.css";

  let {
    expression,
    expressionMotion,
    data,
    pie = false,
    size = 180,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessDonutChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessDonutChart");
  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 1 });
  const R = 40;

  const text = $derived<BlessDonutChartLabels>({
    total: "Total",
    ...(pack() as Partial<BlessDonutChartLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);
  const total = $derived(data.reduce((n, d) => n + Math.max(0, d.value || 0), 0));

  // each slice is a dash on a circle with pathLength 100: no arc math, and one slice can be the full ring
  const slices = $derived.by(() => {
    let at = 0;
    return data.map((d, i) => {
      const share = total ? Math.max(0, d.value || 0) / total : 0;
      const s = { ...d, share, start: at * 100, color: chartColor(d.color, i) };
      at += share;
      return s;
    });
  });

  const GAP = $derived(slices.filter((s) => s.share > 0).length > 1 ? 0.6 : 0);
  const ring = $derived(pie ? R : 14);
  // a pie is a circle of half the radius with a stroke as wide as the radius
  const r = $derived(pie ? R / 2 : R - ring / 2);
</script>

<figure
  class={["bless-donut", className].filter(Boolean).join(" ")}
  aria-label={label}
  role="group"
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div class="bless-donut__plot" style:inline-size={`${size}px`}>
    <svg viewBox="0 0 100 100" class="bless-donut__svg" aria-hidden="true">
      <circle class="bless-donut__track" cx="50" cy="50" {r} stroke-width={ring} />
      {#each slices as s, i (i)}
        {#if s.share > 0}
          <circle
            class="bless-donut__slice"
            cx="50"
            cy="50"
            {r}
            stroke-width={ring}
            pathLength="100"
            stroke-dasharray={`${Math.max(0.01, s.share * 100 - GAP)} ${100 - s.share * 100 + GAP}`}
            stroke-dashoffset={-s.start}
            style:--_c={s.color}
          >
            <title>{s.label}: {fmt(s.value)} ({pct.format(s.share)})</title>
          </circle>
        {/if}
      {/each}
    </svg>
    {#if !pie}
      <div class="bless-donut__center" aria-hidden="true">
        <strong>{fmt(total)}</strong>
        <span>{text.total}</span>
      </div>
    {/if}
  </div>
  <ul role="list" class="bless-donut__legend">
    {#each slices as s, i (i)}
      <li style:--_c={s.color}>
        <span class="bless-donut__name">{s.label}</span>
        <span class="bless-donut__value">{fmt(s.value)}</span>
        <span class="bless-donut__share">{pct.format(s.share)}</span>
      </li>
    {/each}
  </ul>
</figure>
