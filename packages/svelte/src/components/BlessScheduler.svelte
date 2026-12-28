<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { ScheduleEvent } from "@blessing-ui/core/utils/schedule";

  export type { ScheduleEvent as BlessScheduleEvent };

  export interface BlessSchedulerLabels {
    prev: string;
    next: string;
    today: string;
    add: string;
    remove: string;
    title: string;
    newEvent: string;
    /** keep the title and the time as shown on the event first: voice control users say them */
    eventName: (title: string, day: string, from: string, to: string) => string;
    moved: (title: string, day: string, from: string, to: string) => string;
    added: (title: string) => string;
    removed: (title: string) => string;
    hint: string;
  }

  export interface BlessSchedulerProps extends BlessExpressionOptions {
    value?: ScheduleEvent[];
    /** any day in the period shown */
    date?: string | null;
    selected?: string | null;
    view?: "day" | "week";
    /** 0 = Sunday, 1 = Monday */
    weekStart?: 0 | 1;
    /** first and last hour shown (0–24) */
    dayStart?: number;
    dayEnd?: number;
    /** minutes events snap to */
    snap?: number;
    /** px per hour */
    hourHeight?: number;
    locale?: string;
    editable?: boolean;
    label?: string;
    labels?: Partial<BlessSchedulerLabels>;
    oncreate?: (event: ScheduleEvent) => void;
    onchange?: (event: ScheduleEvent) => void;
    onremove?: (event: ScheduleEvent) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick, untrack } from "svelte";
  import { addDays, fromISO, isoToday, toISO } from "@blessing-ui/core/utils/date";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import {
    fmtTime,
    layoutDay,
    moveEvent,
    nextEventId,
    resizeEvent,
    snapTo,
    weekOf,
  } from "@blessing-ui/core/utils/schedule";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessScheduler.css";

  type Drag =
    | { kind: "make"; date: string; a: number }
    | { kind: "move"; e: ScheduleEvent; y: number; col: number }
    | { kind: "size"; e: ScheduleEvent; y: number };

  let {
    expression,
    expressionMotion,
    value = $bindable<ScheduleEvent[]>([]),
    date = $bindable<string | null>(null),
    selected = $bindable<string | null>(null),
    view = "week",
    weekStart = 1,
    dayStart = 7,
    dayEnd = 20,
    snap = 15,
    hourHeight = 48,
    locale = "en",
    editable = true,
    label = "Schedule",
    labels,
    oncreate,
    onchange,
    onremove,
    class: className = "",
    ...rest
  }: BlessSchedulerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessScheduler");
  const text = $derived<BlessSchedulerLabels>({
    prev: "Previous",
    next: "Next",
    today: "Today",
    add: "Add event",
    remove: "Remove",
    title: "Title",
    newEvent: "New event",
    eventName: (t: string, d: string, a: string, b: string) => `${t}, ${a}–${b}, ${d}`,
    moved: (t: string, d: string, a: string, b: string) => `${t}: ${d}, ${a} to ${b}`,
    added: (t: string) => `${t} added`,
    removed: (t: string) => `${t} removed`,
    hint: "Arrow keys move the event, Alt with up or down changes its length, Delete removes it.",
    ...(pack() as Partial<BlessSchedulerLabels>),
    ...labels,
  });

  const uid = $props.id();
  const hint = `${uid}-hint`;
  let live = $state("");
  let titleInput = $state<HTMLInputElement | undefined>();
  let cols = $state<HTMLElement | undefined>();

  // the clock is read after mount, so a server-rendered page and its first client render agree
  const first = $derived(date ?? value[0]?.date ?? null);
  let today = $state("");

  $effect(() => {
    const now = isoToday();
    today = now;
    if (!untrack(() => first)) date = now;
  });

  const lo = $derived(dayStart * 60);
  const hi = $derived(dayEnd * 60);
  const height = $derived((dayEnd - dayStart) * hourHeight);
  const hours = $derived(Array.from({ length: dayEnd - dayStart }, (_, i) => dayStart + i));

  const days = $derived.by(() => {
    if (!first) return [];
    if (view === "day") return [first];
    const start = fromISO(weekOf(first, weekStart));
    return Array.from({ length: 7 }, (_, i) => toISO(addDays(start, i)));
  });

  const colFmt = $derived(new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric" }));
  const fullFmt = $derived(
    new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }),
  );
  const rangeFmt = $derived(
    new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }),
  );
  const title = $derived.by(() => {
    if (!days.length) return "";
    return days.length === 1
      ? rangeFmt.format(fromISO(days[0]!))
      : `${rangeFmt.format(fromISO(days[0]!))} – ${rangeFmt.format(fromISO(days.at(-1)!))}`;
  });

  const lanes = $derived(new Map(days.map((d) => [d, layoutDay(onDay(d))])));
  const current = $derived(value.find((e) => e.id === selected));
  const tab = $derived(selected ?? value.find((e) => days.includes(e.date))?.id);

  let drag: Drag | null = null;
  let draft = $state<{ date: string; start: number; end: number } | null>(null);

  function px(m: number) {
    return ((m - lo) / 60) * hourHeight;
  }

  function t(m: number) {
    return fmtTime(m, locale);
  }

  function dayName(iso: string) {
    return fullFmt.format(fromISO(iso));
  }

  function onDay(iso: string) {
    return value.filter((e) => e.date === iso);
  }

  function nameOf(e: ScheduleEvent) {
    return text.eventName(e.title, dayName(e.date), t(e.start), t(e.end));
  }

  function lane(day: string, eid: string) {
    return lanes.get(day)?.get(eid) ?? { lane: 0, lanes: 1 };
  }

  function boxStyle(e: { start: number; end: number }) {
    return `top:${px(e.start)}px;height:${px(e.end) - px(e.start)}px`;
  }

  function eventStyle(day: string, e: ScheduleEvent) {
    const info = lane(day, e.id);
    const left = `calc(${(info.lane / info.lanes) * 100}% + 1px)`;
    const width = `calc(${100 / info.lanes}% - 3px)`;
    return `${boxStyle(e)};left:${left};width:${width}`;
  }

  function patch(e: ScheduleEvent) {
    value = value.map((m) => (m.id === e.id ? e : m));
    onchange?.(e);
  }

  function say(e: ScheduleEvent) {
    live = text.moved(e.title, dayName(e.date), t(e.start), t(e.end));
  }

  function focusEvent(eid: string) {
    const escaped =
      typeof CSS !== "undefined" && typeof CSS.escape === "function" ? CSS.escape(eid) : eid;
    cols?.querySelector<HTMLElement>(`[data-event="${escaped}"]`)?.focus();
  }

  function add(e: Omit<ScheduleEvent, "id" | "title"> & { title?: string }) {
    const ev: ScheduleEvent = { id: nextEventId(value), title: text.newEvent, ...e };
    value = [...value, ev];
    selected = ev.id;
    oncreate?.(ev);
    live = text.added(ev.title);
    tick().then(() => titleInput?.select());
  }

  function addDefault() {
    const day = days[0];
    if (!day) return;
    const start = Math.min(lo + 60, hi - 60);
    add({ date: day, start, end: Math.min(start + 60, hi) });
  }

  function remove(e: ScheduleEvent) {
    const i = value.indexOf(e);
    const remaining = value.filter((m) => m !== e);
    value = remaining;
    onremove?.(e);
    live = text.removed(e.title);
    const nextSel = remaining[Math.min(i, remaining.length - 1)]?.id ?? null;
    selected = nextSel;
    tick().then(() => (nextSel ? focusEvent(nextSel) : cols?.focus()));
  }

  function minuteAt(y: number) {
    const r = cols!.getBoundingClientRect();
    return Math.min(hi, Math.max(lo, snapTo(lo + ((y - r.top) / hourHeight) * 60, snap)));
  }

  function dayAt(x: number) {
    const r = cols!.getBoundingClientRect();
    const n = days.length;
    return Math.min(n - 1, Math.max(0, Math.floor(((x - r.left) / (r.width || 1)) * n)));
  }

  // --- pointer: drag empty time to create, drag an event to move it, drag its foot to resize ---
  function colDown(d: string, e: PointerEvent) {
    if (e.button || !editable || e.target !== e.currentTarget) return;
    selected = null;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    const a = minuteAt(e.clientY);
    drag = { kind: "make", date: d, a };
    draft = { date: d, start: a, end: a };
  }

  function eventDown(ev: ScheduleEvent, e: PointerEvent, kind: "move" | "size") {
    if (e.button) return;
    e.stopPropagation();
    selected = ev.id;
    if (!editable) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag =
      kind === "move"
        ? { kind, e: ev, y: e.clientY, col: dayAt(e.clientX) }
        : { kind, e: ev, y: e.clientY };
  }

  function move(e: PointerEvent) {
    const d = drag;
    if (!d) return;
    if (d.kind === "make") {
      const b = minuteAt(e.clientY);
      draft = { date: d.date, start: Math.min(d.a, b), end: Math.max(d.a, b) };
    } else if (d.kind === "move") {
      const dm = snapTo(((e.clientY - d.y) / hourHeight) * 60, snap);
      patch(moveEvent(d.e, dm, dayAt(e.clientX) - d.col, lo, hi));
    } else {
      const dm = snapTo(((e.clientY - d.y) / hourHeight) * 60, snap);
      patch(resizeEvent(d.e, dm, snap, hi));
    }
  }

  function up() {
    const was = drag;
    const made = draft;
    drag = null;
    draft = null;
    if (was?.kind === "make" && made && made.end - made.start >= snap) {
      add(made);
    } else if (was && was.kind !== "make") {
      const now = value.find((m) => m.id === was.e.id);
      if (now) say(now);
    }
  }

  // --- keyboard on an event ---
  function onKey(ev: ScheduleEvent, e: KeyboardEvent) {
    if ((e.target as HTMLElement).closest("input")) return;
    const arrows: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const a = arrows[logicalKey(e)];
    if (a && editable) {
      e.preventDefault();
      let next: ScheduleEvent;
      if (e.altKey) next = resizeEvent(ev, a[0] * snap, snap, hi);
      else next = moveEvent(ev, a[0] * snap, view === "week" ? a[1] : 0, lo, hi);
      // a day outside the shown week would lose the event from view
      if (!days.includes(next.date)) next = { ...next, date: ev.date };
      patch(next);
      say(next);
      // a new day is a new column: the element is rebuilt there, so focus has to be put back
      if (next.date !== ev.date) tick().then(() => focusEvent(ev.id));
    } else if ((e.key === "Delete" || e.key === "Backspace") && editable) {
      e.preventDefault();
      remove(ev);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selected = ev.id;
      tick().then(() => titleInput?.focus());
    }
  }

  function nav(n: number) {
    if (!first) return;
    date = toISO(addDays(fromISO(first), n * (view === "week" ? 7 : 1)));
  }
