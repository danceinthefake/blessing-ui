<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { untrack } from "svelte";
  import {
    BlessAvatar,
    BlessBadge,
    BlessButton,
    BlessChart,
    BlessGrid,
    BlessSidebarNav,
    BlessSkeleton,
    BlessTable,
    BlessText,
    BlessToggle,
    BlessToggleGroup,
    BlessToolbar,
    type BlessColumn,
    type BlessNavItem,
  } from "blessing-ui";
  import { VisArea, VisAxis, VisLine, VisXYContainer } from "@unovis/svelte";
  import StatCard from "./parts/StatCard.svelte";
  import { mockDashboardApi } from "./api";
  import { statusColor, type Order, type Overview, type Period, type Point } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const nav: BlessNavItem[] = [
    { label: "Overview", href: "#overview" },
    { label: "Orders", href: "#orders", badge: "12" },
    { label: "Customers", href: "#customers" },
    { label: "Products", href: "#products" },
    { label: "Settings", href: "#settings" },
  ];
  let days = $state<Period>(30);
  let data = $state<Overview>();
  let loading = $state(true);
  $effect(() => {
    const d = days;
    untrack(() => load(d));
  });
  async function load(d: Period) {
    loading = true;
    data = await mockDashboardApi.overview(d);
    loading = false;
  }
  const statusLabel = { paid: "Paid", pending: "Pending", refunded: "Refunded" };
  const columns: BlessColumn<Order>[] = [
    { key: "id", label: "Order", header: true },
    { key: "customer", label: "Customer" },
    { key: "status", label: "Status" },
    { key: "total", label: "Total", align: "right" },
  ];
</script>

<div class="dash">
  <aside class="dash__side">
    <BlessText weight="bold" class="dash__brand">Blessing</BlessText>
    <BlessSidebarNav items={nav} active="#overview" onselect={(_, e) => e.preventDefault()} />
  </aside>
  <div class="dash__main">
    <BlessToolbar label="Page actions" class="dash__bar">
      {#snippet start()}
        <BlessText weight="bold">Overview</BlessText>{/snippet}
      {#snippet end()}
        <BlessToggleGroup bind:value={days} label="Period">
          <BlessToggle value={7} size="sm">7 days</BlessToggle>
          <BlessToggle value={30} size="sm">30 days</BlessToggle>
        </BlessToggleGroup><BlessButton size="sm" variant="outline">Export</BlessButton><BlessAvatar
          name="Tomoya Aki"
          size="sm"
        />{/snippet}
    </BlessToolbar>
    <BlessGrid min="150px" class="dash__stats" aria-busy={loading}>
      {#if data && !loading}
        {#each data.stats as s (s.label)}
          <StatCard stat={s} />
        {/each}
      {:else}
        {#each Array.from({ length: 4 }, (_, n) => n + 1) as i (i)}
          <BlessSkeleton height="88px" />
        {/each}
      {/if}
    </BlessGrid>
    <BlessChart
      title="Daily revenue"
      description={`Last ${days} days: a rise with a dip in the middle`}
      height="200px"
    >
      {#if loading || !data}
        <BlessSkeleton height="200px" />
      {:else}
        <VisXYContainer data={data.trend} margin={{ top: 8, right: 8 }}>
          <VisArea x={(d: Point) => d.d} y={(d: Point) => d.v} opacity={0.15} /><VisLine
            x={(d: Point) => d.d}
            y={(d: Point) => d.v}
            lineWidth={1.5}
          /><VisAxis type="x" numTicks={6} gridLine={false} /><VisAxis type="y" numTicks={3} />
        </VisXYContainer>
      {/if}
    </BlessChart>
    {#if loading || !data}
      <BlessSkeleton lines={5} class="dash__table" />
    {:else}
      <BlessTable
        {columns}
        rows={data.orders}
        rowKey="id"
        caption="Recent orders"
        class="dash__table"
      >
        {#snippet cell({ column, value, row })}
          {#if column.key === "status"}
            <BlessBadge color={statusColor[value as Order["status"]]}>
              {statusLabel[value as Order["status"]]}
            </BlessBadge>{:else}{value}
          {/if}
        {/snippet}
      </BlessTable>
    {/if}
  </div>
</div>

<style>
  .dash {
    display: grid;
    grid-template-columns: 200px 1fr;
    min-height: 100vh;
  }
  :global(.dash__stats) {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  }
  @media (max-width: 960px) {
    :global(.dash__stats) {
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }
  }
  @media (max-width: 460px) {
    :global(.dash__stats) {
      grid-template-columns: 1fr !important;
    }
  }
  .dash__side {
    padding: var(--bless-space-6) var(--bless-space-4);
    border-inline-end: var(--bless-border-width) solid var(--bless-color-border);
    background: var(--bless-color-surface);
  }
  :global(.dash__brand) {
    display: block;
    margin-bottom: var(--bless-space-6);
  }
  .dash__main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--bless-space-6);
    align-content: start;
    min-width: 0;
    padding: var(--bless-space-6);
  }
  :global(.dash__bar) {
    margin: calc(-1 * var(--bless-space-2)) 0;
  }
  @media (max-width: 800px) {
    .dash {
      grid-template-columns: 1fr;
    }
    /* on a phone the sidebar becomes a strip above the page, its nav scrolling sideways */
    .dash__side {
      display: flex;
      align-items: center;
      gap: var(--bless-space-4);
      padding: var(--bless-space-2) var(--bless-space-4);
      border-inline-end: 0;
      border-bottom: var(--bless-border-width) solid var(--bless-color-border);
      overflow-x: auto;
    }
    :global(.dash__brand) {
      margin: 0;
    }
    .dash__side :global(.bless-sidebar-nav__list) {
      display: flex;
      gap: var(--bless-space-2);
    }
  }
</style>
