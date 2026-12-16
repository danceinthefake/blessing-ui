<script lang="ts">
  import { BlessDataTable, type BlessDataColumn } from "blessing-ui";
  import sizes from "../.vitepress/sizes.json";

  type Row = { name: string; js: number; css: number; total: number };
  const rows: Row[] = sizes.map((s) => ({ ...s, total: s.js + s.css }));
  const columns: BlessDataColumn<Row>[] = [
    { key: "name", label: "Component", sortable: true, header: true },
    { key: "js", label: "JS", sortable: true, align: "right" },
    { key: "css", label: "CSS", sortable: true, align: "right" },
    { key: "total", label: "Total", sortable: true, align: "right" },
  ];
  const kb = (b: unknown) => `${(Number(b) / 1000).toFixed(1)} KB`;
</script>

<BlessDataTable
  {rows}
  {columns}
  rowKey="name"
  searchable
  searchKeys={["name"]}
  pageSize={20}
  caption="Size of each component, gzipped"
>
  {#snippet cell({ column, value, row })}
    {#if column.key === "js"}
      {kb(value)}{:else if column.key === "css"}
      {kb(value)}{:else if column.key === "total"}
      {kb(value)}{:else}{value}
    {/if}
  {/snippet}
</BlessDataTable>
