<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  /** An event on one day. With no `start`, it is an event for the whole day. Fits `BlessScheduleEvent`. */
  export interface BlessCalendarEvent {
    id: string;
    title: string;
    /** `YYYY-MM-DD` */
    date: string;
    /** minutes after midnight, local time */
    start?: number;
    end?: number;
    /** a token name or any CSS color; default: the first chart color */
    color?: string;
  }

  export interface BlessEventCalendarLabels {
    prev: string;
    next: string;
    today: string;
    more: (n: number) => string;
    less: string;
  }

  export interface BlessEventCalendarProps extends BlessExpressionOptions {
    events: BlessCalendarEvent[];
    /** any day in the month shown */
    date?: string | null;
    /** 0 = Sunday, 1 = Monday */
    weekStart?: 0 | 1;
    /** the most events in a day before "+n more" */
    max?: number;
    locale?: string;
    label?: string;
    labels?: Partial<BlessEventCalendarLabels>;
    class?: string;
    onselect?: (event: BlessCalendarEvent) => void;
    onchange?: (date: string | null) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { addDays, addMonths, fromISO, isoToday, toISO } from "@blessing-ui/core/utils/date";
  import { fmtTime, weekOf } from "@blessing-ui/core/utils/schedule";
  import { chartColor } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessEventCalendar.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    events,
    date = $bindable<string | null>(null),
    weekStart = 1,
    max = 3,
    locale = "en",
    label = "Calendar",
    labels,
    class: className = "",
    onselect,
    onchange,
    ...rest
  }: BlessEventCalendarProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEventCalendar");
  const text = $derived<BlessEventCalendarLabels>({
    prev: "Previous month",
    next: "Next month",
    today: "Today",
    more: (n: number) => `+${n} more`,
    less: "Show less",
    ...(pack() as Partial<BlessEventCalendarLabels>),
    ...labels,
  });

  // the clock is read after mount, so a server-rendered page and its first client render agree
  let today = $state("");
  $effect(() => {
    const t = isoToday();
    today = t;
    untrack(() => {
      if (!date) date = events[0]?.date ?? t;
    });
  });

  const month = $derived(date ? fromISO(date) : undefined);
  const title = $derived(
    month ? new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(month) : "",
  );
  const weekdays = $derived.by(() => {
    const shortFmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const longFmt = new Intl.DateTimeFormat(locale, { weekday: "long" });
    // 2026-11-01 is a Sunday
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(2026, 10, 1 + ((i + weekStart) % 7));
      return { short: shortFmt.format(d), long: longFmt.format(d) };
    });
  });

  // whole weeks from the week of the 1st to the week of the last day
  const weeks = $derived.by(() => {
    if (!month) return [];
    const first = fromISO(
      weekOf(toISO(new Date(month.getFullYear(), month.getMonth(), 1)), weekStart),
    );
    const last = new Date(month.getFullYear(), month.getMonth() + 1, 0);
    const out: string[][] = [];
    for (let d = first; d <= last; d = addDays(d, 7)) {
      out.push(Array.from({ length: 7 }, (_, i) => toISO(addDays(d, i))));
    }
    return out;
  });

  const byDay = $derived.by(() => {
    const map = new Map<string, BlessCalendarEvent[]>();
    for (const e of events) map.set(e.date, [...(map.get(e.date) ?? []), e]);
    // whole-day events first, then by start time
    for (const list of map.values()) list.sort((a, b) => (a.start ?? -1) - (b.start ?? -1));
    return map;
  });

  let open = $state<string | undefined>(undefined);
  const dayLabel = $derived(
    new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" }),
  );

  function inMonth(iso: string): boolean {
    return !!month && fromISO(iso).getMonth() === month.getMonth();
  }

  function shown(iso: string): BlessCalendarEvent[] {
    const list = byDay.get(iso) ?? [];
    return open === iso || list.length <= max ? list : list.slice(0, max - 1);
  }

  function hiddenCount(iso: string): number {
    return (byDay.get(iso)?.length ?? 0) - shown(iso).length;
  }

  function dayNum(iso: string): number {
    return fromISO(iso).getDate();
  }

  function goToday() {
    date = today;
    open = undefined;
    onchange?.(today);
  }

  function go(n: number) {
    if (month) {
      const next = toISO(addMonths(month, n));
      date = next;
      onchange?.(next);
    }
    open = undefined;
  }
</script>

<section
  class={["bless-evcal", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-evcal__head">
    <div class="bless-evcal__title" aria-live="polite">{title}</div>
    <BlessButton size="sm" variant="outline" onclick={goToday}>{text.today}</BlessButton>
    <BlessButton size="sm" variant="outline" icon aria-label={text.prev} onclick={() => go(-1)}>
      <span aria-hidden="true" class="bless-evcal__arrow">‹</span>
    </BlessButton>
    <BlessButton size="sm" variant="outline" icon aria-label={text.next} onclick={() => go(1)}>
      <span aria-hidden="true" class="bless-evcal__arrow">›</span>
    </BlessButton>
  </header>
  <table class="bless-evcal__grid">
    <thead>
      <tr>
        {#each weekdays as w (w.long)}
          <th scope="col">
            <abbr title={w.long}>{w.short}</abbr>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each weeks as week (week[0])}
        <tr>
          {#each week as d (d)}
            {@const dayEvents = byDay.get(d)}
            {@const hidden = hiddenCount(d)}
            <td
              class={[
                "bless-evcal__day",
                !inMonth(d) ? "bless-evcal__day--out" : "",
                d === today ? "bless-evcal__day--today" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span class="bless-evcal__num" aria-hidden="true">{dayNum(d)}</span>
              <span class="bless-sr">{dayLabel.format(fromISO(d))}</span>
              {#if dayEvents}
                <ul role="list" class="bless-evcal__events">
                  {#each shown(d) as e (e.id)}
                    <li>
                      <button
                        type="button"
                        class={[
                          "bless-evcal__event",
                          e.start === undefined ? "bless-evcal__event--allday" : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        style:--_c={chartColor(e.color, 0)}
                        onclick={() => onselect?.(e)}
                      >
                        {#if e.start !== undefined}
                          <span class="bless-evcal__time">{fmtTime(e.start, locale)}</span>
                        {/if}
                        {e.title}
                      </button>
                    </li>
                  {/each}
                  {#if hidden > 0 || open === d}
                    <li>
                      <button
                        type="button"
                        class="bless-evcal__more"
                        aria-expanded={open === d}
                        onclick={() => {
                          open = open === d ? undefined : d;
                        }}
                      >
                        {open === d ? text.less : text.more(hidden)}
                      </button>
                    </li>
                  {/if}
                </ul>
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</section>
