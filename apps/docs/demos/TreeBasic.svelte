<script lang="ts">
  import { BlessTree, type BlessTreeNode } from "blessing-ui";
  const nodes: BlessTreeNode[] = [
    {
      label: "src",

      open: true,
      children: [
        {
          label: "components",

          open: true,
          children: [{ label: "BlessTree.svelte", id: "tree" }, { label: "BlessTreeItem.svelte" }],
        },
        { label: "index.ts", id: "index" },
      ],
    },
    { label: "docs", children: [{ label: "index.md" }] },
    { label: "README.md", href: "#readme" },
    { label: "secret.env", disabled: true },
  ];
  let selected = $state("index");
</script>

<div class="col" style="max-width: 320px">
  <BlessTree {nodes} bind:selected />
  <small>selected: {selected}</small>
</div>
