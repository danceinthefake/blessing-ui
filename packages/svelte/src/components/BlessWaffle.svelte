<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWaffleSlice {
    label: string;
    value: number;
    /** a token name or any CSS color; default: the chart colors in order */
    color?: string;
  }

  export interface BlessWaffleProps extends BlessExpressionOptions {
    data: BlessWaffleSlice[];
    /** text for one value, for example `(v) => v + " GB"` */
    format?: (v: number) => string;
    /** names the chart for screen readers */
    label?: string;
    class?: string;
    [key: string]: unknown;
  }

  /** Whole cells for each share that add up to `cells`, by the largest remainder method: each gets its floor, then the largest remainders get one more. */
  export function waffleCells(values: number[], cells = 100): number[] {
    const vs = values.map((v) => Math.max(0, v || 0));
    const total = vs.reduce((a, b) => a + b, 0);
    if (!total) return vs.map(() => 0);
    const exact = vs.map((v) => (v / total) * cells);
    const out = exact.map(Math.floor);
    let left = cells - out.reduce((a, b) => a + b, 0);
    const order = exact.map((e, i) => [e - Math.floor(e), i] as const).sort((a, b) => b[0] - a[0]);
    for (const [, i] of order) if (left-- > 0) out[i]!++;
    return out;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import "@blessing-ui/core/styles/components/BlessWaffle.css";

  let {
    expression,
    expressionMotion,
    data,
    format,
    label = "Chart",
    class: className = "",
    ...rest
  }: BlessWaffleProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const fmt = $derived(format ?? numberText);
  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 1 });
  const total = $derived(data.reduce((n, d) => n + Math.max(0, d.value || 0), 0));

  const slices = $derived.by(() => {
    const n = waffleCells(data.map((d) => d.value));
    return data.map((d, i) => ({
      ...d,
      cells: n[i]!,
      share: total ? Math.max(0, d.value || 0) / total : 0,
      color: chartColor(d.color, i),
    }));
  });

  // the cells fill row by row from the top, one slice after the other
  const grid = $derived(slices.flatMap((s, i) => Array.from({ length: s.cells }, () => i)));
  const emptyCells = $derived(Array.from({ length: Math.max(0, 100 - grid.length) }, (_, k) => k));
</script>

<figure
  class={["bless-waffle", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-waffle__grid" aria-hidden="true">
    {#each grid as s, k (k)}
      <span class="bless-waffle__cell" style={`--_c:${slices[s]!.color}`}></span>
    {/each}
    {#each emptyCells as k (`e${k}`)}
      <span class="bless-waffle__cell is-empty"></span>
    {/each}
  </div>
  <ul class="bless-waffle__legend">
    {#each slices as s (s.label)}
      <li>
        <i class="bless-waffle__key" style={`--_c:${s.color}`} aria-hidden="true"></i>
        <span class="bless-waffle__name">{s.label}</span>
        <span class="bless-waffle__value">{pct.format(s.share)} · {fmt(s.value)}</span>
      </li>
    {/each}
  </ul>
</figure>
