<script lang="ts">
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import BlessDataTable from "../../packages/svelte/src/components/BlessDataTable.svelte";
  import BlessBarChart from "../../packages/svelte/src/components/BlessBarChart.svelte";
  import BlessStat from "../../packages/svelte/src/components/BlessStat.svelte";
  import BlessList from "../../packages/svelte/src/components/BlessList.svelte";
  import BlessListItem from "../../packages/svelte/src/components/BlessListItem.svelte";
  import { provideExpression } from "./context.ts";
  import type { Expression } from "./expression.ts";
  import Skyline from "./Skyline.svelte";

  let {
    section,
    component,
    override,
    indonesian: id,
    art,
  }: {
    section?: Expression;
    component?: Expression;
    override?: boolean;
    indonesian: boolean;
    art: boolean;
  } = $props();
  provideExpression(() => ({ expression: section }));
  const rows = [
    { day: "16", plan: 8, actual: 8 },
    { day: "17", plan: 8, actual: 9 },
    { day: "18", plan: 6, actual: 6 },
  ];
  let selected = $state<typeof rows>([]);
  const unit = $derived(id ? "jam" : "h");
  const actual = $derived(id ? "Aktual" : "Logged");
  const date = $derived(id ? "Tgl" : "Day");
  const extra = $derived(selected.reduce((sum, row) => sum + row.actual - row.plan, 0));
</script>

<BlessCard as="article" class="records" lang={id ? "id" : "en"}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline payroll />{/if}
      <div>
        <p class="kicker">{id ? "16–18 Mei · Simulasi" : "16–18 May · Simulation"}</p>
        <h2>{id ? "Satu jam tambahan" : "One extra hour"}</h2>
      </div>
    </div>
  {/snippet}
  <div class="editor">
    <p>
      {id
        ? "Rina mencatat 23 jam untuk jadwal 22 jam. Pilih tanggal yang perlu diperiksa."
        : "Rina logged 23 hours against a 22-hour schedule. Select the day that needs checking."}
    </p>
    <BlessDataTable
      {rows}
      columns={[
        { key: "day", label: date, header: true, sortable: true },
        { key: "plan", label: (id ? "Jadwal" : "Plan") + " (" + unit + ")", sortable: true },
        { key: "actual", label: actual + " (" + unit + ")", sortable: true },
      ]}
      rowKey="day"
      selectable
      columnMenu={false}
      footer={false}
      caption={id ? "Jam kerja bulan Mei" : "May timesheet"}
      labels={{
        selectRow: (day) => (id ? "Pilih " + day + " Mei" : "Select " + day + " May"),
        selectPage: id ? "Pilih semua tanggal" : "Select all dates",
      }}
      onselected={(selection) => (selected = selection)}
    />
    <div role="status">
      <BlessStat
        label={id ? "Selisih untuk tanggal terpilih" : "Difference for selected days"}
        value={selected.length ? (extra > 0 ? "+" : "") + extra + " " + unit : "—"}
      />
      {#if selected.length}
        <BlessList>
          {#each selected as row (row.day)}
            <BlessListItem meta={row.day + (id ? " Mei" : " May")}>
              {row.actual === row.plan
                ? id
                  ? "Sesuai jadwal."
                  : "Matches the schedule."
                : id
                  ? "Konfirmasikan satu jam tambahan dengan Rina sebelum menyetujui."
                  : "Check the extra hour with Rina before approval."}
            </BlessListItem>
          {/each}
        </BlessList>
      {/if}
    </div>
    <div>
      <h3>{id ? "Jam tercatat per tanggal" : "Recorded hours by day"}</h3>
      <BlessBarChart
        data={rows}
        x="day"
        series={[{ key: "actual", label: actual }]}
        height={152}
        format={(n) => n + " " + unit}
        label={id ? "Jam tercatat pada 16–18 Mei" : "Recorded hours, 16–18 May"}
        labels={{ category: date }}
        expression={component}
        expressionMotion={override}
      />
    </div>
  </div>
</BlessCard>
