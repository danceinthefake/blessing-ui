<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSparklineProps extends BlessExpressionOptions {
    data: number[];
    /** `line`, `bar`, or `winloss` (every value drawn as a same-height win above or loss below the middle) */
    type?: "line" | "bar" | "winloss";
    width?: number;
    height?: number;
    /** a token name (`chart-2`, `success`, `danger`…) or any CSS colour */
    color?: string;
    /** colour of values below zero in `bar` and `winloss` */
    negativeColor?: string;
    /** line only: shade the area under the line */
    fill?: boolean;
    /** line only: a dot on the last value */
    dot?: boolean;
    /** what is plotted; read with the summary by screen readers */
    label?: string;
    /** text for one value in the summary, e.g. `(v) => v + " ms"` */
    format?: (v: number) => string;
    /** the bottom and the top of the scale, to put several sparklines on one scale */
    min?: number;
    max?: number;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessSparkline.css";

  let {
    expression,
    expressionMotion,
    data,
    type = "line",
    width = 120,
    height = 28,
    color = "chart-1",
    negativeColor = "danger",
    fill = false,
    dot = false,
    label,
    format,
    min,
    max,
    class: className = "",
    style = "",
    ...rest
  }: BlessSparklineProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const PAD = 2;
  const values = $derived(data.filter((v) => Number.isFinite(v)));
  const lo = $derived(min ?? Math.min(...values, type === "line" ? Infinity : 0));
  const hi = $derived(max ?? Math.max(...values, type === "line" ? -Infinity : 0));
  const span = $derived(hi - lo || 1);

  const y = (v: number) => +(height - PAD - ((v - lo) / span) * (height - PAD * 2)).toFixed(2);
  const colour = (c: string) => (/^[a-z0-9-]+$/i.test(c) ? `var(--bless-color-${c})` : c);

  const points = $derived.by(() => {
    const n = values.length;
    const w = width - PAD * 2;
    return values.map((v, i) => ({
      x: +(PAD + (n === 1 ? w / 2 : (i / (n - 1)) * w)).toFixed(2),
      y: y(v),
    }));
  });

  const line = $derived(points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(""));
  const area = $derived(
    points.length > 1
      ? `${line}L${points.at(-1)!.x} ${height - PAD}L${points[0]!.x} ${height - PAD}Z`
      : "",
  );
  const last = $derived(points.at(-1));

  /** bars grow from the zero line (bar) or from the middle (winloss) */
  const bars = $derived.by(() => {
    const n = values.length;
    if (!n) return [];
    const slot = (width - PAD * 2) / n;
    const w = Math.max(1, slot - Math.min(2, slot * 0.25));
    const mid = type === "winloss" ? height / 2 : y(0);
    return values.map((v, i) => {
      const top =
        type === "winloss" ? (v > 0 ? PAD : v < 0 ? mid : mid - 0.5) : Math.min(y(v), mid);
      const h =
        type === "winloss" ? (v === 0 ? 1 : height / 2 - PAD) : Math.max(1, Math.abs(y(v) - mid));
      return {
        x: +(PAD + i * slot + (slot - w) / 2).toFixed(2),
        y: +top.toFixed(2),
        w: +w.toFixed(2),
        h: +h.toFixed(2),
        neg: v < 0,
      };
    });
  });

  const fmt = $derived(format ?? ((v: number) => String(v)));
  const summary = $derived.by(() => {
    const v = values;
    const name = label ?? "Trend";
    if (!v.length) return `${name}: no data`;
    if (type === "winloss") {
      const wins = v.filter((x) => x > 0).length;
      const losses = v.filter((x) => x < 0).length;
      return `${name}: ${wins} up, ${losses} down of ${v.length}`;
    }
    return `${name}: ${v.length} values, from ${fmt(v[0]!)} to ${fmt(v.at(-1)!)}, low ${fmt(Math.min(...v))}, high ${fmt(Math.max(...v))}`;
  });

  const mergedStyle = $derived(
    [`--_c:${colour(color)}`, `--_n:${colour(negativeColor)}`, style].filter(Boolean).join(";"),
  );
</script>

<svg
  class={["bless-sparkline", `bless-sparkline--${type}`, className].filter(Boolean).join(" ")}
  role="img"
  aria-label={summary}
  {width}
  {height}
  viewBox={`0 0 ${width} ${height}`}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  {#if type === "line"}
    {#if fill && area}
      <path class="bless-sparkline__area" d={area} />
    {/if}
    {#if points.length > 1}
      <path class="bless-sparkline__line" d={line} pathLength="1" />
    {/if}
    {#if (dot || points.length === 1) && last}
      <circle class="bless-sparkline__dot" cx={last.x} cy={last.y} r="2.5" />
    {/if}
  {:else}
    {#if type === "winloss"}
      <line
        class="bless-sparkline__mid"
        x1={PAD}
        x2={width - PAD}
        y1={height / 2}
        y2={height / 2}
      />
    {/if}
    {#each bars as b, i (i)}
      <rect
        class={["bless-sparkline__bar", b.neg ? "bless-sparkline__bar--neg" : ""]
          .filter(Boolean)
          .join(" ")}
        x={b.x}
        y={b.y}
        width={b.w}
        height={b.h}
      />
    {/each}
  {/if}
</svg>
