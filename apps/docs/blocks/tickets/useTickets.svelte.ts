import { onMount } from "svelte";
import type { BlessSeatRow, BlessSeatZone } from "blessing-ui";
import type { Show, TicketsApi } from "./api";
import { bestSeats, fee, markTaken, subtotal } from "./domain";

/** the seat map, the chosen seats and their price, and the hold that can lose a seat */
export function useTickets(api: TicketsApi) {
  let show = $state<Show>();
  let rows = $state<BlessSeatRow[]>([]);
  let zones = $state<BlessSeatZone[]>([]);
  onMount(async () => {
    ({ show: show, rows: rows, zones: zones } = await api.load());
  });

  let chosen = $state<string[]>([]);
  const price = $derived(subtotal(chosen, rows, zones));
  const charge = $derived(fee(price));

  /** resolves to a problem, or "" when it found seats */
  function pickBest(zone: string, n: number) {
    const ids = bestSeats(rows, zone, n);
    if (!ids) return `No ${n} seats side by side are free there. Try fewer seats or another zone.`;
    chosen = ids;
    return "";
  }

  let tickets = $state<{ seat: string; code: string }[]>([]);
  /** resolves to a problem, or "" when the seats are paid */
  async function buy() {
    const { taken } = await api.hold(chosen);
    if (taken.length) {
      rows = markTaken(rows, taken);
      chosen = chosen.filter((id) => !taken.includes(id));
      return `${taken.join(" and ")} ${taken.length === 1 ? "was" : "were"} just taken by someone else. Pick another seat.`;
    }
    tickets = await api.pay(chosen);
    rows = markTaken(rows, chosen);
    chosen = [];
    return "";
  }

  return {
    get show() {
      return show;
    },
    set show(v) {
      show = v;
    },
    get rows() {
      return rows;
    },
    set rows(v) {
      rows = v;
    },
    get zones() {
      return zones;
    },
    set zones(v) {
      zones = v;
    },
    get chosen() {
      return chosen;
    },
    set chosen(v) {
      chosen = v;
    },
    get price() {
      return price;
    },
    get charge() {
      return charge;
    },
    pickBest,
    get tickets() {
      return tickets;
    },
    set tickets(v) {
      tickets = v;
    },
    buy,
  };
}
