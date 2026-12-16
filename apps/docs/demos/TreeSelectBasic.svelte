<script lang="ts">
  import { BlessLabel, BlessTreeSelect, type BlessTreeNode } from "blessing-ui";
  const nodes: BlessTreeNode[] = [
    {
      label: "src",
      id: "src",
      open: true,
      children: [
        {
          label: "components",
          id: "components",
          children: [
            { label: "BlessTree.svelte", id: "tree" },
            { label: "BlessTable.svelte", id: "table" },
          ],
        },
        { label: "index.ts", id: "index" },
      ],
    },
    { label: "docs", id: "docs", children: [{ label: "index.md", id: "docs-index" }] },
    { label: "README.md", id: "readme" },
  ];
  let one = $state<string>();
  let many = $state<string[]>(["index"]);
</script>

<div class="row" style="align-items: flex-start">
  <div class="col">
    <BlessLabel>Single</BlessLabel>
    <BlessTreeSelect bind:value={one} {nodes} placeholder="Pick a file" />
    <small>{one ?? "—"}</small>
  </div>
  <div class="col">
    <BlessLabel>Multiple, leaves only</BlessLabel>
    <BlessTreeSelect bind:value={many} {nodes} multiple leafOnly />
    <small>{JSON.stringify(many, null, 2)}</small>
  </div>
</div>
