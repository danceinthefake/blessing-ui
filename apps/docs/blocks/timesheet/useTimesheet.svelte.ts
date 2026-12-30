import { onMount } from "svelte";
import type { BlessApprovalStep, BlessTimeEntry } from "blessing-ui";
import type { TimesheetApi } from "./api";
import { overtimePay, week } from "./domain";

/** the entries of a week, the hours of each day, the overtime pay, and the approval */
export function useTimesheet(api: TimesheetApi, monday: string, offset: number) {
  const initial = api.initial?.();
  let list = $state<BlessTimeEntry[]>(initial?.entries ?? []);
  let monthly = $state(initial?.monthly ?? 0);
  let earlier = $state(initial?.earlier ?? 0);
  onMount(async () => {
    if (initial) return;
    ({ entries: list, monthly: monthly, earlier: earlier } = await api.load());
  });

  let steps = $state<BlessApprovalStep[]>([]);
  const sent = $derived(steps.length > 0);
  function setEntries(v: BlessTimeEntry[]) {
    if (steps.length > 0) return;
    list = v;
    void api.save(v);
  }

  const days = $derived(week(list, monday, offset));
  const pay = $derived(overtimePay(days, monthly));
  async function submit() {
    steps = await api.submit(monday);
  }

  return {
    get entries() {
      return list;
    },
    set entries(v: BlessTimeEntry[]) {
      setEntries(v);
    },
    get monthly() {
      return monthly;
    },
    set monthly(v) {
      monthly = v;
    },
    get earlier() {
      return earlier;
    },
    set earlier(v) {
      earlier = v;
    },
    get days() {
      return days;
    },
    get pay() {
      return pay;
    },
    get steps() {
      return steps;
    },
    set steps(v) {
      steps = v;
    },
    get sent() {
      return sent;
    },
    submit,
  };
}
