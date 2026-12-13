<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { BlessTreeNode } from "@blessing-ui/core/helpers/tree";

  export interface BlessOrgChartProps {
    nodes: BlessTreeNode[];
    label?: string;
    selected?: string;
    class?: string;
    renderNode?: Snippet<[{ node: BlessTreeNode; selected: boolean }]>;
    onselect?: (node: BlessTreeNode, id: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessOrgChart.css";
  import BlessOrgChartNode from "./BlessOrgChartNode.svelte";

  let {
    nodes,
    label = "Organisation",
    selected = $bindable<string | undefined>(),
    class: className = "",
    renderNode,
    onselect,
    ...rest
  }: BlessOrgChartProps = $props();

  function handleSelect(node: BlessTreeNode, id: string) {
    selected = id;
    onselect?.(node, id);
  }
</script>

<div class={["bless-org", className].filter(Boolean).join(" ")} role="group" aria-label={label} {...rest}>
  <ul class="bless-org__level" role="list">
    {#each nodes as n, i (n.id ?? i)}
      <BlessOrgChartNode
        node={n}
        path={String(n.id ?? i)}
        {selected}
        renderNode={renderNode}
        onselect={handleSelect}
      />
    {/each}
  </ul>
</div>