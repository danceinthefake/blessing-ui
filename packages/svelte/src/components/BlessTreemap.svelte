<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { TreemapNode } from "@blessing-ui/core/utils/treemap";

  export type { TreemapNode as BlessTreemapNode };

  export interface BlessTreemapLabels {
    tile: (label: string, value: string, share: string, children: number) => string;
    path: string;
    up: string;
    hint: string;
  }

  export interface BlessTreemapProps extends BlessExpressionOptions {
    data: TreemapNode[];
    /** ids from the top down to the level being shown */
    path?: string[];
    height?: number;
    /** text for a size, e.g. `(v) => v + " MB"` */
    format?: (v: number) => string;
    /** name of the top level in the path, and of the whole chart for screen readers */
    label?: string;
    labels?: Partial<BlessTreemapLabels>;
    class?: string;
    onselect?: (node: TreemapNode, path: string[]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { tick } from "svelte";
  import { neighbour, squarify, totalOf } from "@blessing-ui/core/utils/treemap";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useWidth } from "../runes/useWidth.svelte";
  import "@blessing-ui/core/styles/components/BlessTreemap.css";

  let {
    expression,
    expressionMotion,
    data,
    path = $bindable<string[]>([]),
    height = 320,
    format,
    label = "All",
    labels,
    class: className = "",
    onselect,
    ...rest
  }: BlessTreemapProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessTreemap");
  const text = $derived<BlessTreemapLabels>({
    tile: (l: string, v: string, s: string, n: number) =>
      `${l}, ${v}, ${s}${n ? `, contains ${n} items, Enter opens` : ""}`,
    path: "Path",
    up: "Up one level",
    hint: "Arrow keys move between tiles, Enter opens or selects, Backspace goes up.",
    ...(pack() as Partial<BlessTreemapLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? ((v: number) => new Intl.NumberFormat().format(v)));
  const pct = (f: number) => `${f < 0.01 ? "<1" : Math.round(f * 100)}%`;

  let box = $state<HTMLElement | undefined>();
  const width = useWidth(() => box, 640);

  // the nodes from the top down to the shown level; a path that no longer exists falls back to the top
  const trail = $derived.by(() => {
    const out: TreemapNode[] = [];
    let current = data;
    for (const id of path) {
      const n = current.find((x) => x.id === id);
      if (!n?.children) break;
      out.push(n);
      current = n.children;
    }
    return out;
  });

  const level = $derived((trail.at(-1)?.children ?? data).filter((n) => totalOf(n) > 0));
  const sum = $derived(level.reduce((a, n) => a + totalOf(n), 0));
  const rects = $derived(squarify(level.map(totalOf), width.value, height));

  // each top-level node has one colour; everything drilled into from it keeps it
  function colorOf(n: TreemapNode, i: number) {
    const top = trail[0];
    const c = n.color ?? top?.color ?? `chart-${((top ? data.indexOf(top) : i) % 5) + 1}`;
    return /^[a-z0-9-]+$/i.test(c) ? `var(--bless-color-${c})` : c;
  }

  const tiles = $derived(
    level.map((n, i) => {
      const r = rects[i]!;
      const v = totalOf(n);
      return {
        node: n,
        v,
        r,
        color: colorOf(n, i),
        big: r.w >= 64 && r.h >= 34,
        tall: r.h >= 54,
        name: text.tile(n.label, fmt(v), pct(v / (sum || 1)), n.children?.length ?? 0),
      };
    }),
  );

  let active = $state(0);
  const tabAt = $derived(Math.min(active, Math.max(0, tiles.length - 1)));
  const hintId = $props.id();
  const hint = `${hintId}-hint`;

  function focusTile(i: number) {
    active = i;
    tick().then(() => box?.querySelectorAll<HTMLElement>(".bless-treemap__tile")[i]?.focus());
  }

  function open(i: number) {
    const t = tiles[i]!;
    const ids = [...path.slice(0, trail.length), t.node.id];
    if (t.node.children?.length) {
      path = ids;
      active = 0;
    }
    onselect?.(t.node, ids);
  }

  /** go up so that `depth` levels of the path remain; focus lands on the tile we came out of */
  function up(depth = trail.length - 1) {
    if (depth < 0) return;
    const left = trail[depth]?.id;
    path = path.slice(0, depth);
    tick().then(() =>
      focusTile(
        Math.max(
          0,
          level.findIndex((n) => n.id === left),
        ),
      ),
    );
  }

  function onKey(i: number, e: KeyboardEvent) {
    const dir = (
      { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" } as const
    )[e.key as "ArrowLeft"];
    if (dir) {
      e.preventDefault();
      focusTile(neighbour(rects, i, dir));
    } else if (e.key === "Home") {
      e.preventDefault();
      focusTile(0);
    } else if (e.key === "End") {
      e.preventDefault();
      focusTile(tiles.length - 1);
    } else if (e.key === "Backspace" && trail.length) {
      e.preventDefault();
      up();
    }
  }
</script>

<div
  class={["bless-treemap", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  {#if trail.length}
    <nav class="bless-treemap__path" aria-label={text.path}>
      <button type="button" class="bless-treemap__crumb" onclick={() => up(0)}>{label}</button>
      {#each trail as n, k (n.id)}
        <span aria-hidden="true">›</span>
        {#if k < trail.length - 1}
          <button type="button" class="bless-treemap__crumb" onclick={() => up(k + 1)}>
            {n.label}
          </button>
        {:else}
          <span class="bless-treemap__here" aria-current="location">{n.label}</span>
        {/if}
      {/each}
    </nav>
  {/if}
  <div
    bind:this={box}
    class="bless-treemap__box"
    role="group"
    aria-label={trail.length ? trail.at(-1)!.label : label}
    style={`height:${height}px`}
  >
    {#each tiles as t, i (t.node.id)}
      <button
        type="button"
        class={["bless-treemap__tile", t.node.children?.length ? "bless-treemap__tile--group" : ""]
          .filter(Boolean)
          .join(" ")}
        style={`left:${t.r.x}px;top:${t.r.y}px;width:${t.r.w}px;height:${t.r.h}px;--_c:${t.color}`}
        tabindex={tabAt === i ? 0 : -1}
        aria-label={t.name}
        aria-describedby={hint}
        title={t.big ? undefined : t.name}
        onclick={() => open(i)}
        onfocus={() => {
          active = i;
        }}
        onkeydown={(e) => onKey(i, e)}
      >
        {#if t.big}
          <span class="bless-treemap__name">{t.node.label}</span>
          <!-- a space for tools that read the text: flex does not render it -->
          {" "}{#if t.tall}<span class="bless-treemap__value">{fmt(t.v)}</span>{/if}
        {/if}
      </button>
    {/each}
  </div>
  <span id={hint} hidden>{text.hint}</span>
</div>
