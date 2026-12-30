<script lang="ts">
  import {
    BlessBadge,
    BlessButton,
    BlessDataTable,
    useToast,
    type BlessDataColumn,
  } from "blessing-ui";
  type Ep = { id: number; title: string; air: string; views: number; status: "aired" | "upcoming" };
  const titles = [
    "プロローグ",
    "運命の出会い",
    "フラグの立たない",
    "冴えない彼女",
    "同人誌",
    "夏合宿",
    "文化祭",
    "クリスマス",
  ];
  const rows: Ep[] = Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    title: `第${i + 1}話 ${titles[i % 8]}`,
    air: `2017-04-${String((i % 28) + 1).padStart(2, "0")}`,
    views: Math.round(1200 + Math.sin(i) * 500 + i * 37),
    status: i < 20 ? "aired" : "upcoming",
  }));
  const columns: BlessDataColumn<Ep>[] = [
    { key: "id", label: "#", sortable: true, width: "56px", hideable: false },
    { key: "title", label: "Title", sortable: true, header: true },
    { key: "air", label: "Aired", sortable: true },
    { key: "views", label: "Views", sortable: true, align: "right" },
    { key: "status", label: "Status" },
  ];
  let selected = $state<Ep[]>([]);
  const toastApi = useToast();
</script>

<BlessDataTable
  {rows}
  {columns}
  rowKey="id"
  selectable
  searchable
  searchKeys={["title", "air"]}
  pageSize={5}
  caption="Episodes"
  onselected={(e) => {
    selected = e;
  }}
>
  {#snippet toolbar({ selected: s })}
    {#if s.length}
      <BlessButton
        size="sm"
        color="danger"
        variant="outline"
        onclick={(e) => {
          (() => {
            toastApi.toast(`${s.length} removed`);
          })();
        }}
      >
        Delete {s.length}
      </BlessButton>
    {/if}
  {/snippet}
  {#snippet cell({ column, value, row })}
    {#if column.key === "status"}
      <BlessBadge color={value === "aired" ? "success" : "warning"}>
        {value === "aired" ? "Aired" : "Upcoming"}
      </BlessBadge>{:else if column.key === "views"}
      {Number(value).toLocaleString("en-US")}{:else}{value}
    {/if}
  {/snippet}
</BlessDataTable>
