import { onMount } from "svelte";
import type { BlessRsvpAnswer } from "blessing-ui";
import type { CalendarApi } from "./api";
import { addDays, clashes, occurrences, type CalEvent } from "./domain";

/** the events of the month on screen, seen from a zone you pick. `month` is any day of the month */
export function useCalendar(api: CalendarApi, month: string, zone: string) {
  let events = $state<CalEvent[]>([]);
  onMount(async () => (events = await api.events()));
  let anchor = $state(month);
  let viewZone = $state(zone);

  // the six weeks a month grid can show
  const range = $derived.by(() => {
    const first = `${anchor.slice(0, 7)}-01`;
    return [addDays(first, -7), addDays(first, 42)] as const;
  });
  const shown = $derived(occurrences(events, range[0], range[1], viewZone));

  let openId = $state("");
  const open = $derived(shown.find((o) => o.id === openId));

  const overlaps = (draft: Omit<CalEvent, "id">) => clashes({ ...draft, id: "" }, events, viewZone);
  async function create(draft: Omit<CalEvent, "id">) {
    const e = await api.create({ ...draft, zone: viewZone });
    events.push(e);
    anchor = e.date;
    return e;
  }
  async function answer(id: string, a: BlessRsvpAnswer | undefined) {
    const e = events.find((x) => x.id === id)!;
    const before = e.answer;
    e.answer = a;
    try {
      await api.answer(id, a);
    } catch {
      e.answer = before;
    }
  }

  return {
    get events() {
      return events;
    },
    set events(v) {
      events = v;
    },
    get anchor() {
      return anchor;
    },
    set anchor(v) {
      anchor = v;
    },
    get viewZone() {
      return viewZone;
    },
    set viewZone(v) {
      viewZone = v;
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
    overlaps,
    create,
    answer,
  };
}
