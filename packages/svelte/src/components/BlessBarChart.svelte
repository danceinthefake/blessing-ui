<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessChartRow, BlessChartSeries } from "@blessing-ui/core/helpers/chart";

  export interface BlessBarChartLabels {
    category: string;
  }

  export interface BlessBarChartProps extends BlessExpressionOptions {
    /** one row for each category */
    data: BlessChartRow[];
    /** the field of a row that names its category */
    x: string;
    /** one bar for each series in each category */
    series: BlessChartSeries[];
    /** bars that grow to the side, with the categories down the start edge */
    horizontal?: boolean;
    /** the series on top of each other, not side by side */
    stacked?: boolean;
    height?: number;
    /** text for one value, for example `(v) => v + " ms"` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessBarChartLabels>;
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

  const PAD = 8;
  const BOTTOM = 22;

  let {
    expression,
    expressionMotion,
    data,
    x,
    series,
    horizontal = false,
    stacked = false,
    height = 280,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessBarChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessBarChart");
  const text = $derived<BlessBarChartLabels>({
    category: "Category",
    ...(pack() as Partial<BlessBarChartLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const num = (row: BlessChartRow, key: string) => {
    const v = Number(row[key]);
    return Number.isFinite(v) ? v : 0;
  };

  const cats = $derived(data.map((r) => String(r[x] ?? "")));

  // The value range: each bar from zero, or each stack of positive and negative parts.
  const ticks = $derived.by(() => {
    let lo = 0;
    let hi = 0;
    for (const r of data) {
      if (stacked) {
        let up = 0;
        let down = 0;
        for (const s of series) {
          const val = num(r, s.key);
          if (val > 0) up += val;
          else down += val;
        }
        [lo, hi] = [Math.min(lo, down), Math.max(hi, up)];
      } else {
        for (const s of series) {
          const val = num(r, s.key);
          [lo, hi] = [Math.min(lo, val), Math.max(hi, val)];
        }
      }
    }
    return niceTicks(lo, hi);
  });

  const startRoom = $derived(
    horizontal
      ? Math.min(width.value * 0.35, 8 + 7 * Math.max(1, ...cats.map((c) => c.length)))
      : 8 + 6 * Math.max(...ticks.map((t) => fmt(t).length)),
  );

  const frame = $derived({
    x0: startRoom,
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });

  const valueAt = $derived(
    horizontal
      ? scale([ticks[0]!, ticks.at(-1)!], [frame.x0, frame.x1])
      : scale([ticks[0]!, ticks.at(-1)!], [frame.y1, frame.y0]),
  );

  const band = $derived.by(() => {
    const length = horizontal ? frame.y1 - frame.y0 : frame.x1 - frame.x0;
    return {
      start: horizontal ? frame.y0 : frame.x0,
      size: length / Math.max(1, cats.length),
    };
  });

  const bars = $derived.by(() => {
    const v = valueAt;
    const { start, size } = band;
    const group = size * 0.7;
    const thick = stacked ? group : group / Math.max(1, series.length);
    return data.flatMap((r, i) => {
      let up = 0;
      let down = 0;
      return series.map((s, j) => {
        const val = num(r, s.key);
        let from = 0;
        if (stacked) {
          from = val > 0 ? up : down;
          if (val > 0) up += val;
          else down += val;
        }
        const a = v(from);
        const b = v(from + val);
        const at = start + i * size + (size - group) / 2 + (stacked ? 0 : j * thick);
        const lo = Math.min(a, b);
        const len = Math.abs(b - a);
        const w = Math.max(1, thick - (stacked ? 0 : 1));
        return {
          key: `${i}-${s.key}`,
          color: chartColor(s.color, j),
          title: `${cats[i]}${series.length > 1 ? ` · ${s.label ?? s.key}` : ""}: ${fmt(val)}`,
          ...(horizontal
            ? { x: lo, y: at, width: len, height: w }
            : { x: at, y: lo, width: w, height: len }),
        };
      });
    });
  });
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-barchart", horizontal ? "bless-plot--h" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox={`0 0 ${width.value} ${height}`} {height} class="bless-plot__svg" aria-hidden="true">
    {#each ticks as t (t)}
      <g>
        {#if horizontal}
          <line
            class={["bless-plot__grid", t === 0 ? "bless-plot__zero" : ""]
              .filter(Boolean)
              .join(" ")}
            x1={valueAt(t)}
            x2={valueAt(t)}
            y1={frame.y0}
            y2={frame.y1}
          />
        {:else}
          <line
            class={["bless-plot__grid", t === 0 ? "bless-plot__zero" : ""]
              .filter(Boolean)
              .join(" ")}
            x1={frame.x0}
            x2={frame.x1}
            y1={valueAt(t)}
            y2={valueAt(t)}
          />
        {/if}
        <text
          class="bless-plot__tick"
          x={horizontal ? valueAt(t) : frame.x0 - 6}
          y={horizontal ? frame.y1 + 14 : valueAt(t)}
          text-anchor={horizontal ? "middle" : "end"}
          dominant-baseline="middle"
        >
          {fmt(t)}
        </text>
      </g>
    {/each}
    {#each cats as c, i (i)}
      <text
        class="bless-plot__cat"
        x={horizontal ? frame.x0 - 6 : band.start + (i + 0.5) * band.size}
        y={horizontal ? band.start + (i + 0.5) * band.size : frame.y1 + 14}
        text-anchor={horizontal ? "end" : "middle"}
        dominant-baseline="middle"
      >
        {c}
      </text>
    {/each}
    {#each bars as b, i (b.key)}
      <rect
        class="bless-plot__mark"
        x={b.x}
        y={b.y}
        width={b.width}
        height={b.height}
        style={`--_c:${b.color};--_i:${i}`}
      >
        <title>{b.title}</title>
      </rect>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.category}</th>
          {#each series as s (s.key)}
            <th scope="col">{s.label ?? s.key}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each data as r, i (i)}
          <tr>
            <th scope="row">{cats[i]}</th>
            {#each series as s (s.key)}
              <td>{fmt(num(r, s.key))}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
