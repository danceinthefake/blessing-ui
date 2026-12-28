<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessAlert,
    BlessButton,
    BlessDescriptions,
    BlessEmpty,
    BlessField,
    BlessInput,
    BlessModal,
    BlessPickingList,
    BlessSelect,
    BlessSkuField,
    BlessStockLevels,
    BlessTabs,
    BlessText,
    useToast,
  } from "blessing-ui";
  import { mockWarehouseApi } from "./api";
  import { useWarehouse } from "./useWarehouse.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const warehouse = useWarehouse(mockWarehouseApi);
  const toastApi = useToast();

  const tabs = [
    { value: "stock", label: "Stock" },
    { value: "pick", label: "Pick" },
    { value: "receive", label: "Receive" },
  ];
  let tab = $state("stock");
  let busy = $state(false);

  async function onShip() {
    busy = true;
    const o = await warehouse.shipOrder();
    busy = false;
    toastApi.toast({ title: `#${o.id} is shipped. The stock is less now.`, color: "success" });
  }

  let count = $state<string | number>(1);
  let problem = $state("");
  async function onScan(barcode: string) {
    problem = await warehouse.scanIn(barcode, Number(count));
  }

  let ordering = $state(false);
  async function onPurchase() {
    busy = true;
    const id = await warehouse.purchase();
    busy = false;
    ordering = false;
    toastApi.toast({ title: `${id} went to the supplier`, color: "success" });
  }
</script>

<div class="wh">
  <BlessText as="h1" size="lg" weight="light">Warehouse</BlessText>
  {#if !warehouse.loaded}
    <BlessText as="p" muted>Loading…</BlessText>
  {:else}
    <BlessTabs bind:value={tab} {tabs} label="Warehouse">
      {#snippet children({ tab: t })}
        {#if t.value === "stock"}
          <div class="wh__panel">
            <BlessStockLevels items={warehouse.items} locale="en-GB" />
            {#if warehouse.toOrder.length}
              <div>
                <BlessButton
                  onclick={() => {
                    ordering = true;
                  }}
                >
                  Order more of {warehouse.toOrder.length}
                  {warehouse.toOrder.length === 1 ? "item" : "items"}
                </BlessButton>
              </div>
            {/if}
          </div>
        {:else if t.value === "pick"}
          <div class="wh__panel">
            {#if !warehouse.orders.length}
              <BlessEmpty title="No orders to pick">New paid orders come here.</BlessEmpty>
            {:else}
              <BlessField label="Order" class="wh__order">
                <BlessSelect
                  value={warehouse.orderId}
                  options={warehouse.orders.map((o) => ({
                    value: o.id,
                    label: `#${o.id}, ${o.customer}`,
                  }))}
                  onchange={(v) => v && warehouse.pick(String(v))}
                />
              </BlessField><BlessPickingList
                bind:value={warehouse.lines}
                order={`#${warehouse.orderId}`}
              />
              <div>
                <BlessButton disabled={!warehouse.picked} loading={busy} onclick={onShip}>
                  Ship #{warehouse.orderId}
                </BlessButton>
              </div>
            {/if}
          </div>
        {:else}
          <div class="wh__panel">
            <BlessText as="p" size="sm" muted>
              Scan each pack of a delivery. Each scan adds the count below to the stock.
            </BlessText>
            <BlessField label="Count for each scan" class="wh__count">
              <BlessInput bind:value={count} type="number" min="1" />
            </BlessField>
            <BlessSkuField kind="barcode" label="Barcode" clearOnScan onscan={onScan} />
            {#if problem}
              <BlessAlert color="danger" title="Not added">{problem}</BlessAlert>
            {/if}
            {#if warehouse.received.length}
              <ul role="list" class="wh__received" aria-label="Added now">
                {#each warehouse.received as r (r.id)}
                  <li>
                    <BlessText as="span" size="sm">
                      <strong>+{r.count}</strong>
                      {r.name}
                    </BlessText>
                  </li>
                {/each}
              </ul>
            {/if}
          </div>
        {/if}
      {/snippet}
    </BlessTabs>
  {/if}
  <BlessModal bind:open={ordering} title="Order more" size="sm">
    <div class="wh__panel">
      <BlessDescriptions
        items={warehouse.toOrder.map((r) => ({ label: r.item.name, value: `${r.quantity}` }))}
      />
      <BlessText as="p" size="sm" muted>
        Each item comes back to three times its reorder point.
      </BlessText>
      <div><BlessButton loading={busy} onclick={onPurchase}>Send to the supplier</BlessButton></div>
    </div>
  </BlessModal>
</div>

<style>
  .wh {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 60rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .wh__panel {
    display: grid;
    gap: var(--bless-space-4);
    align-content: start;
  }
  :global(.wh__order) {
    max-width: 22rem;
  }
  :global(.wh__count) {
    max-width: 10rem;
  }
  .wh__received {
    display: grid;
    gap: var(--bless-space-1);
    margin: 0;
    padding: 0;
  }
  @media (max-width: 760px) {
    .wh {
      padding-inline: var(--bless-space-4);
    }
  }
</style>
