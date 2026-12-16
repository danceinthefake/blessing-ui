<script lang="ts">
  import { BlessBadge, BlessTreeTable } from "blessing-ui";
  type Row = { id: string; name: string; size: string; kind: "dir" | "file"; children?: Row[] };
  const rows: Row[] = [
    {
      id: "src",
      name: "src",
      size: "48 KB",
      kind: "dir",
      children: [
        {
          id: "components",
          name: "components",
          size: "40 KB",
          kind: "dir",
          children: [
            { id: "tree", name: "BlessTree.svelte", size: "4 KB", kind: "file" },
            { id: "table", name: "BlessTable.svelte", size: "6 KB", kind: "file" },
          ],
        },
        { id: "index", name: "index.ts", size: "8 KB", kind: "file" },
      ],
    },
    {
      id: "docs",
      name: "docs",
      size: "120 KB",
      kind: "dir",
      children: [{ id: "md", name: "index.md", size: "2 KB", kind: "file" }],
    },
    { id: "readme", name: "README.md", size: "12 KB", kind: "file" },
  ];
  let expanded = $state<string[]>(["src"]);
</script>

<div class="col" style="max-width: 560px">
  <BlessTreeTable
    {rows}
    columns={[
      { key: "name", label: "Name", header: true },
      { key: "kind", label: "Kind" },
      { key: "size", label: "Size", align: "right" },
    ]}
    rowKey="id"
    bind:expanded
    striped
  >
    {#snippet cell({ column, value, row })}
      {#if column.key === "kind"}
        <BlessBadge color={value === "dir" ? "text" : "info"}>{value}</BlessBadge>{:else}{value}
      {/if}
    {/snippet}
  </BlessTreeTable>
  <small>expanded: {JSON.stringify(expanded, null, 2)}</small>
</div>
