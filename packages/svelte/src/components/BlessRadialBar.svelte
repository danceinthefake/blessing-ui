<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRadialBarItem {
    label: string;
    value: number;
    /** the value of a full ring; default 100 */
    max?: number;
    /** a token name or any CSS color; default: the chart colors in order */
    color?: string;
  }

  export interface BlessRadialBarProps extends BlessExpressionOptions {
    /** one ring for each item, from the outside in */
    data: BlessRadialBarItem[];
    /** the width of the circle in pixels */
    size?: number;
    /** text for one value, for example `(v) => v + " min"` */
    format?: (v: number) => string;
    /** names the chart for screen readers */
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import "@blessing-ui/core/styles/components/BlessRadialBar.css";

  let {
    expression,
    expressionMotion,
    data,
    size = 180,
    format,
    label = "Chart",
    class: className = "",
    ...rest
  }: BlessRadialBarProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const fmt = $derived(format ?? numberText);
  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 0 });
  const W = 8;
  const GAP = 3;

  const rings = $derived(
    data.map((d, i) => {
      const max = d.max ?? 100;
      const share = max > 0 ? Math.min(1, Math.max(0, d.value / max)) : 0;
      return { ...d, max, share, r: 46 - i * (W + GAP), color: chartColor(d.color, i) };
    }),
  );
</script>

<figure
  class={["bless-radialbar", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <svg
    viewBox="0 0 100 100"
    class="bless-radialbar__svg"
    style:inline-size={`${size}px`}
    aria-hidden="true"
  >
    {#each rings as g (g.label)}
      {#if g.r > W / 2}
        <circle class="bless-radialbar__track" cx="50" cy="50" r={g.r} stroke-width={W} />
        {#if g.share > 0}
          <circle
            class="bless-radialbar__fill"
            cx="50"
            cy="50"
            r={g.r}
            stroke-width={W}
            pathLength="100"
            stroke-dasharray={`${g.share * 100} 100`}
            style:--_c={g.color}
          />
        {/if}
      {/if}
    {/each}
  </svg>
  <ul class="bless-radialbar__legend">
    {#each rings as g (g.label)}
      <li>
        <i style:background={g.color} aria-hidden="true"></i>
        <span class="bless-radialbar__name">{g.label}</span>
        <span class="bless-radialbar__value">
          <strong>{pct.format(g.share)}</strong> · {fmt(g.value)} / {fmt(g.max)}
        </span>
      </li>
    {/each}
  </ul>
</figure>
