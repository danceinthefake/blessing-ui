<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessChartRow, BlessChartSeries } from "@blessing-ui/core/helpers/chart";

  export interface BlessLineChartProps extends BlessExpressionOptions {
    /** one row for each point on the x axis */
    data: BlessChartRow[];
    /** the field of a row with its x value: a number, a `Date`, or a date text */
    x: string;
    /** one line for each series */
    series: BlessChartSeries[];
    /** fill the area under each line */
    area?: boolean;
    height?: number;
    /** text for one value, for example `(v) => v + " ms"` */
    format?: (v: number) => string;
    /** text for one x value; default: the number, or a short date in the local format */
    formatX?: (x: number | Date) => string;
    /** the name of the x column in the table for screen readers; default: `x` */
    xLabel?: string;
    /** names the chart and its table for screen readers */
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, niceTicks, numberText, scale } from "@blessing-ui/core/helpers/chart";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessLineChart.css";

  const PAD = 8;
  const BOTTOM = 22;

  let {
    expression,
    expressionMotion,
    data,
    x,
    series,
    area = false,
    height = 280,
    format,
    formatX,
    xLabel,
    label = "Chart",
    class: className = "",
    ...rest
  }: BlessLineChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const fmt = $derived(format ?? numberText);
  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  // dates are written after mount, so the server and the browser agree on the time zone
  let mounted = $state(false);
  $effect(() => {
    mounted = true;
  });

  const isTime = $derived(data.some((r) => typeof r[x] !== "number"));

  function xOf(r: BlessChartRow) {
    const v = r[x];
    return isTime ? new Date(v as string | number | Date).getTime() : Number(v);
  }

  const rows = $derived(
    data.filter((r) => Number.isFinite(xOf(r))).sort((a, b) => xOf(a) - xOf(b)),
  );

  function xText(v: number) {
    if (formatX) return formatX(isTime ? new Date(v) : v);
    if (!isTime) return numberText(v);
    return mounted
      ? new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(v)
      : "";
  }

  function yOf(r: BlessChartRow, key: string) {
    const v = r[key];
    return v == null || v === "" || !Number.isFinite(Number(v)) ? undefined : Number(v);
  }

  const ticks = $derived.by(() => {
    const all = rows.flatMap((r) => series.map((s) => yOf(r, s.key) ?? NaN));
    const vals = all.filter(Number.isFinite);
    return vals.length ? niceTicks(Math.min(...vals), Math.max(...vals)) : [0, 1];
  });

  const frame = $derived({
    x0: 8 + 6 * Math.max(...ticks.map((t) => fmt(t).length)),
    x1: width.value - PAD,
    y0: PAD,
    y1: height - BOTTOM,
  });

  const xs = $derived(rows.map(xOf));
  const px = $derived(scale([xs[0] ?? 0, xs.at(-1) ?? 1], [frame.x0, frame.x1]));
  const py = $derived(scale([ticks[0]!, ticks.at(-1)!], [frame.y1, frame.y0]));

  // x ticks: round numbers on a number axis, or about one data point in each 90px on a date axis
  const xTicks = $derived.by(() => {
    if (!xs.length) return [];
    if (!isTime) {
      return niceTicks(xs[0]!, xs.at(-1)!).filter((t) => t >= xs[0]! && t <= xs.at(-1)!);
    }
    const every = Math.max(1, Math.ceil(xs.length / Math.max(2, (frame.x1 - frame.x0) / 90)));
    return xs.filter((_, i) => i % every === 0);
  });

  // a gap in the data breaks the line, and the area under it
  const lines = $derived.by(() =>
    series.map((s, j) => {
      const segs: { x: number; y: number }[][] = [];
      let cur: { x: number; y: number }[] = [];
      rows.forEach((r, i) => {
        const v = yOf(r, s.key);
        if (v === undefined) {
          if (cur.length) segs.push(cur);
          cur = [];
        } else {
          cur.push({ x: px(xs[i]!), y: py(v) });
        }
      });
      if (cur.length) segs.push(cur);
      const base = py(Math.min(Math.max(0, ticks[0]!), ticks.at(-1)!));
      const path = (p: { x: number; y: number }[]) =>
        p.map((q, k) => `${k ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join("");
      return {
        key: s.key,
        color: chartColor(s.color, j),
        line: segs.map(path).join(""),
        area: segs
          .filter((p) => p.length > 1)
          .map((p) => `${path(p)}L${p.at(-1)!.x.toFixed(1)} ${base}L${p[0]!.x.toFixed(1)} ${base}Z`)
          .join(""),
        // a lone point between gaps has no line, so it gets a dot
        dots: segs.filter((p) => p.length === 1).map((p) => p[0]!),
      };
    }),
  );

  // the crosshair: the nearest data point to the pointer
  let hover = $state<number | undefined>();

  function onMove(e: PointerEvent) {
    const svg = e.currentTarget as SVGSVGElement;
    const r = svg.getBoundingClientRect();
    if (!r.width || !xs.length) return;
    const at = ((e.clientX - r.left) / r.width) * width.value;
    let best = 0;
    xs.forEach((v, i) => {
      if (Math.abs(px(v) - at) < Math.abs(px(xs[best]!) - at)) best = i;
    });
    hover = best;
  }

  const tip = $derived.by(() => {
    const i = hover;
    if (i === undefined || !rows[i]) return undefined;
    const tipX = px(xs[i]!);
    return {
      x: tipX,
      // the box goes to the other side of the line past the middle, so it stays inside
      end: tipX > width.value / 2,
      title: xText(xs[i]!),
      items: series.map((s, j) => ({
        key: s.key,
        label: s.label ?? s.key,
        color: chartColor(s.color, j),
        value: yOf(rows[i]!, s.key),
      })),
    };
  });
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-linechart", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg
    viewBox={`0 0 ${width.value} ${height}`}
    {height}
    class="bless-plot__svg"
    aria-hidden="true"
    onpointermove={onMove}
    onpointerleave={() => {
      hover = undefined;
    }}
  >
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
    {#each xTicks as t (t)}
      <text
        class="bless-plot__tick"
        x={px(t)}
        y={frame.y1 + 14}
        text-anchor="middle"
        dominant-baseline="middle"
      >
        {xText(t)}
      </text>
    {/each}
    {#each lines as l (l.key)}
      <g style={`--_c:${l.color}`}>
        {#if area}
          <path class="bless-linechart__area" d={l.area} />
        {/if}
        <path class="bless-linechart__line" d={l.line} pathLength="1" />
        {#each l.dots as d, k (k)}
          <circle class="bless-linechart__dot" cx={d.x} cy={d.y} r="3" />
        {/each}
      </g>
    {/each}
    {#if tip}
      <g>
        <line class="bless-linechart__cross" x1={tip.x} x2={tip.x} y1={frame.y0} y2={frame.y1} />
        {#each tip.items as it (it.key)}
          {#if it.value !== undefined}
            <circle
              class="bless-linechart__dot"
              style={`--_c:${it.color}`}
              cx={tip.x}
              cy={py(it.value)}
              r="4"
            />
          {/if}
        {/each}
      </g>
    {/if}
  </svg>
  {#if tip}
    <div
      class={["bless-linechart__tip", tip.end ? "bless-linechart__tip--end" : ""]
        .filter(Boolean)
        .join(" ")}
      style={`left:${(tip.x / width.value) * 100}%`}
      aria-hidden="true"
    >
      <strong>{tip.title}</strong>
      {#each tip.items as it (it.key)}
        <span class="bless-linechart__row" style={`--_c:${it.color}`}>
          {it.label} <b>{it.value === undefined ? "–" : fmt(it.value)}</b>
        </span>
      {/each}
    </div>
  {/if}
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{xLabel ?? x}</th>
          {#each series as s (s.key)}
            <th scope="col">{s.label ?? s.key}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as r, i (i)}
          <tr>
            <th scope="row">{xText(xs[i]!)}</th>
            {#each series as s (s.key)}
              <td>{yOf(r, s.key) === undefined ? "–" : fmt(yOf(r, s.key)!)}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
