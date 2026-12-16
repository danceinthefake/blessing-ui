import { onMount } from "svelte";
import type { MeetApi } from "./api";
import { best, cells, counts, type Person, type Slot } from "./domain";

/** a poll for a meeting time: your free times, everyone's, and the best times to book */
export function useMeet(
  api: MeetApi,
  me: string,
  hours: { from: number; to: number; step: number },
) {
  let title = $state("");
  let days = $state<string[]>([]);
  let people = $state<Person[]>([]);
  onMount(async () => {
    ({ title: title, days: days, people: people } = await api.poll());
  });

  const times = cells(hours.from, hours.to, hours.step);
  let length = $state(60);
  function setMine(free: string[]) {
    const person = people.find((p) => p.id === me);
    if (!person) return;
    person.free = free;
    void api.saveFree(me, free);
  }
  const heat = $derived(counts(people, days, times));
  const top = $derived(best(people, days, times, hours.step, length));

  let booked = $state<Slot>();
  async function book(s: Slot) {
    await api.book(s);
    booked = s;
  }

  return {
    get title() {
      return title;
    },
    set title(v) {
      title = v;
    },
    get days() {
      return days;
    },
    set days(v) {
      days = v;
    },
    get people() {
      return people;
    },
    set people(v) {
      people = v;
    },
    times,
    get length() {
      return length;
    },
    set length(v) {
      length = v;
    },
    get mine() {
      return people.find((p) => p.id === me)?.free ?? [];
    },
    set mine(free: string[]) {
      setMine(free);
    },
    get heat() {
      return heat;
    },
    get top() {
      return top;
    },
    get booked() {
      return booked;
    },
    set booked(v) {
      booked = v;
    },
    book,
  };
}
