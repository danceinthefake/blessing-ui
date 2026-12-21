<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessChartRow, BlessChartSeries } from "@blessing-ui/core/helpers/chart";

  export interface BlessStreamgraphLabels {
    step: string;
  }

  export interface BlessStreamgraphProps extends BlessExpressionOptions {
    data: BlessChartRow[];
    x: string;
    series: BlessChartSeries[];
    height?: number;
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<BlessStreamgraphLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText, scale } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessStreamgraph.css";

  const BOTTOM = 22;

  let {
    expression,
    expressionMotion,
    data,
    x,
    series,
    height = 260,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessStreamgraphProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessStreamgraph");
  const text = $derived<BlessStreamgraphLabels>({
    step: "Step",
    ...(pack() as Partial<BlessStreamgraphLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const num = (r: BlessChartRow, k: string) => Math.max(0, Number(r[k]) || 0);

  const totals = $derived(data.map((r) => series.reduce((n, s) => n + num(r, s.key), 0)));
  const px = $derived(scale([0, Math.max(1, data.length - 1)], [8, width.value - 8]));
  const py = $derived.by(() => {
    const half = Math.max(1, ...totals) / 2;
    return scale([-half, half], [height - BOTTOM, 4]);
  });

  const streams = $derived.by(() => {
    const n = data.length;
    const base = totals.map((t) => -t / 2);
    return series.map((s, i) => {
      const lo = base.slice();
      const hi = data.map((r, k) => (base[k]! += num(r, s.key)));
      const top = hi.map((v, k) => `${px(k).toFixed(1)},${py(v).toFixed(1)}`);
      const bottom = lo.map((v, k) => `${px(k).toFixed(1)},${py(v).toFixed(1)}`).reverse();
      return {
        key: s.key,
        name: s.label ?? s.key,
        color: chartColor(s.color, i),
        d: n ? `M${top.join("L")}L${bottom.join("L")}Z` : "",
      };
    });
  });

  const every = $derived(
    Math.max(1, Math.ceil(64 / ((width.value - 16) / Math.max(1, data.length - 1)))),
  );
</script>

<figure
  bind:this={box}
  class={["bless-plot", "bless-stream", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <ul class="bless-stream__legend" aria-hidden="true">
    {#each streams as s (s.key)}
      <li><i style:background={s.color}></i>{s.name}</li>
    {/each}
  </ul>
  <svg viewBox="0 0 {width.value} {height}" {height} class="bless-plot__svg" aria-hidden="true">
    {#each streams as s (s.key)}
      <path class="bless-stream__area" d={s.d} style:--_c={s.color}>
        <title>{s.name}</title>
      </path>
    {/each}
    {#each data as r, k (k)}
      {#if k % every === 0}
        <text
          class="bless-plot__tick"
          x={px(k)}
          y={height - 8}
          text-anchor={k === 0 ? "start" : k === data.length - 1 ? "end" : "middle"}
        >
          {r[x]}
        </text>
      {/if}
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.step}</th>
          {#each series as s (s.key)}
            <th scope="col">{s.label ?? s.key}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each data as r, k (k)}
          <tr>
            <th scope="row">{r[x]}</th>
            {#each series as s (s.key)}
              <td>{fmt(num(r, s.key))}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
