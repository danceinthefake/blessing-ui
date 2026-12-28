<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessDeliveryWindow {
    id: string;
    /** HH:MM */
    start: string;
    end: string;
    fee: number;
    full?: boolean;
  }

  export interface BlessDeliveryDay {
    /** YYYY-MM-DD */
    date: string;
    windows: BlessDeliveryWindow[];
  }

  export interface BlessDeliveryPickerLabels {
    day: string;
    time: string;
    free: string;
    full: string;
  }

  export interface BlessDeliveryPickerProps extends BlessExpressionOptions {
    days: BlessDeliveryDay[];
    /** the id of the chosen window */
    value?: string;
    currency?: string;
    locale?: string;
    labels?: Partial<BlessDeliveryPickerLabels>;
    onchange?: (id: string | undefined) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessDeliveryPicker.css";

  let {
    expression,
    expressionMotion,
    days,
    value = $bindable<string | undefined>(undefined),
    currency = "USD",
    locale = "en",
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessDeliveryPickerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessDeliveryPicker");
  const text = $derived<BlessDeliveryPickerLabels>({
    day: "Delivery day",
    time: "Delivery time",
    free: "Free",
    full: "Full",
    ...(pack() as Partial<BlessDeliveryPickerLabels>),
    ...labels,
  });

  const uid = $props.id();

  function dayOf(id?: string): string | undefined {
    return days.find((d) => d.windows.some((w) => w.id === id))?.date;
  }

  // The active day follows the chosen window; otherwise it defaults to the first day with room.
  let pickedDay = $state<string | undefined>(undefined);
  const defaultDay = $derived(
    dayOf(value) ?? days.find((d) => d.windows.some((w) => !w.full))?.date ?? days[0]?.date,
  );
  const day = $derived(pickedDay ?? defaultDay);

  $effect(() => {
    const d = dayOf(value);
    if (d) pickedDay = d;
  });

  const windows = $derived(days.find((d) => d.date === day)?.windows ?? []);
  const dayFmt = $derived({
    week: new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }),
    date: new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" }),
  });
  const money = $derived(moneyFormat(locale, currency));

  function at(iso: string): Date {
    return new Date(`${iso}T00:00:00Z`);
  }

  function fee(n: number): string {
    return n === 0 ? text.free : money.format(n);
  }

  function allFull(d: BlessDeliveryDay): boolean {
    return d.windows.every((w) => w.full);
  }

  function pickWindow(id: string) {
    value = id;
    onchange?.(id);
  }
</script>

<div
  class={["bless-delivery", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <fieldset class="bless-delivery__set">
    <legend class="bless-delivery__legend">{text.day}</legend>
    <div class="bless-delivery__days">
      {#each days as d (d.date)}
        <label
          class={["bless-delivery__day", allFull(d) ? "is-full" : ""].filter(Boolean).join(" ")}
        >
          <input
            type="radio"
            name={`${uid}-day`}
            value={d.date}
            checked={day === d.date}
            disabled={allFull(d)}
            onchange={() => {
              pickedDay = d.date;
            }}
          />
          <span class="bless-delivery__week">{dayFmt.week.format(at(d.date))}</span>{" "}
          <span class="bless-delivery__date">{dayFmt.date.format(at(d.date))}</span>{" "}
          {#if allFull(d)}
            <span class="bless-delivery__tag">{text.full}</span>
          {/if}
        </label>
      {/each}
    </div>
  </fieldset>
  <fieldset class="bless-delivery__set">
    <legend class="bless-delivery__legend">{text.time}</legend>
    <div class="bless-delivery__windows">
      {#each windows as w (w.id)}
        <label
          class={["bless-delivery__window", w.full ? "is-full" : ""].filter(Boolean).join(" ")}
        >
          <input
            type="radio"
            name={`${uid}-window`}
            value={w.id}
            checked={value === w.id}
            disabled={w.full}
            onchange={() => pickWindow(w.id)}
          />
          <span class="bless-delivery__time">{w.start}–{w.end}</span>{" "}
          <span class="bless-delivery__fee">{w.full ? text.full : fee(w.fee)}</span>
        </label>
      {/each}
    </div>
  </fieldset>
</div>
