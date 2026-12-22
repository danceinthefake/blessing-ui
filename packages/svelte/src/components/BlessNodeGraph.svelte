<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { CanvasView } from "@blessing-ui/core/utils/canvasView";
  import type { GraphEdge } from "@blessing-ui/core/utils/graph";

  export type BlessGraphEdge = GraphEdge;

  export interface BlessGraphNode {
    id: string;
    x: number;
    y: number;
    label: string;
  }

  export interface BlessNodeGraphLabels {
    node: (label: string, to: string[], from: string[]) => string;
    linkFrom: (from: string) => string;
    linkTo: (from: string, to: string, exists: boolean) => string;
    linked: (from: string, to: string) => string;
    unlinked: (from: string, to: string) => string;
    refused: (from: string, to: string, why: "self" | "exists" | "cycle") => string;
    cancelled: string;
    removed: (label: string) => string;
    hint: string;
  }

  export interface BlessNodeGraphProps extends BlessExpressionOptions {
    nodeWidth?: number;
    nodeHeight?: number;
    snap?: number;
    acyclic?: boolean;
    editable?: boolean;
    grid?: boolean;
    controls?: boolean;
    minZoom?: number;
    maxZoom?: number;
    label?: string;
    labels?: Partial<BlessNodeGraphLabels>;
    nodes?: BlessGraphNode[];
    edges?: GraphEdge[];
    selected?: string | null;
    view?: CanvasView;
    class?: string;
    node?: Snippet<[{ node: BlessGraphNode; selected: boolean }]>;
    onconnect?: (edge: GraphEdge) => void;
    ondisconnect?: (edge: GraphEdge) => void;
    onmove?: (id: string, x: number, y: number) => void;
    onremove?: (id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import {
    edgeKey,
    edgePath,
    linkProblem,
    snapTo,
    type GraphEdge as Edge,
  } from "@blessing-ui/core/utils/graph";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessInfiniteCanvas from "./BlessInfiniteCanvas.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessNodeGraph.css";

  let {
    expression,
    expressionMotion,
    nodeWidth = 160,
    nodeHeight = 56,
    snap = 0,
    acyclic = false,
    editable = true,
    grid = true,
    controls = true,
    minZoom,
    maxZoom,
    label = "Graph",
    labels,
    nodes = $bindable<BlessGraphNode[]>([]),
    edges = $bindable<Edge[]>([]),
    selected = $bindable<string | null>(null),
    view = $bindable<CanvasView>({ x: 0, y: 0, zoom: 1 }),
    class: className = "",
    node: nodeSnippet,
    onconnect,
    ondisconnect,
    onmove,
    onremove,
    ...rest
  }: BlessNodeGraphProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessNodeGraph");
  const text = $derived<BlessNodeGraphLabels>({
    node: (l, to, from) =>
      l +
      (to.length ? `. Links to ${to.join(", ")}` : "") +
      (from.length ? `. Linked from ${from.join(", ")}` : ""),
    linkFrom: (a) =>
      `Linking from ${a}. Arrow keys choose the target, Enter links or unlinks, Escape cancels.`,
    linkTo: (a, b, exists) =>
      a === b ? `${a}: choose another node` : `${exists ? "Unlink" : "Link"} ${a} to ${b}? Enter`,
    linked: (a, b) => `Linked ${a} to ${b}`,
    unlinked: (a, b) => `Unlinked ${a} from ${b}`,
    refused: (a, b, why) =>
      why === "cycle" ? `Not linked: ${b} already leads to ${a}` : `Not linked: ${a} to ${b}`,
    cancelled: "Cancelled",
    removed: (l) => `Removed ${l}`,
    hint: "Arrow keys move the node, L starts a link, Delete removes it.",
    ...(pack() as Partial<BlessNodeGraphLabels>),
    ...labels,
  });

  const uid = $props.id();
  const hintId = `${uid}-hint`;
  const markerId = `${uid}-arrow`;

  let root = $state<HTMLElement | undefined>();
  let canvas = $state<BlessInfiniteCanvas | undefined>();
  let live = $state("");
  let edgeSel = $state<string | null>(null);
  let dragging = $state<{
    id: string;
    cx: number;
    cy: number;
    x: number;
    y: number;
    moved: boolean;
  } | null>(null);
  let pulling = $state<{ from: string; x: number; y: number } | null>(null);
  let linking = $state<{ from: string; target: string } | null>(null);

  const byId = $derived(new Map(nodes.map((n) => [n.id, n])));
  const out = (n: BlessGraphNode) => ({ x: n.x + nodeWidth, y: n.y + nodeHeight / 2 });
  const inn = (n: BlessGraphNode) => ({ x: n.x, y: n.y + nodeHeight / 2 });
  const drawn = $derived(
    edges.flatMap((e) => {
      const a = byId.get(e.from);
      const b = byId.get(e.to);
      return a && b ? [{ edge: e, key: edgeKey(e), d: edgePath(out(a), inn(b)) }] : [];
    }),
  );
  const labelOf = (id: string) => byId.get(id)?.label ?? id;
  const nameFor = (n: BlessGraphNode) =>
    text.node(
      n.label,
      edges.filter((e) => e.from === n.id).map((e) => labelOf(e.to)),
      edges.filter((e) => e.to === n.id).map((e) => labelOf(e.from)),
    );
  const preview = $derived.by(() => {
    const a = pulling && byId.get(pulling.from);
    if (a && pulling) return edgePath(out(a), pulling);
    const k = linking;
    const from = k && byId.get(k.from);
    const to = k && byId.get(k.target);
    return from && to && from !== to ? edgePath(out(from), inn(to)) : null;
  });
  const tabId = $derived(selected && byId.has(selected) ? selected : nodes[0]?.id);

  function nodeEl(id: string) {
    return root?.querySelector<HTMLElement>(`[data-node-id="${CSS.escape(id)}"]`);
  }

  function focusNode(id: string) {
    tick().then(() => nodeEl(id)?.focus());
  }

  function linkNodes(from: string, to: string) {
    const why = linkProblem(edges, from, to, acyclic);
    if (why === "exists") {
      const e = edges.find((x) => x.from === from && x.to === to)!;
      edges = edges.filter((x) => x !== e);
      ondisconnect?.(e);
      live = text.unlinked(labelOf(from), labelOf(to));
    } else if (why) {
      live = text.refused(labelOf(from), labelOf(to), why);
    } else {
      const e = { from, to };
      edges = [...edges, e];
      onconnect?.(e);
      live = text.linked(labelOf(from), labelOf(to));
    }
  }

  function nodeDown(n: BlessGraphNode, e: PointerEvent) {
    selected = n.id;
    edgeSel = null;
    if (!editable || e.button) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    dragging = { id: n.id, cx: e.clientX, cy: e.clientY, x: n.x, y: n.y, moved: false };
  }

  function nodeMove(n: BlessGraphNode, e: PointerEvent) {
    const d = dragging;
    if (!d || d.id !== n.id) return;
    const z = view.zoom;
    const x = snapTo(d.x + (e.clientX - d.cx) / z, snap);
    const y = snapTo(d.y + (e.clientY - d.cy) / z, snap);
    if (x === n.x && y === n.y) return;
    d.moved = true;
    nodes = nodes.map((m) => (m.id === n.id ? { ...m, x, y } : m));
  }

  function nodeUp(n: BlessGraphNode) {
    const d = dragging;
    dragging = null;
    if (d?.moved) {
      const m = byId.get(n.id)!;
      onmove?.(n.id, m.x, m.y);
    }
  }

  function portDown(n: BlessGraphNode, e: PointerEvent) {
    if (!editable || e.button) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    const p = canvas!.toWorld(e.clientX, e.clientY);
    pulling = { from: n.id, ...p };
  }

  function portMove(e: PointerEvent) {
    if (pulling) pulling = { ...pulling, ...canvas!.toWorld(e.clientX, e.clientY) };
  }

  function portUp(e: PointerEvent) {
    const p = pulling;
    pulling = null;
    if (!p) return;
    for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
      const id = (el as HTMLElement).closest?.("[data-node-id]")?.getAttribute("data-node-id");
      if (id && root?.contains(el)) {
        linkNodes(p.from, id);
        return;
      }
    }
  }

  function onKey(n: BlessGraphNode, e: KeyboardEvent) {
    const k = linking;
    if (k) {
      const list = nodes;
      const at = list.findIndex((m) => m.id === k.target);
      const step = /^Arrow(Right|Down)$/.test(e.key) ? 1 : /^Arrow(Left|Up)$/.test(e.key) ? -1 : 0;
      if (step) {
        e.preventDefault();
        const t = list[(at + step + list.length) % list.length]!;
        linking = { from: k.from, target: t.id };
        live = text.linkTo(
          labelOf(k.from),
          t.label,
          edges.some((x) => x.from === k.from && x.to === t.id),
        );
        focusNode(t.id);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        linking = null;
        if (k.target !== k.from) linkNodes(k.from, k.target);
        focusNode(k.from);
      } else if (e.key === "Escape") {
        e.preventDefault();
        linking = null;
        live = text.cancelled;
        focusNode(k.from);
      }
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selected = n.id;
      return;
    }
    if (!editable) return;
    const s = e.shiftKey ? 32 : 8;
    const move = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[
      e.key
    ];
    if (move) {
      e.preventDefault();
      const x = n.x + move[0]!;
      const y = n.y + move[1]!;
      nodes = nodes.map((m) => (m.id === n.id ? { ...m, x, y } : m));
      onmove?.(n.id, x, y);
    } else if (e.key === "l" || e.key === "L") {
      e.preventDefault();
      linking = { from: n.id, target: n.id };
      live = text.linkFrom(n.label);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      const i = nodes.findIndex((m) => m.id === n.id);
      nodes = nodes.filter((m) => m.id !== n.id);
      edges = edges.filter((x) => x.from !== n.id && x.to !== n.id);
      if (selected === n.id) selected = null;
      onremove?.(n.id);
      live = text.removed(n.label);
      const next = nodes[Math.min(i, nodes.length - 1)];
      if (next) focusNode(next.id);
      else root?.querySelector<HTMLElement>(".bless-canvas")?.focus();
    }
  }

  function canvasKey(e: KeyboardEvent) {
    if (!editable || !edgeSel || !/^(Delete|Backspace)$/.test(e.key)) return;
    if ((e.target as HTMLElement).closest?.("[data-node-id]")) return;
    const hit = drawn.find((d) => d.key === edgeSel);
    if (!hit) return;
    e.preventDefault();
    edges = edges.filter((x) => x !== hit.edge);
    ondisconnect?.(hit.edge);
    live = text.unlinked(labelOf(hit.edge.from), labelOf(hit.edge.to));
    edgeSel = null;
  }
</script>

<div
  bind:this={root}
  class={["bless-graph", className].filter(Boolean).join(" ")}
  onkeydown={canvasKey}
  {...rest}
  {...expressionFrame()}
>
  <BlessInfiniteCanvas bind:this={canvas} bind:view {grid} {controls} {minZoom} {maxZoom} {label}>
    <svg class="bless-graph__edges" aria-hidden="true">
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="8"
          markerHeight="8"
          orient="auto"
        >
          <path d="M0 0L8 4L0 8z" class="bless-graph__arrow" />
        </marker>
      </defs>
      {#each drawn as d (d.key)}
        <g>
          <path
            class={["bless-graph__edge", edgeSel === d.key ? "bless-graph__edge--sel" : ""]
              .filter(Boolean)
              .join(" ")}
            d={d.d}
            marker-end={`url(#${markerId})`}
          />
          <!-- svelte-ignore a11y_no_static_element_interactions (a wide pointer target for the thin edge line; Delete removes the selected edge) -->
          <path
            class="bless-graph__edge-hit"
            d={d.d}
            onpointerdown={(e) => {
              e.stopPropagation();
              edgeSel = d.key;
              selected = null;
            }}
          />
        </g>
      {/each}
      {#if preview}
        <path class="bless-graph__edge bless-graph__edge--preview" d={preview} />
      {/if}
    </svg>
    {#each nodes as n (n.id)}
      <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (each node takes focus; arrow keys move it, L links it, and Delete removes it) -->
      <div
        class={[
          "bless-graph__node",
          selected === n.id ? "bless-graph__node--sel" : "",
          linking?.target === n.id && linking.from !== n.id ? "bless-graph__node--target" : "",
          dragging?.id === n.id ? "bless-graph__node--drag" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        data-node-id={n.id}
        role="group"
        aria-roledescription="node"
        aria-label={nameFor(n)}
        aria-describedby={hintId}
        tabindex={tabId === n.id ? 0 : -1}
        style={`left: ${n.x}px; top: ${n.y}px; width: ${nodeWidth}px; height: ${nodeHeight}px`}
        onpointerdown={(e) => nodeDown(n, e)}
        onpointermove={(e) => nodeMove(n, e)}
        onpointerup={() => nodeUp(n)}
        onpointercancel={() => nodeUp(n)}
        onkeydown={(e) => {
          if (e.target === e.currentTarget) onKey(n, e);
        }}
      >
        <span class="bless-graph__port bless-graph__port--in" aria-hidden="true"></span>
        {#if nodeSnippet}
          {@render nodeSnippet({ node: n, selected: selected === n.id })}
        {:else}
          <span class="bless-graph__label">{n.label}</span>
        {/if}
        {#if editable}
          <span
            class="bless-graph__port bless-graph__port--out"
            aria-hidden="true"
            onpointerdown={(e) => portDown(n, e)}
            onpointermove={portMove}
            onpointerup={portUp}
            onpointercancel={() => (pulling = null)}
          ></span>
        {/if}
      </div>
    {/each}
  </BlessInfiniteCanvas>
  <span id={hintId} hidden>{text.hint}</span>
  <span class="bless-graph__live bless-sr" aria-live="polite">{live}</span>
</div>
