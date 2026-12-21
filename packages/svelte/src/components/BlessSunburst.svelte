<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { TreemapNode } from "@blessing-ui/core/utils/treemap";

  export interface BlessSunburstLabels {
    part: string;
    value: string;
    share: string;
    total: string;
  }

  export interface BlessSunburstProps extends BlessExpressionOptions {
    data: TreemapNode[];
    size?: number;
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<BlessSunburstLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { totalOf } from "@blessing-ui/core/utils/treemap";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSunburst.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    data,
    size = 280,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessSunburstProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessSunburst");
  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 1 });
  const HOLE = 34;
  const OUTER = 98;

  const text = $derived<BlessSunburstLabels>({
    part: "Part",
    value: "Value",
    share: "Share",
    total: "Total",
    ...(pack() as Partial<BlessSunburstLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);

  const total = $derived(data.reduce((n, d) => n + totalOf(d), 0));

  function depthOf(ns: TreemapNode[] | undefined): number {
    return ns?.length ? 1 + Math.max(...ns.map((n) => depthOf(n.children))) : 0;
  }

  const ring = $derived((OUTER - HOLE) / Math.max(1, depthOf(data)));

  const at = (a: number, r: number) =>
    `${(100 + r * Math.sin(a)).toFixed(2)} ${(100 - r * Math.cos(a)).toFixed(2)}`;

  function arc(a0: number, a1: number, r0: number, r1: number): string {
    const a = Math.min(a1, a0 + Math.PI * 2 - 1e-4);
    const big = a - a0 > Math.PI ? 1 : 0;
    return `M${at(a0, r1)}A${r1} ${r1} 0 ${big} 1 ${at(a, r1)}L${at(a, r0)}A${r0} ${r0} 0 ${big} 0 ${at(a0, r0)}Z`;
  }

  interface Seg {
    key: string;
    path: string;
    value: number;
    d: string;
    color: string;
    depth: number;
  }

  const segs = $derived.by(() => {
    const out: Seg[] = [];
    const t = total || 1;
    const walk = (
      ns: TreemapNode[],
      a0: number,
      depth: number,
      color: string | null,
      path: string[],
    ) => {
      let a = a0;
      ns.forEach((n, i) => {
        const v = totalOf(n);
        const span = (v / t) * Math.PI * 2;
        const c = color && !n.color ? color : chartColor(n.color, i);
        const names = [...path, n.label];
        if (v > 0) {
          const r0 = HOLE + depth * ring;
          out.push({
            key: n.id,
            path: names.join(" › "),
            value: v,
            d: arc(a, a + span, r0, r0 + ring),
            color: c,
            depth,
          });
          if (n.children?.length) walk(n.children, a, depth + 1, c, names);
        }
        a += span;
      });
    };
    walk(data, 0, 0, null, []);
    return out;
  });
</script>

<figure
  class={["bless-sunburst", className].filter(Boolean).join(" ")}
  style:inline-size={`${size}px`}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox="0 0 200 200" class="bless-sunburst__svg" aria-hidden="true">
    {#each segs as s (s.key)}
      <path
        class="bless-sunburst__seg"
        d={s.d}
        style:--_c={s.color}
        style:--_k={`${100 - s.depth * 28}%`}
      >
        <title>{s.path}: {fmt(s.value)} ({pct.format(s.value / (total || 1))})</title>
      </path>
    {/each}
  </svg>
  <div class="bless-sunburst__center" aria-hidden="true">
    <strong>{fmt(total)}</strong>
    <span>{text.total}</span>
  </div>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.part}</th>
          <th scope="col">{text.value}</th>
          <th scope="col">{text.share}</th>
        </tr>
      </thead>
      <tbody>
        {#each segs as s (s.key)}
          <tr>
            <th scope="row">{s.path}</th>
            <td>{fmt(s.value)}</td>
            <td>{pct.format(s.value / (total || 1))}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
