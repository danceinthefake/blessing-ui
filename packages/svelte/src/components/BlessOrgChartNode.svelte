<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { BlessTreeNode } from "@blessing-ui/core/helpers/tree";

  export interface BlessOrgChartNodeProps {
    node: BlessTreeNode;
    path: string;
    selected?: string;
    onselect?: (node: BlessTreeNode, id: string) => void;
    renderNode?: Snippet<[{ node: BlessTreeNode; selected: boolean }]>;
    children?: Snippet<[{ node: BlessTreeNode; selected: boolean }]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import BlessOrgChartNode from "./BlessOrgChartNode.svelte";

  let {
    node,
    path,
    selected,
    onselect,
    renderNode,
    children,
    class: className = "",
    ...rest
  }: BlessOrgChartNodeProps = $props();

  const id = $derived(node.id ?? path);
  const isSelected = $derived(selected === id);
  const customNode = $derived(renderNode ?? children);
  // Nested lists of buttons, not role=tree: a tree promises arrow-key navigation, and every node
  // here is its own Tab stop. Nesting gives the hierarchy; aria-pressed marks the picked node.
</script>

<li class={["bless-org__item", className].filter(Boolean).join(" ")} {...rest}>
  <button
    type="button"
    class={["bless-org__node", isSelected ? "bless-org__node--selected" : ""]
      .filter(Boolean)
      .join(" ")}
    aria-pressed={isSelected}
    onclick={() => onselect?.(node, id)}
  >
    {#if customNode}
      {@render customNode({ node, selected: isSelected })}
    {:else}
      {#if node.icon}
        <span class="bless-org__icon" aria-hidden="true">{node.icon}</span>
      {/if}
      <span class="bless-org__label">{node.label}</span>
      {#if node.href}
        <span class="bless-org__desc">{node.href}</span>
      {/if}
    {/if}
  </button>
  {#if node.children?.length}
    <ul class="bless-org__children" role="list">
      {#each node.children as c, i (c.id ?? i)}
        <BlessOrgChartNode
          node={c}
          path={`${path}/${c.id ?? i}`}
          {selected}
          {onselect}
          renderNode={customNode}
        />
      {/each}
    </ul>
  {/if}
</li>
