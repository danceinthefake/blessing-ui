import { onMount } from "svelte";
import type { BlessPickLine } from "blessing-ui";
import type { WarehouseApi } from "./api";
import { pickLines, receive, reorder, ship, type Item, type Order } from "./domain";

/** the stock, the orders to pick, and the deliveries that come in */
export function useWarehouse(api: WarehouseApi) {
  let items = $state<Item[]>([]);
  let orders = $state<Order[]>([]);
  let loaded = $state(false);
  onMount(async () => {
    ({ items: items, orders: orders } = await api.load());
    loaded = true;
    if (orders[0]) pick(orders[0].id);
  });

  // picking: one order at a time
  let orderId = $state("");
  let lines = $state<BlessPickLine[]>([]);
  const order = $derived(orders.find((o) => o.id === orderId));
  const picked = $derived(lines.length > 0 && lines.every((l) => (l.picked ?? 0) >= l.quantity));
  function pick(id: string) {
    orderId = id;
    const o = orders.find((x) => x.id === id);
    lines = o ? pickLines(o, items) : [];
  }
  async function shipOrder() {
    const o = order!;
    await api.ship(o.id);
    items = ship(items, o);
    orders = orders.filter((x) => x.id !== o.id);
    pick(orders[0]?.id ?? "");
    return o;
  }

  // receiving: each scan adds a count of the item
  let received = $state<{ id: number; name: string; count: number }[]>([]);
  async function scanIn(barcode: string, count: number) {
    const r = receive(items, barcode, count);
    if (r.problem !== undefined) return r.problem;
    await api.receive(r.item.sku, count);
    items = r.items;
    received.unshift({ id: Date.now(), name: r.item.name, count });
    return "";
  }

  const toOrder = $derived(reorder(items));
  async function purchase() {
    return api.purchase(toOrder.map((r) => ({ sku: r.item.sku, quantity: r.quantity })));
  }

  return {
    get loaded() {
      return loaded;
    },
    set loaded(v) {
      loaded = v;
    },
    get items() {
      return items;
    },
    set items(v) {
      items = v;
    },
    get orders() {
      return orders;
    },
    set orders(v) {
      orders = v;
    },
    get orderId() {
      return orderId;
    },
    set orderId(v) {
      orderId = v;
    },
    get order() {
      return order;
    },
    get lines() {
      return lines;
    },
    set lines(v) {
      lines = v;
    },
    get picked() {
      return picked;
    },
    pick,
    shipOrder,
    get received() {
      return received;
    },
    set received(v) {
      received = v;
    },
    scanIn,
    get toOrder() {
      return toOrder;
    },
    purchase,
  };
}
