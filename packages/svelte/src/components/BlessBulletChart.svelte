<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessBulletChartLabels {
    target: string;
    /** the name of the band that holds the value */
    band: (index: number, count: number) => string;
  }

  export interface BlessBulletChartProps extends BlessExpressionOptions {
    /** the name of the number, at the start of the row */
    label: string;
    value: number;
    /** the goal, drawn as a line across the bar */
    target?: number;
    /** the ends of the bands, low to high, for example `[50, 80, 100]` for poor, fair, and good */
    bands?: number[];
    min?: number;
    /** the end of the scale; default: the last band, or a round number above the value and the target */
    max?: number;
    color?: string;
    /** text for one value, for example `(v) => v + "%"` */
    format?: (v: number) => string;
    labels?: Partial<BlessBulletChartLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, niceTicks, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessBulletChart.css";

  let {
    expression,
    expressionMotion,
    label,
    value,
    target,
    bands = [],
    min = 0,
    max,
    color = "chart-1",
    format,
    labels,
    class: className = "",
    ...rest
  }: BlessBulletChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessBulletChart");
  const text = $derived<BlessBulletChartLabels>({
    target: "target",
    band: (i: number, n: number) =>
      n === 3 ? ["poor", "fair", "good"][i]! : `band ${i + 1} of ${n}`,
    ...(pack() as Partial<BlessBulletChartLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  const top = $derived(
    max ?? bands.at(-1) ?? niceTicks(min, Math.max(min, value, target ?? -Infinity), 4).at(-1)!,
  );

  function pct(v: number) {
    return `${Math.min(100, Math.max(0, ((v - min) / (top - min || 1)) * 100))}%`;
  }

  // the band that holds the value, for screen readers: the color alone does not say it
  const band = $derived.by(() => {
    const i = bands.findIndex((b) => value <= b);
    const n = bands.length;
    return n ? text.band(i < 0 ? n - 1 : i, n) : undefined;
  });

  const valuetext = $derived(
    [fmt(value), target !== undefined && `${text.target} ${fmt(target)}`, band]
      .filter(Boolean)
      .join(", "),
  );
</script>

<div
  class={["bless-bullet", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <span class="bless-bullet__label">{label}</span>
  <div
    class="bless-bullet__track"
    role="meter"
    aria-label={label}
    aria-valuenow={value}
    aria-valuemin={min}
    aria-valuemax={top}
    aria-valuetext={valuetext}
  >
    {#each bands as b, i (i)}
      <span
        class="bless-bullet__band"
        style={`inset-inline-start: ${pct(i ? bands[i - 1]! : min)}; inline-size: calc(${pct(b)} - ${pct(i ? bands[i - 1]! : min)}); --_k: ${8 + (bands.length - 1 - i) * (24 / Math.max(1, bands.length - 1))}%`}
      ></span>
    {/each}
    <span
      class="bless-bullet__bar"
      style={`inline-size: ${pct(value)}; --_c: ${chartColor(color, 0)}`}
    ></span>
    {#if target !== undefined}
      <span class="bless-bullet__target" style={`inset-inline-start: ${pct(target)}`}></span>
    {/if}
  </div>
  <span class="bless-bullet__value" aria-hidden="true">{fmt(value)}</span>
</div>
