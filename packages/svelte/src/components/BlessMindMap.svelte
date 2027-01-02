<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMindNode {
    label: string;
    children?: BlessMindNode[];
  }

  export interface BlessMindMapProps extends BlessExpressionOptions {
    root: BlessMindNode;
    class?: string;
    [key: string]: unknown;
  }

  interface Laid {
    key: string;
    label: string;
    depth: number;
    side: 1 | -1;
    x: number;
    y: number;
    width: number;
    color: string;
    px: number;
    py: number;
  }

  const ROW = 34;
  const GAP = 22;
  const w = (s: string, depth: number) => Math.min(220, s.length * (depth === 1 ? 7.6 : 6.9) + 8);
  const leaves = (n: BlessMindNode): number =>
    n.children?.length ? n.children.reduce((a, c) => a + leaves(c), 0) : 1;
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor } from "@blessing-ui/core/helpers/chart";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessMindMap.css";

  let {
    expression,
    expressionMotion,
    root,
    class: className = "",
    ...rest
  }: BlessMindMapProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const layout = $derived.by(() => {
    const kids = root.children ?? [];
    const half = Math.ceil(kids.length / 2);
    const sides = [
      { side: 1 as const, list: kids.slice(0, half).map((n, i) => ({ n, i })) },
      { side: -1 as const, list: kids.slice(half).map((n, i) => ({ n, i: i + half })) },
    ];
    const rootW = Math.min(240, root.label.length * 8.6 + 28);
    const rows = Math.max(1, ...sides.map((s) => s.list.reduce((a, { n }) => a + leaves(n), 0)));
    const height = rows * ROW + 24;
    const out: Laid[] = [];
    const reach = { 1: rootW / 2, [-1]: rootW / 2 } as Record<1 | -1, number>;
    for (const { side, list } of sides) {
      const total = list.reduce((a, { n }) => a + leaves(n), 0);
      let row = (rows - total) / 2;
      const place = (
        n: BlessMindNode,
        depth: number,
        x: number,
        px: number,
        py: number,
        color: string,
        key: string,
      ) => {
        const width = w(n.label, depth);
        const span = leaves(n);
        let y: number;
        if (n.children?.length) {
          const start = row;
          n.children.forEach((c, i) =>
            place(c, depth + 1, x + width + GAP, 0, 0, color, `${key}.${i}`),
          );
          y = 12 + (start + span / 2) * ROW;
        } else {
          y = 12 + (row + 0.5) * ROW;
          row += 1;
        }
        for (const c of out)
          if (c.key.startsWith(`${key}.`) && c.depth === depth + 1) {
            c.px = x + width;
            c.py = y;
          }
        out.push({ key, label: n.label, depth, side, x, y, width, color, px, py });
        reach[side] = Math.max(reach[side], x + width);
      };
      for (const { n, i } of list)
        place(n, 1, rootW / 2 + GAP * 1.6, 0, 0, chartColor(undefined, i), `${i}`);
    }
    const left = reach[-1] + 8;
    const width = left + reach[1] + 8;
    const cy = height / 2;
    for (const d of out)
      if (d.depth === 1) {
        d.px = rootW / 2;
        d.py = (rows * ROW) / 2 + 12;
      }
    return { nodes: out, width, height, cx: left, cy, rootW };
  });

  function X(side: 1 | -1, x: number) {
    return layout.cx + side * x;
  }

  function curve(d: Laid) {
    const x0 = X(d.side, d.px);
    const x1 = X(d.side, d.x);
    const m = (x0 + x1) / 2;
    return `M${x0},${d.py} C${m},${d.py} ${m},${d.y} ${x1},${d.y}`;
  }
</script>

{#snippet list(nodes: BlessMindNode[])}
  <ul>
    {#each nodes as n, i (i)}
      <li>
        {n.label}
        {#if n.children?.length}
          {@render list(n.children)}
        {/if}
      </li>
    {/each}
  </ul>
{/snippet}

<figure
  class={["bless-mind", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <svg
    viewBox={`0 0 ${layout.width} ${layout.height}`}
    style={`max-inline-size: ${layout.width}px`}
    aria-hidden="true"
  >
    {#each layout.nodes as d (d.key)}
      <g style={`--_c: ${d.color}`}>
        <path d={curve(d)} class={["bless-mind__edge", `is-d${Math.min(d.depth, 3)}`].join(" ")} />
        <line
          x1={X(d.side, d.x)}
          x2={X(d.side, d.x + d.width)}
          y1={d.y}
          y2={d.y}
          class={["bless-mind__edge", `is-d${Math.min(d.depth, 3)}`].join(" ")}
        />
        <text
          x={X(d.side, d.x + 4)}
          y={d.y - 6}
          text-anchor={d.side === 1 ? "start" : "end"}
          class={["bless-mind__label", d.depth === 1 ? "is-top" : ""].filter(Boolean).join(" ")}
        >
          {d.label}
        </text>
      </g>
    {/each}
    <rect
      x={layout.cx - layout.rootW / 2}
      y={layout.cy - 20}
      width={layout.rootW}
      height="40"
      class="bless-mind__root"
    />
    <text x={layout.cx} y={layout.cy} text-anchor="middle" class="bless-mind__rootlabel">
      {root.label}
    </text>
  </svg>
  <div class="bless-sr">{@render list([root])}</div>
</figure>
