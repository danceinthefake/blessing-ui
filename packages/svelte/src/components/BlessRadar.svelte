<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessRadarSeries } from "@blessing-ui/core/helpers/radar";

  export type { BlessRadarSeries };

  export interface BlessRadarProps extends BlessExpressionOptions {
    /** the names around the edge. Three or more. */
    axes: string[];
    series: BlessRadarSeries[];
    /** the value at the edge. Default: the biggest value. */
    max?: number;
    /** rings between the center and the edge */
    rings?: number;
    /** width and height in px; the chart scales down with its container */
    size?: number;
    /** text for one value */
    format?: (v: number) => string;
    /** names the chart for screen readers */
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { polygon, radarMax, spoke } from "@blessing-ui/core/helpers/radar";
  import "@blessing-ui/core/styles/components/BlessRadar.css";

  let {
    expression,
    expressionMotion,
    axes,
    series,
    max,
    rings = 4,
    size = 320,
    format,
    label = "Radar chart",
    class: className = "",
    ...rest
  }: BlessRadarProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const palette = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"];
  const PAD = 56; // room for the axis names

  function colour(s: BlessRadarSeries, i: number): string {
    const token = s.color ?? palette[i % palette.length]!;
    return /^[a-z0-9-]+$/i.test(token) ? `var(--bless-color-${token})` : token;
  }

  const c = $derived(size / 2);
  const r = $derived(size / 2 - PAD);
  const n = $derived(axes.length);
  const top = $derived(radarMax(series, max));
  const fmt = $derived(format ?? String);

  const grid = $derived(
    Array.from({ length: rings }, (_, k) =>
      polygon(axes.map((_, i) => spoke(i, n, (k + 1) / rings, r, c))),
    ),
  );
  const spokes = $derived(axes.map((_, i) => spoke(i, n, 1, r, c)));
  const names = $derived(
    axes.map((name, i) => {
      const p = spoke(i, n, 1.12, r, c);
      const anchor = Math.abs(p.x - c) < 4 ? "middle" : p.x > c ? "start" : "end";
      return { name, x: p.x, y: p.y + 4, anchor };
    }),
  );
  const shapes = $derived(
    series.map((s, i) => {
      const pts = axes.map((_, k) => {
        const v = Math.min(top, Math.max(0, Number(s.values[k]) || 0));
        return spoke(k, n, v / top, r, c);
      });
      return { name: s.name, d: polygon(pts), color: colour(s, i), pts };
    }),
  );
  const summary = $derived(
    `${label}: ${series
      .map((s) => `${s.name}: ${axes.map((a, i) => `${a} ${fmt(s.values[i] ?? 0)}`).join(", ")}`)
      .join(". ")}`,
  );
</script>

<figure
  class={["bless-radar", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg role="img" aria-label={summary} viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
    {#each grid as d, k (k)}
      <path class="bless-radar__ring" {d} />
    {/each}
    {#each spokes as p, i (i)}
      <line class="bless-radar__spoke" x1={c} y1={c} x2={p.x} y2={p.y} />
    {/each}
    {#each shapes as s (s.name)}
      <g style:--_c={s.color}>
        <path class="bless-radar__area" d={s.d} />
        {#each s.pts as p, i (i)}
          <circle class="bless-radar__dot" cx={p.x} cy={p.y} r="3" />
        {/each}
      </g>
    {/each}
    {#each names as t (t.name)}
      <text class="bless-radar__name" x={t.x} y={t.y} text-anchor={t.anchor}>
        {t.name}
      </text>
    {/each}
  </svg>
  {#if series.length > 1}
    <figcaption class="bless-radar__legend">
      {#each shapes as s (s.name)}
        <span style:--_c={s.color}>
          <i class="bless-radar__swatch" aria-hidden="true"></i>{s.name}
        </span>
      {/each}
    </figcaption>
  {/if}
</figure>
