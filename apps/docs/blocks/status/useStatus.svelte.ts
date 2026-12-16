import { onMount } from "svelte";
import type { StatusApi, StatusData } from "./api";
import { checkEmail, daysOf, history, planned, stateOf, uptime } from "./domain";

/** the state of each part, its days, and the incidents. `offset` is the minutes from UTC to show */
export function useStatus(api: StatusApi, days: number, offset: number) {
  let data = $state<StatusData>();
  let busy = $state(false);
  async function refresh() {
    busy = true;
    data = await api.load();
    busy = false;
  }
  onMount(refresh);

  const now = $derived(data ? Date.parse(data.checked) : 0);
  const parts = $derived.by(() => {
    const d = data;
    if (!d) return [];
    return d.parts.map((p) => ({
      ...p,
      status: stateOf(p.id, d.incidents, d.maintenance, now),
      days: daysOf(p, d.incidents, now, days, offset),
      uptime: uptime(p, d.incidents, now, days, offset),
    }));
  });
  const open = $derived(data?.incidents.filter((i) => !i.end) ?? []);
  const past = $derived(data ? history(data.incidents, now, days, offset) : []);
  const coming = $derived(data ? planned(data.maintenance, now) : []);
  const nameOf = (id: string) => data?.parts.find((p) => p.id === id)?.name ?? id;

  /** resolves to the problem, or "" when it is saved */
  async function subscribe(email: string, ids: string[]) {
    const problem = checkEmail(email) || (ids.length ? "" : "Pick at least one part.");
    if (problem) return problem;
    await api.subscribe(email.trim(), ids);
    return "";
  }

  return {
    get data() {
      return data;
    },
    set data(v) {
      data = v;
    },
    get busy() {
      return busy;
    },
    set busy(v) {
      busy = v;
    },
    refresh,
    get now() {
      return now;
    },
    get parts() {
      return parts;
    },
    get open() {
      return open;
    },
    get past() {
      return past;
    },
    get coming() {
      return coming;
    },
    nameOf,
    subscribe,
  };
}
