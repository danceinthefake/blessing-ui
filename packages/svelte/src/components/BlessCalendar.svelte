<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessCalendarLabels {
    prev: string;
    next: string;
  }

  export interface BlessCalendarProps extends BlessExpressionOptions {
    value?: string | [string, string];
    /** range mode: value is [start, end] */
    range?: boolean;
    min?: string;
    max?: string;
    /** 0 = Sunday, 1 = Monday */
    weekStart?: 0 | 1;
    locale?: string;
    disabledDates?: (iso: string) => boolean;
    /** month shown initially (YYYY-MM); defaults to value or today */
    month?: string;
    labels?: Partial<BlessCalendarLabels>;
    class?: string;
    onchange?: (value: string | [string, string]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { addDays, addMonths, fromISO, isoToday, toISO } from "@blessing-ui/core/utils/date";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessCalendar.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<string | [string, string] | undefined>(undefined),
    range = false,
    min,
    max,
    weekStart = 1,
    locale = "ja-JP",
    disabledDates,
    month,
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessCalendarProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCalendar");
  const text = $derived<BlessCalendarLabels>({
    prev: "Previous month",
    next: "Next month",
    ...(pack() as Partial<BlessCalendarLabels>),
    ...labels,
  });

  const id = $props.id();
  const first = $derived((Array.isArray(value) ? value[0] : value) || undefined);
  const anchor = $derived(month ? `${month}-01` : first);

  // Anything read from the clock waits for mount: a static page built on one day and served on
  // another would otherwise hydrate with a different today, tab stop or month.
  let mounted = $state(false);
  let today = $state("");
  let viewDate = $state<Date | undefined>(undefined);
  let focusedState = $state<string | undefined>(undefined);
  let hover = $state<string | undefined>(undefined);
  let pending = $state<string | undefined>(undefined); // range start awaiting end

  const ready = $derived(mounted || Boolean(anchor));
  const view = $derived(viewDate ?? fromISO(anchor ?? (today || "2000-01-01")));
  const focused = $derived(focusedState ?? first ?? anchor ?? (today || "2000-01-01"));

  $effect(() => {
    today = isoToday();
    mounted = true;
  });

  let prevFirst: string | undefined;
  $effect(() => {
    const v = first;
    if (v && v !== prevFirst) {
      viewDate = addMonths(fromISO(v), 0);
    }
    prevFirst = v;
  });

  // the roving-tabindex cell must be in the visible month, or the grid leaves the Tab order
  $effect(() => {
    const v = view;
    const current = untrack(() => focused);
    const d = fromISO(current);
    if (d.getFullYear() !== v.getFullYear() || d.getMonth() !== v.getMonth()) {
      focusedState = toISO(new Date(v.getFullYear(), v.getMonth(), Math.min(d.getDate(), 28)));
    }
  });

  const fmtMonth = $derived(
    new Intl.DateTimeFormat(locale, { year: "numeric", month: "long" }).format(view),
  );
  // Full dates can pad the day (e.g. "01" in Indonesian). Match the visible day.
  const fmtFull = $derived(
    new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  );
  const dayNames = $derived.by(() => {
    const f = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const base = new Date(2024, 0, 7 + weekStart); // a Sunday + offset
    return Array.from({ length: 7 }, (_, i) => f.format(addDays(base, i)));
  });

  const cells = $derived.by(() => {
    const y = view.getFullYear();
    const m = view.getMonth();
    const start = new Date(y, m, 1);
    const lead = (start.getDay() - weekStart + 7) % 7;
    const out: { iso: string; date: Date; outside: boolean }[] = [];
    for (let i = -lead; out.length < 42; i++) {
      const d = new Date(y, m, 1 + i);
      out.push({ iso: toISO(d), date: d, outside: d.getMonth() !== m });
    }
    return out;
  });

  const rangeSel = $derived.by<[string, string] | null>(() => {
    if (!range) return null;
    if (pending) {
      const b = hover ?? focused;
      return b < pending ? [b, pending] : [pending, b];
    }
    return Array.isArray(value) ? value : null;
  });

  const weeks = [0, 1, 2, 3, 4, 5];

  function isDisabled(iso: string) {
    return Boolean((min && iso < min) || (max && iso > max) || disabledDates?.(iso));
  }

  function isSelected(iso: string) {
    return range ? rangeSel?.[0] === iso || rangeSel?.[1] === iso : value === iso;
  }

  function inRange(iso: string) {
    return Boolean(rangeSel && iso > rangeSel[0] && iso < rangeSel[1]);
  }

  function select(iso: string) {
    if (isDisabled(iso)) return;
    focusedState = iso;
    if (!range) {
      value = iso;
      onchange?.(iso);
      return;
    }
    if (!pending) {
      pending = iso;
      return;
    }
    const next: [string, string] = iso < pending ? [iso, pending] : [pending, iso];
    value = next;
    pending = undefined;
    onchange?.(next);
  }

  function moveFocus(days: number) {
    const next = addDays(fromISO(focused), days);
    const nextIso = toISO(next);
    focusedState = nextIso;
    if (next.getMonth() !== view.getMonth() || next.getFullYear() !== view.getFullYear()) {
      viewDate = new Date(next.getFullYear(), next.getMonth(), 1);
    }
    if (typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => document.getElementById(`${id}-${nextIso}`)?.focus());
    }
  }

  function shiftMonth(n: number, keepFocus = false) {
    const nextView = addMonths(view, n);
    viewDate = nextView;
    const d = fromISO(focused);
    let targetIso = focused;
    if (d.getFullYear() !== nextView.getFullYear() || d.getMonth() !== nextView.getMonth()) {
      targetIso = toISO(
        new Date(nextView.getFullYear(), nextView.getMonth(), Math.min(d.getDate(), 28)),
      );
      focusedState = targetIso;
    }
    if (keepFocus && typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => document.getElementById(`${id}-${targetIso}`)?.focus());
    }
  }

  function onKey(e: KeyboardEvent) {
    const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in map) {
      e.preventDefault();
      moveFocus(map[logicalKey(e)]!);
    } else if (e.key === "PageUp") {
      e.preventDefault();
      shiftMonth(e.shiftKey ? -12 : -1, true);
    } else if (e.key === "PageDown") {
      e.preventDefault();
      shiftMonth(e.shiftKey ? 12 : 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      moveFocus(-((fromISO(focused).getDay() - weekStart + 7) % 7));
    } else if (e.key === "End") {
      e.preventDefault();
      moveFocus(6 - ((fromISO(focused).getDay() - weekStart + 7) % 7));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select(focused);
    }
  }
