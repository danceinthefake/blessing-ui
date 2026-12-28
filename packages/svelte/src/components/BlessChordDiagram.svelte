<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessChordGroup {
    key: string;
    label: string;
    color?: string;
  }

  export interface BlessChordDiagramLabels {
    from: string;
    to: (name: string) => string;
  }

  export interface BlessChordDiagramProps extends BlessExpressionOptions {
    groups: BlessChordGroup[];
    /** `matrix[i][j]` is the flow from group i to group j */
    matrix: number[][];
    /** the width of the chart in pixels */
    size?: number;
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessChordDiagramLabels>;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }

  type Span = { a0: number; a1: number };

  /**
   * The chord layout, after d3-chord by Mike Bostock: each group gets an arc for the sum of its row,
   * and the arc splits into a chunk for each flow out of it, in the order of the groups.
   */
  export function chordLayout(matrix: number[][], pad = 0.04) {
    const n = matrix.length;
    const rows = matrix.map((r) => r.reduce((a, b) => a + Math.max(0, b), 0));
    const total = rows.reduce((a, b) => a + b, 0) || 1;
    const k = (Math.PI * 2 - pad * n) / total;
    let at = 0;
    const groups: Span[] = [];
    const chunks: Span[][] = [];
    for (let i = 0; i < n; i++) {
      const start = at;
      chunks.push(
        matrix[i]!.map((v) => {
          const s = { a0: at, a1: at + Math.max(0, v) * k };
          at = s.a1;
          return s;
        }),
      );
      groups.push({ a0: start, a1: at });
      at += pad;
    }
    return { groups, chunks };
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessChordDiagram.css";

  const C = 160;
  const R = 120;
  const W = 12;

  let {
    expression,
    expressionMotion,
    groups,
    matrix,
    size = 320,
    format,
    label = "Chart",
    labels,
    class: className = "",
    style = "",
    ...rest
  }: BlessChordDiagramProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessChordDiagram");
  const text = $derived<BlessChordDiagramLabels>({
    from: "From",
    to: (n: string) => `To ${n}`,
    ...(pack() as Partial<BlessChordDiagramLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  const layout = $derived(chordLayout(matrix));
  const colors = $derived(groups.map((g, i) => chartColor(g.color, i)));
  const mergedStyle = $derived(style ? `inline-size:${size}px;${style}` : `inline-size:${size}px`);

  const arcs = $derived(
    layout.groups.map((g, i) => {
      const big = g.a1 - g.a0 > Math.PI ? 1 : 0;
      const mid = (g.a0 + g.a1) / 2;
      const [lx, ly] = pt(mid, R + W + 14)
        .split(",")
        .map(Number);
      return {
        d: `M${pt(g.a0, R + W)}A${R + W} ${R + W} 0 ${big} 1 ${pt(g.a1, R + W)}L${pt(g.a1, R)}A${R} ${R} 0 ${big} 0 ${pt(g.a0, R)}Z`,
        lx: lx!,
        ly: ly!,
        anchor: Math.sin(mid) > 0.1 ? "start" : Math.sin(mid) < -0.1 ? "end" : "middle",
        color: colors[i]!,
      };
    }),
  );

  // one ribbon for each pair: the chunk from i to j at one end, the chunk from j to i at the other
  const ribbons = $derived.by(() => {
    const out: { d: string; color: string; key: string; title: string }[] = [];
    const { chunks } = layout;
    const n = matrix.length;
    for (let i = 0; i < n; i++) {
      for (let j = i; j < n; j++) {
        const ab = matrix[i]![j]! || 0;
        const ba = matrix[j]![i]! || 0;
        if (ab <= 0 && ba <= 0) continue;
        const a = chunks[i]![j]!;
        const b = chunks[j]![i]!;
        out.push({
          key: `${i}-${j}`,
          d: `M${pt(a.a0, R)}${ribbonArc(a)}Q${C},${C} ${pt(b.a0, R)}${ribbonArc(b)}Q${C},${C} ${pt(a.a0, R)}Z`,
          color: colors[ab >= ba ? i : j]!,
          title: ribbonTitle(i, j, ab, ba),
        });
      }
    }
    return out;
  });

  function pt(a: number, r: number): string {
    return `${(C + r * Math.sin(a)).toFixed(1)},${(C - r * Math.cos(a)).toFixed(1)}`;
  }

  function ribbonArc(s: Span): string {
    return `A${R} ${R} 0 ${s.a1 - s.a0 > Math.PI ? 1 : 0} 1 ${pt(s.a1, R)}`;
  }

  function ribbonTitle(i: number, j: number, ab: number, ba: number): string {
    if (i === j) return `${groups[i]!.label}: ${fmt(ab)}`;
    return `${groups[i]!.label} → ${groups[j]!.label}: ${fmt(ab)}, ${groups[j]!.label} → ${groups[i]!.label}: ${fmt(ba)}`;
  }
</script>

<figure
  class={["bless-chord", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <svg viewBox="0 0 320 320" class="bless-chord__svg" aria-hidden="true">
    {#each ribbons as r (r.key)}
      <path class="bless-chord__ribbon" d={r.d} style={`--_c:${r.color}`}>
        <title>{r.title}</title>
      </path>
    {/each}
    {#each arcs as a, i (i)}
      <path class="bless-chord__arc" d={a.d} style={`--_c:${a.color}`} />
    {/each}
    {#each arcs as a, i (`t${i}`)}
      <text
        class="bless-chord__label"
        x={a.lx}
        y={a.ly}
        text-anchor={a.anchor}
        dominant-baseline="middle"
      >
        {groups[i]?.label}
      </text>
    {/each}
  </svg>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.from}</th>
          {#each groups as g (g.key)}
            <th scope="col">{text.to(g.label)}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each groups as g, i (g.key)}
          <tr>
            <th scope="row">{g.label}</th>
            {#each groups as _, j (j)}
              <td>{fmt(matrix[i]?.[j] ?? 0)}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
