import { onMount } from "svelte";
import type { OrdersApi } from "./api";
import { canCancel, canReturn, type Order } from "./domain";

/** the past orders, the open one, and the actions on it. `today` is YYYY-MM-DD */
export function useOrders(api: OrdersApi, today: string) {
  let orders = $state<Order[]>([]);
  onMount(async () => (orders = await api.list()));

  let openId = $state("");
  const order = $derived(orders.find((o) => o.id === openId));
  const returnable = $derived(!!order && canReturn(order, today));
  const cancellable = $derived(!!order && canCancel(order));

  async function cancel() {
    await api.cancel(order!.id);
    order!.status = "cancelled";
  }
  async function buyAgain(id: string) {
    const o = orders.find((x) => x.id === id)!;
    await api.buyAgain(id);
    return o.items.reduce((n, i) => n + i.quantity, 0);
  }
  async function requestReturn(items: { id: string; quantity: number }[], reason: string) {
    order!.returned = await api.requestReturn(order!.id, items, reason);
  }

  return {
    get orders() {
      return orders;
    },
    set orders(v) {
      orders = v;
    },
    get openId() {
      return openId;
    },
    set openId(v) {
      openId = v;
    },
    get order() {
      return order;
    },
    get returnable() {
      return returnable;
    },
    get cancellable() {
      return cancellable;
    },
    cancel,
    buyAgain,
    requestReturn,
  };
}
