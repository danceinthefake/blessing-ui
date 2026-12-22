<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessVennSet {
    key: string;
    label: string;
    size: number;
    color?: string;
  }

  export interface BlessVennOverlap {
    keys: string[];
    size: number;
  }

  const id = (keys: string[]) => [...keys].sort().join("&");

  export function vennRegions(sets: BlessVennSet[], overlaps: BlessVennOverlap[]) {
    const of = (keys: string[]) =>
      keys.length === 1
        ? (sets.find((s) => s.key === keys[0])?.size ?? 0)
        : (overlaps.find((o) => id(o.keys) === id(keys))?.size ?? 0);
    const k = sets.map((s) => s.key);
    if (k.length === 2) {
      const ab = of(k);
      return [
        { keys: [k[0]!], size: of([k[0]!]) - ab },
        { keys: [k[1]!], size: of([k[1]!]) - ab },
        { keys: k, size: ab },
      ];
    }
    const [a, b, c] = k as [string, string, string];
    const abc = of([a, b, c]);
    const ab = of([a, b]) - abc;
    const ac = of([a, c]) - abc;
    const bc = of([b, c]) - abc;
    return [
      { keys: [a], size: of([a]) - ab - ac - abc },
      { keys: [b], size: of([b]) - ab - bc - abc },
      { keys: [c], size: of([c]) - ac - bc - abc },
      { keys: [a, b], size: ab },
      { keys: [a, c], size: ac },
      { keys: [b, c], size: bc },
      { keys: [a, b, c], size: abc },
    ];
  }

  export interface BlessVennProps extends BlessExpressionOptions {
    sets: BlessVennSet[];
    overlaps?: BlessVennOverlap[];
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<{
      part: string;
      count: string;
      only: (name: string) => string;
      and: (names: string[]) => string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessVenn.css";
  import "@blessing-ui/core/styles/sr.css";

  const CIRCLES = {
    two: [
      [120, 110],
      [200, 110],
    ] as [number, number][],
    three: [
      [125, 100],
      [195, 100],
      [160, 160],
    ] as [number, number][],
  };

  const SPOTS: Record<string, [number, number]> = {
    "2:0": [92, 110],
    "2:1": [228, 110],
    "2:0&1": [160, 110],
    "3:0": [100, 82],
    "3:1": [220, 82],
    "3:2": [160, 198],
    "3:0&1": [160, 74],
    "3:0&2": [124, 146],
    "3:1&2": [196, 146],
    "3:0&1&2": [160, 120],
  };

  let {
    expression,
    expressionMotion,
    sets,
    overlaps = [],
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessVennProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessVenn");
  const text = $derived({
    part: "Part",
    count: "Count",
    only: (n: string) => `Only ${n}`,
    and: (ns: string[]) =>
      ns.length === 2 ? `${ns[0]} and ${ns[1]}` : `${ns.slice(0, -1).join(", ")}, and ${ns.at(-1)}`,
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  const three = $derived(sets.length >= 3);
  const vennSets = $derived(
    sets.slice(0, 3).map((s, i) => ({ ...s, color: chartColor(s.color, i) })),
  );
  const R = $derived(three ? 68 : 78);
  const centers = $derived(three ? CIRCLES.three : CIRCLES.two);

  const name = (k: string) => sets.find((s) => s.key === k)?.label ?? k;

  const regions = $derived(
    vennRegions(vennSets, overlaps).map((r) => {
      const idx = r.keys.map((k) => vennSets.findIndex((s) => s.key === k)).join("&");
      return {
        ...r,
        at: SPOTS[`${vennSets.length}:${idx}`] ?? [0, 0],
        name:
          r.keys.length === 1
            ? (text.only as (n: string) => string)(name(r.keys[0]!))
            : (text.and as (ns: string[]) => string)(r.keys.map(name)),
      };
    }),
  );
</script>

<figure
  class={["bless-venn", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <svg viewBox={`0 0 320 ${three ? 240 : 220}`} class="bless-venn__svg" aria-hidden="true">
    {#each vennSets as s, i (s.key)}
      <circle
        class="bless-venn__set"
        cx={centers[i]![0]}
        cy={centers[i]![1]}
        r={R}
        style:--_c={s.color}
      >
        <title>{s.label}: {fmt(s.size)}</title>
      </circle>
    {/each}
    {#each regions as r (r.keys.join())}
      <text
        class={["bless-venn__count", r.keys.length > 1 ? "is-shared" : ""]
          .filter(Boolean)
          .join(" ")}
        x={r.at[0]}
        y={r.at[1]}
        text-anchor="middle"
        dominant-baseline="middle"
      >
        {fmt(r.size)}
      </text>
    {/each}
  </svg>
  <ul class="bless-venn__legend" aria-hidden="true">
    {#each vennSets as s (s.key)}
      <li>
        <i style:background={s.color}></i>{s.label} <span>{fmt(s.size)}</span>
      </li>
    {/each}
  </ul>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.part}</th>
          <th scope="col">{text.count}</th>
        </tr>
      </thead>
      <tbody>
        {#each regions as r (r.keys.join())}
          <tr>
            <th scope="row">{r.name}</th>
            <td>{fmt(r.size)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
