<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCandle {
    /** the day or period, as text on the axis */
    label: string;
    open: number;
    high: number;
    low: number;
    close: number;
  }

  export interface BlessCandlestickLabels {
    period: string;
    open: string;
    high: string;
    low: string;
    close: string;
  }

  export interface BlessCandlestickProps extends BlessExpressionOptions {
    data: BlessCandle[];
    height?: number;
    /** the color of a period that closes at or above its open; drawn hollow */
    up?: string;
    /** the color of a period that closes below its open; drawn filled */
    down?: string;
    /** text for one value, for example `(v) => "$" + v` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessCandlestickLabels>;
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
  import "@blessing-ui/core/styles/components/BlessCandlestick.css";

  let {
    expression,
    expressionMotion,
    data,
    height = 260,
    up = "success",
    down = "danger",
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessCandlestickProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessCandlestick");
  const text = $derived<BlessCandlestickLabels>({
    period: "Period",
    open: "Open",
    high: "High",
    low: "Low",
    close: "Close",
    ...(pack() as Partial<BlessCandlestickLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement>();
  const width = useWidth(() => box);

  const yt = $derived(
    data.length
      ? niceTicks(Math.min(...data.map((c) => c.low)), Math.max(...data.map((c) => c.high)), 4)
      : [0, 1],
  );
  const PAD = 8;
  const BOTTOM = 22;
  const frame = $derived({
    x0: 8 + 6 * Math.max(...yt.map((t) => fmt(t).length)),
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });
  const py = $derived(scale([yt[0]!, yt.at(-1)!], [frame.y1, frame.y0]));
  const step = $derived((frame.x1 - frame.x0) / Math.max(1, data.length));
  // one axis label for about every 56 pixels, so the text does not overlap
  const every = $derived(Math.max(1, Math.ceil(56 / step)));
  const bodyW = $derived(Math.max(1, Math.min(18, step * 0.6)));

  const candles = $derived(
    data.map((c, i) => {
      const rising = c.close >= c.open;
      const top = py(Math.max(c.open, c.close));
      return {
        ...c,
        i,
        rising,
        x: frame.x0 + (i + 0.5) * step,
        top,
        h: Math.max(1, py(Math.min(c.open, c.close)) - top),
        color: chartColor(rising ? up : down, 0),
      };
    }),
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-candles", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each yt as t (t)}
      <g>
        <line class="bless-plot__grid" x1={frame.x0} x2={frame.x1} y1={py(t)} y2={py(t)} />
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
    {#each candles as c (c.i)}
      {#if c.i % every === 0}
        <text
          class="bless-plot__tick"
          x={c.x}
          y={frame.y1 + 14}
          text-anchor="middle"
          dominant-baseline="middle"
        >
          {c.label}
        </text>
      {/if}
      <g
        class={c.rising ? "bless-candles__candle is-up" : "bless-candles__candle"}
        style={`--_c: ${c.color}`}
      >
        <title>
          {c.label}: {text.open}
          {fmt(c.open)}, {text.high}
          {fmt(c.high)}, {text.low}
          {fmt(c.low)}, {text.close}
          {fmt(c.close)}
        </title>
        <line x1={c.x} x2={c.x} y1={py(c.high)} y2={py(c.low)} />
        <rect x={c.x - bodyW / 2} y={c.top} width={bodyW} height={c.h} />
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.period}</th>
          <th scope="col">{text.open}</th>
          <th scope="col">{text.high}</th>
          <th scope="col">{text.low}</th>
          <th scope="col">{text.close}</th>
        </tr>
      </thead>
      <tbody>
        {#each data as c, i (`${c.label}-${i}`)}
          <tr>
            <th scope="row">{c.label}</th>
            <td>{fmt(c.open)}</td>
            <td>{fmt(c.high)}</td>
            <td>{fmt(c.low)}</td>
            <td>{fmt(c.close)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