</script>

<div
  class={["bless-sched", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-sched__bar">
    <BlessButton size="sm" variant="outline" aria-label={text.prev} onclick={() => nav(-1)}>
      ‹
    </BlessButton>
    <BlessButton size="sm" variant="outline" onclick={() => (date = isoToday())}>
      {text.today}
    </BlessButton>
    <BlessButton size="sm" variant="outline" aria-label={text.next} onclick={() => nav(1)}>
      ›
    </BlessButton>
    <strong class="bless-sched__title" aria-live="polite">{title}</strong>
    {#if editable}
      <BlessButton size="sm" class="bless-sched__add" onclick={addDefault}>{text.add}</BlessButton>
    {/if}
  </div>

  {#if days.length}
    <div class="bless-sched__scroll">
      <div class="bless-sched__head" style={`--_n:${days.length}`}>
        <span class="bless-sched__corner"></span>
        {#each days as d (d)}
          <span
            class={["bless-sched__day", d === today ? "bless-sched__day--today" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            {colFmt.format(fromISO(d))}
          </span>
        {/each}
      </div>
      <div class="bless-sched__body">
        <div class="bless-sched__gutter" aria-hidden="true" style={`height:${height}px`}>
          {#each hours as h (h)}
            <span class="bless-sched__hour" style={`top:${px(h * 60)}px`}>{t(h * 60)}</span>
          {/each}
        </div>
        <!-- svelte-ignore a11y_no_static_element_interactions (pointer drag of an event; arrow keys on the focused event do the same) -->
        <div
          bind:this={cols}
          class="bless-sched__cols"
          style={`height:${height}px;--_n:${days.length};--_h:${hourHeight}px`}
          tabindex="-1"
          aria-describedby={hint}
          onpointermove={move}
          onpointerup={up}
          onpointercancel={up}
        >
          {#each days as d (d)}
            <div
              class="bless-sched__col"
              role="group"
              aria-label={dayName(d)}
              onpointerdown={(e) => colDown(d, e)}
            >
              {#each onDay(d) as e (e.id)}
                <div
                  class={["bless-sched__event", selected === e.id ? "bless-sched__event--sel" : ""]
                    .filter(Boolean)
                    .join(" ")}
                  style={eventStyle(d, e)}
                  data-event={e.id}
                  role="button"
                  aria-pressed={selected === e.id}
                  aria-label={nameOf(e)}
                  tabindex={tab === e.id ? 0 : -1}
                  onpointerdown={(ev) => eventDown(e, ev, "move")}
                  onkeydown={(ev) => onKey(e, ev)}
                  onfocus={() => (selected = e.id)}
                >
                  <span class="bless-sched__etitle">{e.title}</span>{" "}
                  <span class="bless-sched__etime">{t(e.start)}–{t(e.end)}</span>
                  {#if editable}
                    <span
                      class="bless-sched__foot"
                      aria-hidden="true"
                      onpointerdown={(ev) => eventDown(e, ev, "size")}
                    ></span>
                  {/if}
                </div>
              {/each}
              {#if draft && draft.date === d}
                <div
                  class="bless-sched__event bless-sched__event--draft"
                  style={boxStyle(draft)}
                ></div>
              {/if}
            </div>
          {/each}
        </div>
      </div>
    </div>
  {/if}

  {#if current && editable}
    <div class="bless-sched__edit">
      <label class="bless-sched__field">
        <span>{text.title}</span>
        <input
          bind:this={titleInput}
          class="bless-sched__input"
          type="text"
          value={current.title}
          oninput={(e) => patch({ ...current, title: (e.currentTarget as HTMLInputElement).value })}
        />
      </label>
      <span class="bless-sched__when">
        {dayName(current.date)}, {t(current.start)}–{t(current.end)}
      </span>
      <BlessButton size="sm" variant="outline" onclick={() => remove(current)}>
        {text.remove}
      </BlessButton>
    </div>
  {/if}

  <span id={hint} hidden>{text.hint}</span>
  <span class="bless-sched__live bless-sr" aria-live="polite">{live}</span>
</div>