</script>

<div
  class={["bless-calendar", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={ready ? fmtMonth : undefined}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-calendar__head">
    <button
      type="button"
      class="bless-calendar__nav"
      aria-label={text.prev}
      onclick={() => shiftMonth(-1)}
    >
      <BlessIcon name="chevron-left" size="sm" />
    </button>
    <span class="bless-calendar__month" aria-live="polite">{ready ? fmtMonth : ""}</span>
    <button
      type="button"
      class="bless-calendar__nav"
      aria-label={text.next}
      onclick={() => shiftMonth(1)}
    >
      <BlessIcon name="chevron-right" size="sm" />
    </button>
  </div>
  {#if !ready}
    <div class="bless-calendar__grid bless-calendar__grid--pending"></div>
  {:else}
    <div class="bless-calendar__grid" role="grid" tabindex="-1" onkeydown={onKey}>
      <div role="row" class="bless-calendar__row bless-calendar__row--head">
        {#each dayNames as d (d)}
          <span role="columnheader" class="bless-calendar__dow">{d}</span>
        {/each}
      </div>
      {#each weeks as w (w)}
        <div role="row" class="bless-calendar__row">
          {#each cells.slice(w * 7, (w + 1) * 7) as c (c.iso)}
            <button
              id={`${id}-${c.iso}`}
              type="button"
              role="gridcell"
              class={[
                "bless-calendar__day",
                c.outside ? "bless-calendar__day--outside" : "",
                c.iso === today ? "bless-calendar__day--today" : "",
                isSelected(c.iso) ? "bless-calendar__day--selected" : "",
                inRange(c.iso) ? "bless-calendar__day--in-range" : "",
                rangeSel?.[0] === c.iso ? "bless-calendar__day--start" : "",
                rangeSel?.[1] === c.iso ? "bless-calendar__day--end" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              tabindex={c.iso === focused ? 0 : -1}
              aria-selected={isSelected(c.iso) || undefined}
              aria-disabled={isDisabled(c.iso) || undefined}
              aria-label={fmtFull.format(c.date)}
              onclick={() => select(c.iso)}
              onmouseenter={() => (hover = c.iso)}
              onmouseleave={() => (hover = undefined)}
              onfocus={() => (focusedState = c.iso)}
            >
              {c.date.getDate()}
            </button>
          {/each}
        </div>
      {/each}
    </div>
  {/if}
</div>
