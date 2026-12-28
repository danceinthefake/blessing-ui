<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  /**
   * The center line and the control limits of a Shewhart control chart: the mean, and the mean
   * ± 3 standard deviations of the sample. Points outside the limits are out of control.
   */
  export function controlLimits(values: number[]) {
    const n = values.length;
    const mean = n ? values.reduce((a, b) => a + b, 0) / n : 0;
    const sd = n > 1 ? Math.sqrt(values.reduce((a, v) => a + (v - mean) ** 2, 0) / (n - 1)) : 0;
    return { mean, ucl: mean + 3 * sd, lcl: mean - 3 * sd };
  }

  export interface BlessControlChartLabels {
    title: string;
    center: string;
    ucl: string;
    lcl: string;
    inControl: string;
    out: (count: number) => string;
    point: string;
    value: string;
    state: string;
    ok: string;
    bad: string;
  }

  export interface BlessControlChartProps extends BlessExpressionOptions {
    /** the measures in time order */
    values: number[];
    /** a label for each point, for example the time or the sample number */
    points?: string[];
    /** fixed limits; without them, the chart works them out from the values */
    ucl?: number;
    lcl?: number;
    center?: number;
    unit?: string;
    height?: number;
    locale?: string;
    labels?: Partial<BlessControlChartLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { niceTicks, scale } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/components/BlessControlChart.css";
  import "@blessing-ui/core/styles/sr.css";

  const PAD = { l: 48, r: 72, t: 12, b: 24 };

  let {
    expression,
    expressionMotion,
    values,
    points,
    ucl,
    lcl,
    center,
    unit,
    height = 240,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessControlChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessControlChart");
  const text = $derived<BlessControlChartLabels>({
    title: "Control chart",
    center: "Mean",
    ucl: "Upper limit",
    lcl: "Lower limit",
    inControl: "All points are within the control limits.",
    out: (n: number) =>
      n === 1 ? "1 point is out of control." : `${n} points are out of control.`,
    point: "Point",
    value: "Value",
    state: "State",
    ok: "in control",
    bad: "out of control",
    ...(pack() as Partial<BlessControlChartLabels>),
    ...labels,
  });

  const limits = $derived.by(() => {
    const c = controlLimits(values);
    return { mean: center ?? c.mean, ucl: ucl ?? c.ucl, lcl: lcl ?? c.lcl };
  });

  const out = (v: number) => v > limits.ucl || v < limits.lcl;
  const outCount = $derived(values.filter(out).length);

  let box = $state<HTMLElement | undefined>(undefined);
  const width = useWidth(() => box);

  const ticks = $derived.by(() => {
    const all = [...values, limits.ucl, limits.lcl];
    return niceTicks(Math.min(...all), Math.max(...all));
  });
  const y = $derived(scale([ticks[0]!, ticks.at(-1)!], [height - PAD.b, PAD.t]));
  const x = $derived(scale([0, Math.max(1, values.length - 1)], [PAD.l, width.value - PAD.r]));
  const line = $derived(values.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" "));
  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }));
  const fmt = (v: number) => `${num.format(v)}${unit ? ` ${unit}` : ""}`;
  const lines = $derived([
    { key: "ucl", v: limits.ucl, label: text.ucl },
    { key: "center", v: limits.mean, label: text.center },
    { key: "lcl", v: limits.lcl, label: text.lcl },
  ]);
</script>

<figure
  class={["bless-spc", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div bind:this={box} class="bless-spc__box">
    <svg width={width.value} {height} aria-hidden="true">
      {#each ticks as t (t)}
        <g>
          <line x1={PAD.l} x2={width.value - PAD.r} y1={y(t)} y2={y(t)} class="bless-spc__grid" />
          <text x={PAD.l - 6} y={y(t)} class="bless-spc__tick">{num.format(t)}</text>
        </g>
      {/each}
      {#each lines as l (l.key)}
        <g>
          <line
            x1={PAD.l}
            x2={width.value - PAD.r}
            y1={y(l.v)}
            y2={y(l.v)}
            class={`bless-spc__limit is-${l.key}`}
          />
          <text x={width.value - PAD.r + 6} y={y(l.v)} class="bless-spc__name">{l.label}</text>
        </g>
      {/each}
      <path d={line} class="bless-spc__path" pathLength="1" />
      {#each values as v, i (i)}
        {#if out(v)}
          <rect
            x={x(i) - 5}
            y={y(v) - 5}
            width="10"
            height="10"
            class="bless-spc__point is-out"
            transform={`rotate(45 ${x(i)} ${y(v)})`}
          />
        {:else}
          <circle cx={x(i)} cy={y(v)} r="3.5" class="bless-spc__point" />
        {/if}
      {/each}
    </svg>
  </div>
  <div class="bless-sr">
    <table>
      <caption>{text.title}</caption>
      <thead>
        <tr>
          <th scope="col">{text.point}</th>
          <th scope="col">{text.value}</th>
          <th scope="col">{text.state}</th>
        </tr>
      </thead>
      <tbody>
        {#each values as v, i (i)}
          <tr>
            <th scope="row">{points?.[i] ?? i + 1}</th>
            <td>{fmt(v)}</td>
            <td>{out(v) ? text.bad : text.ok}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <figcaption class={["bless-spc__caption", outCount ? "is-bad" : ""].filter(Boolean).join(" ")}>
    <span>
      <span aria-hidden="true">{outCount ? "◆" : "✓"}</span>
      {outCount ? text.out(outCount) : text.inControl}
    </span>
    <span class="bless-spc__limits">
      {text.center}
      {fmt(limits.mean)} · {text.ucl}
      {fmt(limits.ucl)} · {text.lcl}
      {fmt(limits.lcl)}
    </span>
  </figcaption>
</figure>
