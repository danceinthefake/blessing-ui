import { onMount } from "svelte";
import type { BlessTicketPriority, BlessTicketStatus } from "blessing-ui";
import type { SupportApi } from "./api";
import { deadlines, queue, type Hours, type Ticket } from "./domain";

/** the queue by the nearest deadline, the open ticket, and its replies */
export function useSupport(api: SupportApi, hours: Hours) {
  let tickets = $state<Ticket[]>([]);
  let openId = $state("");
  let solved = $state(false);
  onMount(async () => {
    tickets = await api.tickets();
    openId = queue(tickets, false, hours)[0]?.id ?? "";
  });

  const shown = $derived(queue(tickets, solved, hours));
  const open = $derived(tickets.find((t) => t.id === openId));
  const limits = $derived(open ? deadlines(open, hours) : undefined);
  const due = (t: Ticket) => deadlines(t, hours);

  async function reply(body: string, internal: boolean) {
    const t = open!;
    t.messages.push(await api.reply(t.id, body, internal));
  }
  async function setStatus(s: BlessTicketStatus) {
    open!.status = s;
    await api.setStatus(open!.id, s);
  }
  async function setPriority(p: BlessTicketPriority) {
    open!.priority = p;
    await api.setPriority(open!.id, p);
  }

  return {
    get tickets() {
      return tickets;
    },
    set tickets(v) {
      tickets = v;
    },
    get solved() {
      return solved;
    },
    set solved(v) {
      solved = v;
    },
    get shown() {
      return shown;
    },
    get openId() {
      return openId;
    },
    set openId(v) {
      openId = v;
    },
    get open() {
      return open;
    },
    get limits() {
      return limits;
    },
    due,
    reply,
    setStatus,
    setPriority,
  };
}
