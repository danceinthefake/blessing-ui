import { onMount, untrack } from "svelte";
import type { BlessSlot } from "blessing-ui";
import type { BookingApi } from "./api";
import { closed, endOf, type Details, type Service } from "./domain";

export const steps = [{ label: "Time" }, { label: "Details" }];

/** the choice of service, day, and time, then the details and the booking. `today` is YYYY-MM-DD */
export function useBooking(api: BookingApi, today: string) {
  let services = $state<Service[]>([]);
  onMount(async () => {
    services = await api.services();
    service = services[0].id;
  });

  let service = $state("");
  let date = $state<string>();
  let time = $state<string | null>(null);
  let slots = $state<BlessSlot[]>([]);
  let loading = $state(false);
  // a new service or day has other free times: load them, and forget the time picked before
  let watching = false;
  $effect(() => {
    const s = service;
    const d = date;
    // like a Vue watch: act on a change, not at mount
    if (!watching) return void (watching = true);
    untrack(() => loadSlots(s, d));
  });
  async function loadSlots(s: string, d: string | undefined) {
    time = null;
    slots = [];
    if (!s || !d) return;
    loading = true;
    slots = await api.slots(s, d);
    loading = false;
  }
  const chosen = $derived(services.find((s) => s.id === service));
  const isClosed = (iso: string) => closed(iso, today);

  let step = $state(0);
  let problem = $state("");
  function next() {
    problem = !date ? "Pick a day." : !time ? "Pick a time." : "";
    if (!problem) step = 1;
  }

  let sending = $state(false);
  let bookingId = $state("");
  async function book(details: Details) {
    sending = true;
    problem = "";
    try {
      bookingId = await api.book({
        ...details,
        service: service,
        date: date!,
        time: time!,
      });
    } catch (e) {
      // the time is gone: back to the times, with the reason
      problem = (e as Error).message;
      step = 0;
      slots = slots.map((s) => (s.time === time ? { ...s, disabled: true } : s));
      time = null;
    } finally {
      sending = false;
    }
  }
  /** after a booking: start again with a new day */
  function restart() {
    bookingId = "";
    step = 0;
    date = undefined;
  }
  const end = $derived(time && chosen ? endOf(time, chosen.minutes) : "");

  return {
    get services() {
      return services;
    },
    set services(v) {
      services = v;
    },
    get service() {
      return service;
    },
    set service(v) {
      service = v;
    },
    get chosen() {
      return chosen;
    },
    get date() {
      return date;
    },
    set date(v) {
      date = v;
    },
    get time() {
      return time;
    },
    set time(v) {
      time = v;
    },
    get end() {
      return end;
    },
    get slots() {
      return slots;
    },
    set slots(v) {
      slots = v;
    },
    get loading() {
      return loading;
    },
    set loading(v) {
      loading = v;
    },
    isClosed,
    get step() {
      return step;
    },
    set step(v) {
      step = v;
    },
    get problem() {
      return problem;
    },
    set problem(v) {
      problem = v;
    },
    next,
    get sending() {
      return sending;
    },
    set sending(v) {
      sending = v;
    },
    get bookingId() {
      return bookingId;
    },
    set bookingId(v) {
      bookingId = v;
    },
    book,
    restart,
  };
}
