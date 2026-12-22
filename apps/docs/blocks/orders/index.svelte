<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount, onDestroy } from "svelte";

  import {
    BlessAlert,
    BlessAlertDialog,
    BlessButton,
    BlessOrderHistory,
    BlessReturnRequest,
    BlessSheet,
    BlessShipmentTracker,
    BlessText,
    useToast,
    type BlessPastOrder,
    type BlessReturnPayload,
  } from "blessing-ui";
  import { mockOrdersApi } from "./api";
  import { returnUntil, total } from "./domain";
  import { useOrders } from "./useOrders.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const today = "2026-11-22";
  const ordersApi = useOrders(mockOrdersApi, today);
  const toastApi = useToast();
  const money = new Intl.NumberFormat("en-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  });
  const day = (iso: string) =>
    new Intl.DateTimeFormat("en-ID", { dateStyle: "long", timeZone: "UTC" }).format(
      new Date(`${iso}T00:00:00Z`),
    );

  // "View order" is a link to #order-<id>, so the open order survives a reload and the back button
  const past = $derived(
    ordersApi.orders.map((o) => ({
      id: o.id,
      number: o.number,
      date: day(o.placed),
      status: o.status,
      total: total(o),
      items: o.items,
      href: `#order-${o.id}`,
    })),
  );
  const fromHash = () => (ordersApi.openId = location.hash.match(/^#order-(.+)$/)?.[1] ?? "");
  onMount(() => {
    fromHash();
    addEventListener("hashchange", fromHash);
  });
  onDestroy(() => {
    if (typeof removeEventListener === "function") removeEventListener("hashchange", fromHash);
  });
  function close() {
    history.replaceState(null, "", location.pathname + location.search);
    ordersApi.openId = "";
  }

  let returning = $state(false);
  let watching = false;
  $effect(() => {
    void ordersApi.openId;
    if (!watching) return void (watching = true);
    returning = false;
  });

  let busy = $state(false);
  let cancelling = $state(false);
  async function onCancel() {
    busy = true;
    await ordersApi.cancel();
    busy = false;
    cancelling = false;
    toastApi.toast({ title: `Order ${ordersApi.order!.number} is cancelled`, color: "success" });
  }
  async function onAgain(id: string) {
    const n = await ordersApi.buyAgain(id);
    toastApi.toast({
      title: n === 1 ? "1 item is in your cart" : `${n} items are in your cart`,
      color: "success",
    });
  }
  async function onReturn(p: BlessReturnPayload) {
    await ordersApi.requestReturn(p.items, p.reason);
    returning = false;
  }
</script>

<div class="orders">
  <BlessText as="h1" size="lg" weight="light">Your orders</BlessText>
  {#if !ordersApi.orders.length}
    <BlessText as="p" muted>Loading your orders…</BlessText>
  {:else}
    <BlessOrderHistory orders={past} currency="IDR" locale="en-ID" onagain={onAgain} />
  {/if}
  <BlessSheet
    open={!!ordersApi.order}
    onclose={close}
    title={ordersApi.order ? `Order ${ordersApi.order.number}` : ""}
    size="34rem"
  >
    {#if ordersApi.order}
      <div class="orders__sheet">
        <BlessText as="p" size="sm" muted>
          Placed on {day(ordersApi.order.placed)} · {money.format(total(ordersApi.order))}
        </BlessText>
        {#if ordersApi.order.status === "cancelled"}
          <BlessAlert title="This order is cancelled">You were not charged for it.</BlessAlert>
        {:else}
          <BlessShipmentTracker
            stage={ordersApi.order.stage}
            events={ordersApi.order.updates}
            carrier={ordersApi.order.carrier}
            tracking={ordersApi.order.tracking}
          />
        {/if}
        <section class="orders__items" aria-labelledby="orders-items">
          <BlessText id="orders-items" as="h3" size="sm" weight="bold">Items</BlessText>
          <ul role="list">
            {#each ordersApi.order.items as i (i.id)}
              <li>
                <span>{i.quantity} × {i.name}</span>
                <span>{money.format(i.quantity * i.price)}</span>
              </li>
            {/each}
            <li>
              <span>Shipping</span>
              <span>
                {ordersApi.order.shipping ? money.format(ordersApi.order.shipping) : "Free"}
              </span>
            </li>
          </ul>
        </section>
        {#if ordersApi.order.returned}
          <BlessAlert color="success" title="Return requested">
            Return {ordersApi.order.returned}. We sent a label to your email. Drop the parcel at any
            Kilat Express point.
          </BlessAlert>
        {:else if ordersApi.returnable}
          {#if returning}
            <BlessReturnRequest
              items={ordersApi.order.items}
              currency="IDR"
              locale="en-ID"
              onsubmit={onReturn}
            />
          {:else}
            <BlessText as="p" size="sm" muted>
              You can return items until {day(returnUntil(ordersApi.order)!)}.
            </BlessText>
          {/if}
        {:else if ordersApi.order.status === "delivered"}
          <BlessText as="p" size="sm" muted>
            Returns closed on {day(returnUntil(ordersApi.order)!)}.
          </BlessText>
        {/if}
      </div>
    {/if}
    {#snippet footer()}
      {#if ordersApi.order && (ordersApi.cancellable || (ordersApi.returnable && !returning))}
        {#if ordersApi.cancellable}
          <BlessButton
            variant="outline"
            color="danger"
            onclick={() => {
              cancelling = true;
            }}
          >
            Cancel order
          </BlessButton>
        {:else}
          <BlessButton
            variant="outline"
            onclick={() => {
              returning = true;
            }}
          >
            Return items
          </BlessButton>
        {/if}
      {/if}
    {/snippet}
  </BlessSheet>
  <BlessAlertDialog
    bind:open={cancelling}
    title={`Cancel order ${ordersApi.order?.number}?`}
    description="We stop it before it ships. You are not charged."
    labels={{ confirm: "Cancel order", cancel: "Keep it" }}
    loading={busy}
    onconfirm={onCancel}
  />
</div>

<style>
  .orders {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 48rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .orders__sheet,
  .orders__items {
    display: grid;
    gap: var(--bless-space-4);
  }
  .orders__items ul {
    display: grid;
    font-size: var(--bless-text-sm);
    gap: var(--bless-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .orders__items li {
    display: flex;
    justify-content: space-between;
    gap: var(--bless-space-4);
  }
  .orders__items li:last-child {
    padding-top: var(--bless-space-2);
    border-top: 1px solid var(--bless-color-border);
    color: var(--bless-color-text-muted);
  }
  @media (max-width: 760px) {
    .orders {
      padding-inline: var(--bless-space-4);
    }
  }
</style>
