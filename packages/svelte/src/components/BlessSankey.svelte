<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessSankeyLink, BlessSankeyNode } from "@blessing-ui/core/helpers/sankey";

  export type { BlessSankeyLink, BlessSankeyNode };

  export interface BlessSankeyLabels {
    from: string;
    to: string;
    value: string;
  }

  export interface BlessSankeyProps extends BlessExpressionOptions {
    /** the flows; a node is any id that a link names */
    links: BlessSankeyLink[];
    /** labels, colors, and order for the nodes; optional */
    nodes?: BlessSankeyNode[];
    height?: number;
    /** text for one value, for example `(v) => v.toLocaleString()` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessSankeyLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { layoutSankey } from "@blessing-ui/core/helpers/sankey";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/chart.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSankey.css";

  const NODE = 12;
  const PAD = 8;

  let {
    expression,
    expressionMotion,
    links,
    nodes = [],
    height = 320,
    format,
    label = "Flows",
    labels,
    class: className = "",
    ...rest
  }: BlessSankeyProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessSankey");
  const text = $derived<BlessSankeyLabels>({
    from: "From",
    to: "To",
    value: "Value",
    ...(pack() as Partial<BlessSankeyLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box);

  const laid = $derived(layoutSankey(links, nodes, width.value - 2 * PAD, height, NODE));
  const last = $derived(Math.max(0, ...laid.nodes.map((n) => n.col)));
</script>

<figure
  bind:this={box}
  class={["bless-sankey", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg
    viewBox="{-PAD} 0 {width.value} {height}"
    {height}
    class="bless-sankey__svg"
    aria-hidden="true"
  >
    {#each laid.links as l, i (i)}
      <path class="bless-sankey__link" d={l.d} style:--_c={chartColor(l.from.color, l.from.index)}>
        <title>{l.from.label} → {l.to.label}: {fmt(l.value)}</title>
      </path>
    {/each}
    {#each laid.nodes as n (n.id)}
      <g style:--_c={chartColor(n.color, n.index)}>
        <rect class="bless-sankey__node" x={n.x} y={n.y} width={NODE} height={n.h} />
        <text
          class="bless-sankey__label"
          x={n.col === last && last ? n.x - 6 : n.x + NODE + 6}
          y={n.y + n.h / 2}
          text-anchor={n.col === last && last ? "end" : "start"}
          dominant-baseline="middle"
        >
          {n.label}
          <tspan class="bless-sankey__value"> {fmt(n.value)}</tspan>
        </text>
      </g>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.from}</th>
          <th scope="col">{text.to}</th>
          <th scope="col">{text.value}</th>
        </tr>
      </thead>
      <tbody>
        {#each laid.links as l, i (i)}
          <tr>
            <td>{l.from.label}</td>
            <td>{l.to.label}</td>
            <td>{fmt(l.value)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
