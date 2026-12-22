<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessRepeatFreq = "daily" | "weekly" | "monthly" | "yearly";

  export interface BlessRecurrence {
    freq: BlessRepeatFreq;
    interval: number;
    days?: number[];
    end: { type: "never" } | { type: "count"; count: number } | { type: "until"; until: string };
  }

  const CODES = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

  export function toRRule(r: BlessRecurrence): string {
    const parts = [`FREQ=${r.freq.toUpperCase()}`];
    if (r.interval > 1) parts.push(`INTERVAL=${r.interval}`);
    if (r.freq === "weekly" && r.days?.length)
      parts.push(
        `BYDAY=${[...r.days]
          .sort()
          .map((d) => CODES[d])
          .join(",")}`,
      );
    if (r.end.type === "count") parts.push(`COUNT=${r.end.count}`);
    if (r.end.type === "until") parts.push(`UNTIL=${r.end.until.replaceAll("-", "")}`);
    return parts.join(";");
  }

  export interface BlessRecurrencePickerLabels {
    every: string;
    unit: (freq: BlessRepeatFreq, n: number) => string;
    on: string;
    ends: string;
    never: string;
    after: string;
    times: string;
    onDate: string;
    summary: (parts: { every: string; days: string; end: string }) => string;
    everyUnit: (n: number, unit: string) => string;
    endCount: (n: number) => string;
    endUntil: (date: string) => string;
  }

  export interface BlessRecurrencePickerProps extends BlessExpressionOptions {
    locale?: string;
    labels?: Partial<BlessRecurrencePickerLabels>;
    value?: BlessRecurrence;
    onchange?: (value: BlessRecurrence) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { isoToday } from "@blessing-ui/core/utils/date";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessRecurrencePicker.css";

  const FREQS: BlessRepeatFreq[] = ["daily", "weekly", "monthly", "yearly"];

  let {
    expression,
    expressionMotion,
    locale = "en",
    labels,
    value = $bindable<BlessRecurrence>({
      freq: "weekly",
      interval: 1,
      days: [0],
      end: { type: "never" },
    }),
    onchange,
    class: className = "",
    ...rest
  }: BlessRecurrencePickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRecurrencePicker");
  const text = $derived<BlessRecurrencePickerLabels>({
    every: "Repeat every",
    unit: (f: BlessRepeatFreq, n: number) =>
      ({ daily: "day", weekly: "week", monthly: "month", yearly: "year" })[f] +
      (n === 1 ? "" : "s"),
    on: "On",
    ends: "Ends",
    never: "Never",
    after: "After",
    times: "times",
    onDate: "On",
    summary: (p: { every: string; days: string; end: string }) =>
      [p.every, p.days && `on ${p.days}`, p.end].filter(Boolean).join(", "),
    everyUnit: (n: number, u: string) => (n === 1 ? `Every ${u}` : `Every ${n} ${u}`),
    endCount: (n: number) => (n === 1 ? "once" : `${n} times`),
    endUntil: (d: string) => `until ${d}`,
    ...(pack() as Partial<BlessRecurrencePickerLabels>),
    ...labels,
  });

  const uid = $props.id();

  const dayNames = $derived(
    Array.from({ length: 7 }, (_, i) => {
      const d = new Date(Date.UTC(2026, 0, 5 + i));
      const f = (weekday: "short" | "long") =>
        new Intl.DateTimeFormat(locale, { weekday, timeZone: "UTC" }).format(d);
      return { short: f("short"), long: f("long") };
    }),
  );

  const list = (items: string[]) =>
    new Intl.ListFormat(locale, { type: "conjunction" }).format(items);
  const date = (iso: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(
      new Date(`${iso}T00:00:00Z`),
    );

  function set(patch: Partial<BlessRecurrence>) {
    value = { ...value, ...patch };
    onchange?.(value);
  }

  function toggleDay(i: number) {
    const days = new Set(value.days ?? []);
    if (days.has(i) && days.size > 1) days.delete(i);
    else days.add(i);
    set({ days: [...days].sort() });
  }

  const sentence = $derived.by(() => {
    const r = value;
    const every = text.everyUnit(r.interval, text.unit(r.freq, r.interval));
    const days =
      r.freq === "weekly" && r.days?.length ? list(r.days.map((d) => dayNames[d]!.long)) : "";
    const end =
      r.end.type === "count"
        ? text.endCount(r.end.count)
        : r.end.type === "until"
          ? text.endUntil(date(r.end.until))
          : "";
    return text.summary({ every, days, end });
  });
</script>

<fieldset
  class={["bless-repeat", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-repeat__row">
    <label for={`${uid}-n`}>{text.every}</label>
    <input
      id={`${uid}-n`}
      class="bless-repeat__field bless-repeat__num"
      type="number"
      min="1"
      max="99"
      value={value.interval}
      onchange={(e) =>
        set({
          interval: Math.min(
            99,
            Math.max(1, Math.round(+(e.currentTarget as HTMLInputElement).value) || 1),
          ),
        })}
    />
    <select
      class="bless-repeat__field"
      aria-label={text.every}
      value={value.freq}
      onchange={(e) =>
        set({ freq: (e.currentTarget as HTMLSelectElement).value as BlessRepeatFreq })}
    >
      {#each FREQS as f (f)}
        <option value={f}>{text.unit(f, value.interval)}</option>
      {/each}
    </select>
  </div>
  {#if value.freq === "weekly"}
    <div class="bless-repeat__row" role="group" aria-label={text.on}>
      <span aria-hidden="true">{text.on}</span>
      <span class="bless-repeat__days">
        {#each dayNames as d, i (i)}
          <button
            type="button"
            class="bless-repeat__day"
            aria-pressed={!!value.days?.includes(i)}
            title={d.long}
            onclick={() => toggleDay(i)}
          >
            <span aria-hidden="true">{d.short}</span>
            <span class="bless-sr">{d.long}</span>
          </button>
        {/each}
      </span>
    </div>
  {/if}
  <div class="bless-repeat__row bless-repeat__end" role="radiogroup" aria-label={text.ends}>
    <span aria-hidden="true">{text.ends}</span>
    <span class="bless-repeat__ends">
      <label class="bless-repeat__choice">
        <input
          type="radio"
          name={`${uid}-end`}
          checked={value.end.type === "never"}
          onchange={() => set({ end: { type: "never" } })}
        />
        {text.never}
      </label>
      <label class="bless-repeat__choice">
        <input
          type="radio"
          name={`${uid}-end`}
          checked={value.end.type === "count"}
          onchange={() => set({ end: { type: "count", count: 10 } })}
        />
        {text.after}
        <input
          class="bless-repeat__field bless-repeat__num"
          type="number"
          min="1"
          aria-label={`${text.after} … ${text.times}`}
          disabled={value.end.type !== "count"}
          value={value.end.type === "count" ? value.end.count : 10}
          onchange={(e) =>
            set({
              end: {
                type: "count",
                count: Math.max(1, Math.round(+(e.currentTarget as HTMLInputElement).value) || 1),
              },
            })}
        />
        {text.times}
      </label>
      <label class="bless-repeat__choice">
        <input
          type="radio"
          name={`${uid}-end`}
          checked={value.end.type === "until"}
          onchange={() => set({ end: { type: "until", until: isoToday() } })}
        />
        {text.onDate}
        <input
          class="bless-repeat__field"
          type="date"
          aria-label={text.ends}
          disabled={value.end.type !== "until"}
          value={value.end.type === "until" ? value.end.until : ""}
          onchange={(e) => {
            const v = (e.currentTarget as HTMLInputElement).value;
            if (v) set({ end: { type: "until", until: v } });
          }}
        />
      </label>
    </span>
  </div>
  <p class="bless-repeat__summary" role="status">{sentence}</p>
</fieldset>
