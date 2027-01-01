<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessHeatmapCalendarLabels {
    less: string;
    more: string;
    count: (n: number, unit: string) => string;
    total: (count: string, weeks: number) => string;
    day: (count: string, date: string) => string;
  }

  export interface BlessHeatmapCalendarProps extends BlessExpressionOptions {
    /** the picked day */
    value?: string | null;
    /** counts by ISO date: `{ "2026-09-27": 4 }`; missing days are 0 */
    data?: Record<string, number>;
    /** last day shown, ISO; defaults to today */
    end?: string;
    weeks?: number;
    /** first row of each column: 0 Sunday, 1 Monday */
    weekStart?: 0 | 1;
    /** intensity steps above zero */
    levels?: number;
    /** the count that fills the darkest step; defaults to the largest value in `data` */
    max?: number;
    locale?: string;
    /** what is counted, singular: "contribution" */
    unit?: string;
    legend?: boolean;
    label?: string;
    /** words: `count` gets the number and `unit`; `total` and `day` get the counted text */
    labels?: Partial<BlessHeatmapCalendarLabels>;
    class?: string;
    onchange?: (value: string | null) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { onMount, tick } from "svelte";
  import { addDays, fromISO, isoToday, toISO } from "@blessing-ui/core/utils/date";
  import BlessInput from "./BlessInput.svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessHeatmapCalendar.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<string | null>(null),
    data = {},
    end,
    weeks = 53,
    weekStart = 1,
    levels = 4,
    max,
    locale,
    unit = "contribution",
    legend = true,
    label = "Activity",
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessHeatmapCalendarProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessHeatmapCalendar");
  const text = $derived<BlessHeatmapCalendarLabels>({
    less: "Less",
    more: "More",
    count: (n: number, u: string) => `${n} ${u}${n === 1 ? "" : "s"}`,
    total: (count: string, w: number) => `${count} in ${w} weeks`,
    day: (count: string, date: string) => `${count} on ${date}`,
    ...(pack() as Partial<BlessHeatmapCalendarLabels>),
    ...labels,
  });

  const endDate = $derived(fromISO(end ?? isoToday()));
  const firstDate = $derived.by(() => {
    const back = (endDate.getDay() - weekStart + 7) % 7;
    return addDays(endDate, -back - (weeks - 1) * 7);
  });
  const top = $derived(max ?? Math.max(1, ...Object.values(data)));
  const dayFmt = $derived(
    new Intl.DateTimeFormat(locale, {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
  );
  const monthFmt = $derived(new Intl.DateTimeFormat(locale, { month: "short" }));
  const plural = (n: number) => text.count(n, unit);

  const days = $derived.by(() => {
    const out: { iso: string; v: number; level: number; text: string; shown: boolean }[] = [];
    for (let i = 0; i < weeks * 7; i++) {
      const d = addDays(firstDate, i);
      const iso = toISO(d);
      const v = data[iso] ?? 0;
      out.push({
        iso,
        v,
        level: v > 0 ? Math.min(levels, Math.max(1, Math.ceil((v / top) * levels))) : 0,
        text: text.day(plural(v), dayFmt.format(d)),
        shown: d <= endDate,
      });
    }
    return out;
  });

  const total = $derived(days.reduce((a, d) => a + (d.shown ? d.v : 0), 0));

  const months = $derived.by(() => {
    const out = Array.from({ length: weeks }, (_, w) => {
      const d = addDays(firstDate, w * 7);
      const prev = addDays(d, -7);
      return w === 0 || d.getMonth() !== prev.getMonth() ? monthFmt.format(d) : "";
    });
    // a first month with less than three columns has no room for its name
    if (out.slice(1, 3).some(Boolean)) out[0] = "";
    return out;
  });

  const weekdays = $derived.by(() => {
    const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: "short" });
    return Array.from({ length: 7 }, (_, r) =>
      r % 2 ? weekdayFmt.format(addDays(firstDate, r)) : "",
    );
  });

  const swatches = $derived(Array.from({ length: levels + 1 }, (_, i) => i));

  let readout = $state("");
  let root = $state<HTMLElement | undefined>();
  // the newest week is at the end: on a narrow screen, open there and not at the oldest week
  let scroller = $state<HTMLElement | undefined>();
  let stop = $state<string | null>(null);

  const first = $derived(toISO(firstDate));
  const last = $derived(toISO(endDate));
  const picked = $derived(days.find((d) => d.iso === value)?.text);

  const tab = $derived(stop && stop >= first && stop <= last ? stop : picked ? value : last);

  onMount(() => {
    const el = scroller;
    if (el) {
      if (value && picked) reveal(value);
      else
        el.scrollLeft = getComputedStyle(el).direction === "rtl" ? -el.scrollWidth : el.scrollWidth;
    }
  });

  function reveal(iso: string) {
    const cell = root?.querySelector<HTMLElement>(`[data-date="${iso}"]`);
    if (!cell || !scroller) return;
    const frame = scroller.getBoundingClientRect();
    const day = cell.getBoundingClientRect();
    scroller.scrollLeft += day.left - frame.left - (frame.width - day.width) / 2;
  }

  function choose(next: string | null) {
    stop = next ?? stop;
    value = next;
    onchange?.(next);
  }

  function go(iso: string) {
    if (iso < first || iso > last) return;
    stop = iso;
    tick().then(() => root?.querySelector<HTMLElement>(`[data-date="${iso}"]`)?.focus());
  }

  function onKey(iso: string, e: KeyboardEvent) {
    const k = logicalKey(e);
    const d = fromISO(iso);
    const step: Record<string, number> = {
      ArrowUp: -1,
      ArrowDown: 1,
      ArrowLeft: -7,
      ArrowRight: 7,
    };
    if (k in step) {
      e.preventDefault();
      go(toISO(addDays(d, step[k]!)));
    } else if (k === "Home") {
      e.preventDefault();
      go(first);
    } else if (k === "End") {
      e.preventDefault();
      go(last);
    }
  }
</script>

<div
  bind:this={root}
  class={["bless-heat", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div bind:this={scroller} class="bless-heat__scroll">
    <div
      class="bless-heat__grid"
      style={`--bless-heat-weeks:${weeks};--bless-heat-levels:${levels}`}
    >
      {#each months as m, w (w)}
        <span
          class="bless-heat__month"
          aria-hidden="true"
          style={`grid-column:${w + 2};grid-row:1`}
        >
          {m}
        </span>
      {/each}
      {#each weekdays as n, r (r)}
        <span
          class="bless-heat__weekday"
          aria-hidden="true"
          style={`grid-column:1;grid-row:${r + 2}`}
        >
          {n}
        </span>
      {/each}
      {#each days as d, i (d.iso)}
        {#if d.shown}
          <button
            type="button"
            class={["bless-heat__cell", value === d.iso ? "bless-heat__cell--on" : ""]
              .filter(Boolean)
              .join(" ")}
            style={`grid-column:${Math.floor(i / 7) + 2};grid-row:${(i % 7) + 2};--bless-heat-l:${d.level / levels}`}
            data-date={d.iso}
            data-level={d.level}
            tabindex={tab === d.iso ? 0 : -1}
            aria-label={d.text}
            aria-pressed={value === d.iso}
            onclick={() => choose(value === d.iso ? null : d.iso)}
            onkeydown={(e) => onKey(d.iso, e)}
            onfocus={() => {
              stop = d.iso;
              readout = d.text;
            }}
            onmouseenter={() => (readout = d.text)}
            onmouseleave={() => (readout = "")}
            onblur={() => (readout = "")}
          ></button>
        {/if}
      {/each}
    </div>
  </div>
  <div class="bless-heat__foot">
    <BlessInput
      type="date"
      size="lg"
      aria-label={label}
      min={first}
      max={last}
      value={value ?? ""}
      onchange={(input) => {
        const iso = String(input);
        if (iso && (iso < first || iso > last)) return;
        if (iso) reveal(iso);
        choose(iso || null);
      }}
      onblur={(e) => {
        const field = e.currentTarget as HTMLInputElement;
        if (!field.validity.valid) field.value = value ?? "";
      }}
    />
    <span class="bless-heat__readout" aria-live="polite">
      {readout || picked || text.total(plural(total), weeks)}
    </span>
    {#if legend}
      <span class="bless-heat__legend" aria-hidden="true">
        {text.less}
        {#each swatches as l (l)}
          <i class="bless-heat__cell bless-heat__swatch" style={`--bless-heat-l:${l / levels}`}></i>
        {/each}
        {text.more}
      </span>
    {/if}
  </div>
</div>
