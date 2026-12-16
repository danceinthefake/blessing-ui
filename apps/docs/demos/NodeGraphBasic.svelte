<script lang="ts">
  import { BlessNodeGraph, type BlessGraphEdge, type BlessGraphNode } from "blessing-ui";

  let nodes = $state<BlessGraphNode[]>([
    { id: "src", x: 20, y: 60, label: "Source" },
    { id: "lint", x: 280, y: 0, label: "Lint" },
    { id: "test", x: 280, y: 120, label: "Test" },
    { id: "ship", x: 540, y: 60, label: "Ship" },
  ]);
  let edges = $state<BlessGraphEdge[]>([
    { from: "src", to: "lint" },
    { from: "src", to: "test" },
    { from: "lint", to: "ship" },
  ]);
  let selected = $state<string | null>(null);
  const name = (id: string) => nodes.find((n) => n.id === id)?.label;
</script>

<div class="col" style="max-width: none">
  <BlessNodeGraph
    bind:nodes
    bind:edges
    bind:selected
    snap={10}
    acyclic
    label="Build pipeline"
    style="height: 320px"
  />
  <p style="margin: 0">
    {edges.map((e) => `${name(e.from)} → ${name(e.to)}`).join(", ") || "No links"}
  </p>
</div>
