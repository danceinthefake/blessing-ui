<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRoseItem {
    label: string;
    value: number;
    color?: string;
  }

  export interface BlessRoseChartLabels {
    item: string;
    value: string;
  }

  export interface BlessRoseChartProps extends BlessExpressionOptions {
    /** one wedge for each item, clockwise from the top */
    data: BlessRoseItem[];
    color?: string;
    /** the width of the chart in pixels */
    size?: number;
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessRoseChartLabels>;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessRoseChart.css";

  const C = 150;
  const MAX_R = 112;
  const RINGS = [0.25, 0.5, 0.75, 1];

  let {
    expression,
    expressionMotion,
    data,
    color = "chart-1",
    size = 300,
    format,
    label = "Chart",
    labels,
    class: className = "",
    style = "",
    ...rest
  }: BlessRoseChartProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessRoseChart");
  const text = $derived<BlessRoseChartLabels>({
    item: "Item",
    value: "Value",
    ...(pack() as Partial<BlessRoseChartLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  const mergedStyle = $derived(style ? `inline-size:${size}px;${style}` : `inline-size:${size}px`);

  function at(a: number, r: number) {
    return [C + r * Math.sin(a), C - r * Math.cos(a)] as const;
  }

  const wedges = $derived.by(() => {
    const n = data.length || 1;
    const step = (Math.PI * 2) / n;
    const top = Math.max(0, ...data.map((d) => d.value)) || 1;
    return data.map((d, i) => {
      // the area of a wedge follows the value, as in the polar area diagrams of Florence Nightingale (1858),
      // so its radius is the square root of the share
      const r = Math.sqrt(Math.max(0, d.value) / top) * MAX_R;
      const a0 = i * step + 0.01;
      const a1 = (i + 1) * step - 0.01;
      const [x0, y0] = at(a0, r);
      const [x1, y1] = at(a1, r);
      const [lx, ly] = at((a0 + a1) / 2, MAX_R + 16);
      return {
        ...d,
        d:
          r > 0
            ? `M${C},${C}L${x0.toFixed(1)},${y0.toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${x1.toFixed(1)},${y1.toFixed(1)}Z`
            : "",
        lx,
        ly,
        color: chartColor(d.color ?? color, 0),
      };
    });
  });
</script>

<figure
  class={["bless-rose", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox="0 0 300 300" class="bless-rose__svg" aria-hidden="true">
    {#each RINGS as f (f)}
      <circle class="bless-rose__ring" cx={C} cy={C} r={Math.sqrt(f) * MAX_R} />
    {/each}
    {#each wedges as w, i (i)}
      <path class="bless-rose__wedge" d={w.d} style={`--_c:${w.color}`}>
        <title>{w.label}: {fmt(w.value)}</title>
      </path>
    {/each}
    {#each wedges as w, i (i)}
      <text
        class="bless-rose__label"
        x={w.lx}
        y={w.ly}
        text-anchor="middle"
        dominant-baseline="middle"
      >
        {w.label}
      </text>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          <th scope="col">{text.value}</th>
        </tr>
      </thead>
      <tbody>
        {#each data as d, i (i)}
          <tr>
            <th scope="row">{d.label}</th>
            <td>{fmt(d.value)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
