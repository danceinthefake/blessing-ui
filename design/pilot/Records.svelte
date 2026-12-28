<script lang="ts">
  import { onDestroy } from "svelte";
  import "../../packages/core/src/styles/sr.css";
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
  const planned = $derived(selected.reduce((sum, row) => sum + row.plan, 0));
  const logged = $derived(selected.reduce((sum, row) => sum + row.actual, 0));
  const extra = $derived(logged - planned);
  const exceptions = $derived(selected.filter((row) => row.actual !== row.plan));
  const matches = $derived(selected.filter((row) => row.actual === row.plan));
  const month = $derived(id ? " Mei" : " May");
  const count = $derived(
    id
      ? selected.length + " tanggal dipilih"
      : selected.length + (selected.length === 1 ? " day selected" : " days selected"),
  );
  const prompt = $derived(
    id
      ? "Pilih tanggal untuk membandingkan jam kerja dengan jadwal."
      : "Select dates to compare logged hours with the schedule.",
  );
  const totals = $derived(
    id
      ? `${logged} jam tercatat dari ${planned} jam terjadwal.`
      : `${logged} h logged against ${planned} h planned.`,
  );
  const check = $derived(
    id
      ? "Tanyakan jam tambahan kepada Rina sebelum menyetujui."
      : "Check the extra hour with Rina before approval.",
  );
  const match = $derived(id ? "Sesuai jadwal." : "On schedule.");
  const followUp = $derived(
    exceptions.length ? exceptions.map((row) => row.day + month + ". " + check).join(" ") : match,
  );
  const comparison = $derived(selected.length ? `${count}. ${totals} ${followUp}` : prompt);
  let announce = $state(false);

  let timer: ReturnType<typeof setTimeout>;
  onDestroy(() => clearTimeout(timer));

  // Let the checkbox report its own state before reading the latest comparison.
  function compare(selection: typeof rows) {
    selected = selection;
    clearTimeout(timer);
    announce = false;
    timer = setTimeout(() => (announce = true), 350);
  }
</script>

<BlessCard as="article" class="records" lang={id ? "id" : "en"}>
  {#snippet media()}
    <div class="cover">
      {#if art}<Skyline payroll />{/if}
      <div>
        <p class="kicker">{id ? "Simulasi" : "Simulation"}</p>
        <h2>{id ? "Satu jam tambahan" : "One extra hour"}</h2>
      </div>
    </div>
  {/snippet}
  <div class="editor">
    <p>
      {id
        ? "Rina mencatat 23 jam untuk jadwal 22 jam. Tanggal berapa yang perlu diperiksa?"
        : "Rina logged 23 hours against a 22-hour schedule. Which day needs checking?"}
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
      caption={id ? "Jam kerja 16–18 Mei" : "Hours for 16–18 May"}
      labels={{
        selectRow: (day) => (id ? "Pilih " + day + " Mei" : "Select " + day + " May"),
        selectPage: id ? "Pilih semua tanggal" : "Select all dates",
      }}
      onselected={compare}
    />
    <span class="bless-sr" role="status" aria-atomic="true">{announce ? comparison : ""}</span>
    <div class="comparison">
      {#if selected.length}
        <BlessStat label={count} value={(extra > 0 ? "+" : "") + extra + " " + unit}>
          {#snippet hint()}
            {totals}
          {/snippet}
        </BlessStat>
        <BlessList divided={false}>
          {#each exceptions as row (row.day)}
            <BlessListItem meta={row.day + month}>
              {check}
            </BlessListItem>
          {/each}
          {#if matches.length}
            <BlessListItem
              meta={matches.map((row) => row.day).join(id ? " dan " : " and ") + month}
            >
              {match}
            </BlessListItem>
          {/if}
        </BlessList>
      {:else}
        <p>
          {prompt}
        </p>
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
