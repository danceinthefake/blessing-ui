<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessApprovalFlow,
    BlessBarChart,
    BlessButton,
    BlessPayslip,
    BlessText,
    BlessTimeTracker,
    useToast,
  } from "blessing-ui";
  import { mockTimesheetApi } from "./api";
  import { useTimesheet } from "./useTimesheet.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const timesheet = useTimesheet(mockTimesheetApi, "2026-11-16", 7 * 60);
  const toastApi = useToast();
  const NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const round = (h: number) => Math.round(h * 10) / 10;
  const chart = $derived(
    timesheet.days.map((d) => ({
      day: NAMES[d.weekday],
      regular: round(d.regular),
      overtime: round(d.overtime),
    })),
  );
  const total = $derived(timesheet.days.reduce((n, d) => n + d.hours, 0));
  const extra = $derived(timesheet.days.reduce((n, d) => n + d.overtime, 0));

  let busy = $state(false);
  async function onSubmit() {
    busy = true;
    await timesheet.submit();
    busy = false;
    toastApi.toast({ title: "The week went to Bayu for approval", color: "success" });
  }
</script>

<div class="ts">
  <header class="ts__head">
    <div>
      <BlessText as="h1" size="lg" weight="light">Timesheet</BlessText>
      <BlessText as="p" muted>Week of 16 November 2026, times in Jakarta</BlessText>
    </div>
    <BlessButton disabled={timesheet.sent} loading={busy} onclick={onSubmit}>
      {timesheet.sent ? "Sent for approval" : "Send the week"}
    </BlessButton>
  </header>
  <div class="ts__body">
    <section class="ts__part" aria-labelledby="ts-log">
      <BlessText id="ts-log" as="h2" size="md" weight="bold">Time</BlessText>
      <BlessTimeTracker bind:value={timesheet.entries} locale="en-GB" timeZone="Asia/Jakarta" />
    </section>
    <div class="ts__part">
      <section class="ts__part" aria-labelledby="ts-week">
        <BlessText id="ts-week" as="h2" size="md" weight="bold">Hours this week</BlessText>
        <BlessBarChart
          data={chart}
          x="day"
          series={[
            { key: "regular", label: "Normal" },
            { key: "overtime", label: "Overtime", color: "warning" },
          ]}
          stacked
          height={200}
          format={(v) => `${round(v)} h`}
          label="Hours each day, normal and overtime"
        />
        <BlessText as="p" size="sm" muted>
          {round(total)} h, of which {round(extra)} h overtime. A work day has 8 normal hours, and Saturday
          and Sunday are rest days.
        </BlessText>
      </section>
      {#if timesheet.sent}
        <BlessApprovalFlow steps={timesheet.steps} me="Sari Lestari" />
      {/if}
    </div>
  </div>
  <BlessPayslip
    employee={{ name: "Sari Lestari", id: "TS-014", role: "Shop assistant" }}
    company="Toko Senja"
    period="November 2026, so far"
    earnings={[
      { label: "Base pay", amount: timesheet.monthly },
      { label: "Overtime, this week", amount: timesheet.pay },
      { label: "Overtime, earlier weeks", amount: timesheet.earlier },
    ]}
    deductions={[
      { label: "BPJS Kesehatan, 1%", amount: Math.round(timesheet.monthly * 0.01) },
      { label: "BPJS JHT, 2%", amount: Math.round(timesheet.monthly * 0.02) },
      { label: "BPJS JP, 1%", amount: Math.round(timesheet.monthly * 0.01) },
    ]}
    currency="IDR"
    locale="en-GB"
  />
</div>

<style>
  .ts {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .ts__head {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: var(--bless-space-4);
  }
  .ts__body {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--bless-space-8);
    align-items: start;
  }
  .ts__part {
    display: grid;
    gap: var(--bless-space-3);
    align-content: start;
    min-width: 0;
  }
  @media (max-width: 760px) {
    .ts {
      padding-inline: var(--bless-space-4);
    }
    .ts__body {
      grid-template-columns: 1fr;
    }
  }
</style>
