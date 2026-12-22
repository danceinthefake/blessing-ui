<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { DayBlock } from "@blessing-ui/core/utils/dayBlocks";

  export type { DayBlock };

  export interface BlessRangeCalendarLabels {
    prev: string;
    next: string;
    clear: string;
    summary: (days: number, blocks: number) => string;
    selected: (day: string) => string;
    cleared: (day: string) => string;
    hint: string;
  }

  export interface BlessRangeCalendarProps extends BlessExpressionOptions {
    weekStart?: 0 | 1;
    locale?: string;
    min?: string;
    max?: string;
    disabledDates?: (iso: string) => boolean;
    month?: string;
    label?: string;
    labels?: Partial<BlessRangeCalendarLabels>;
    value?: string[];
    summary?: Snippet<[{ blocks: DayBlock[] }]>;
    onchange?: (blocks: DayBlock[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { addDays, addMonths, fromISO, isoToday, toISO } from "@blessing-ui/core/utils/date";
  import { applyRange, blocks as blocksOf, rangeBetween } from "@blessing-ui/core/utils/dayBlocks";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { tick, untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessRangeCalendar.css";

  let {
    expression,
    expressionMotion,
    weekStart = 1,
    locale = "en",
    min,
    max,
    disabledDates,
    month: monthProp,
    label = "Days",
    labels,
    value = $bindable<string[]>([]),
    summary: summarySnippet,
    onchange,
    class: className = "",
    ...rest
  }: BlessRangeCalendarProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRangeCalendar");
  const text = $derived<BlessRangeCalendarLabels>({
    prev: "Previous month",
    next: "Next month",
    clear: "Clear all",
    summary: (d: number, b: number) =>
      d ? `${d} day${d === 1 ? "" : "s"} in ${b} block${b === 1 ? "" : "s"}` : "No days chosen",
    selected: (d: string) => `${d} chosen`,
    cleared: (d: string) => `${d} cleared`,
    hint: "Arrow keys move, Space toggles a day, hold Shift and press arrows to paint, Page Up and Down change month.",
    ...(pack() as Partial<BlessRangeCalendarLabels>),
    ...labels,
  });

  const id = $props.id();
  const hintId = `${id}-hint`;

  // month and value only choose the first month shown; the arrows change it after that
  let shown = $state<Date | null>(
    untrack(() =>
      monthProp
        ? fromISO(`${monthProp}-01`)
        : value[0]
          ? fromISO(`${value[0].slice(0, 7)}-01`)
          : null,
    ),
  );
  let today = $state("");
  let cursor = $state("");

  $effect(() => {
    today = isoToday();
    if (!shown) shown = fromISO(`${today.slice(0, 7)}-01`);
    if (!cursor && shown) cursor = firstOf(shown);
  });

  const firstOf = (d: Date) => toISO(new Date(d.getFullYear(), d.getMonth(), 1));

  const monthFmt = $derived(new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }));
  const dayFmt = $derived(
    new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  );
  const weekdayFmt = $derived(new Intl.DateTimeFormat(locale, { weekday: "short" }));
  const heads = $derived(
    Array.from({ length: 7 }, (_, i) =>
      weekdayFmt.format(addDays(new Date(2023, 0, 1 + weekStart + i), 0)),
    ),
  );

  const off = (iso: string) =>
    (min != null && iso < min) || (max != null && iso > max) || !!disabledDates?.(iso);

  const chosen = $derived(new Set(value));

  const weeks = $derived.by(() => {
    const s = shown;
    if (!s) return [] as (string | null)[][];
    const lead = (new Date(s.getFullYear(), s.getMonth(), 1).getDay() - weekStart + 7) % 7;
    const days = new Date(s.getFullYear(), s.getMonth() + 1, 0).getDate();
    const cells: (string | null)[] = [
      ...Array(lead).fill(null),
      ...Array.from({ length: days }, (_, i) =>
        toISO(new Date(s.getFullYear(), s.getMonth(), i + 1)),
      ),
    ];
    while (cells.length % 7) cells.push(null);
    return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  });

  let paint = $state<{ from: string; to: string; mode: "set" | "clear" } | null>(null);
  const preview = $derived(paint ? new Set(rangeBetween(paint.from, paint.to)) : null);
  let live = $state("");

  function commit(range: string[], mode: "set" | "clear") {
    const next = applyRange(value, range, mode, (d) => !off(d));
    if (next.join() === value.join()) return;
    value = next;
    onchange?.(blocksOf(next));
  }

  const dayAt = (x: number, y: number) =>
    (document.elementFromPoint(x, y) as HTMLElement | null)?.closest<HTMLElement>("[data-day]")
      ?.dataset.day;

  function down(iso: string, e: PointerEvent) {
    if (e.button || off(iso)) return;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    cursor = iso;
    paint = { from: iso, to: iso, mode: chosen.has(iso) ? "clear" : "set" };
  }
  function move(e: PointerEvent) {
    const p = paint;
    const iso = p && dayAt(e.clientX, e.clientY);
    if (p && iso) paint = { ...p, to: iso };
  }
  function up() {
    const p = paint;
    paint = null;
    if (!p) return;
    commit(rangeBetween(p.from, p.to), p.mode);
    live = (p.mode === "set" ? text.selected : text.cleared)(
      p.from === p.to ? dayFmt.format(fromISO(p.from)) : `${p.from} – ${p.to}`,
    );
  }

  let kbMode: "set" | "clear" | null = null;
  const focusDay = (iso: string) =>
    tick().then(() => document.getElementById(`${id}-${iso}`)?.focus());
  function goTo(iso: string) {
    const d = fromISO(iso);
    if (!shown || d.getMonth() !== shown.getMonth() || d.getFullYear() !== shown.getFullYear())
      shown = new Date(d.getFullYear(), d.getMonth(), 1);
    cursor = iso;
    focusDay(iso);
  }
  function onKey(iso: string, e: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[
      logicalKey(e) as "ArrowLeft"
    ];
    if (step) {
      e.preventDefault();
      const to = toISO(addDays(fromISO(iso), step));
      if (e.shiftKey) {
        kbMode ??= chosen.has(iso) ? "clear" : "set";
        commit([iso, to], kbMode);
      } else kbMode = null;
      goTo(to);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (off(iso)) return;
      const mode = chosen.has(iso) ? "clear" : "set";
      commit([iso], mode);
      live = (mode === "set" ? text.selected : text.cleared)(dayFmt.format(fromISO(iso)));
    } else if (e.key === "PageDown" || e.key === "PageUp") {
      e.preventDefault();
      const m = addMonths(fromISO(iso), e.key === "PageDown" ? 1 : -1);
      const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
      goTo(toISO(new Date(m.getFullYear(), m.getMonth(), Math.min(fromISO(iso).getDate(), days))));
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const back = (fromISO(iso).getDay() - weekStart + 7) % 7;
      goTo(toISO(addDays(fromISO(iso), e.key === "Home" ? -back : 6 - back)));
    }
  }
  function onKeyup(e: KeyboardEvent) {
    if (e.key === "Shift") kbMode = null;
  }
  function nav(n: number) {
    if (!shown) return;
    shown = addMonths(shown, n);
    cursor = firstOf(shown);
  }

  const runs = $derived(blocksOf(value));
  const summary = $derived(text.summary(value.length, runs.length));
  const stopDay = $derived(weeks.flat().includes(cursor) ? cursor : firstOf(shown ?? new Date()));
</script>

<div
  class={["bless-rangecal", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-rangecal__bar">
    <BlessButton size="sm" variant="ghost" aria-label={text.prev} onclick={() => nav(-1)}>
      <BlessIcon name="chevron-left" size="sm" />
    </BlessButton>
    <strong class="bless-rangecal__title" aria-live="polite">
      {shown ? monthFmt.format(shown) : ""}
    </strong>
    <BlessButton size="sm" variant="ghost" aria-label={text.next} onclick={() => nav(1)}>
      <BlessIcon name="chevron-right" size="sm" />
    </BlessButton>
  </div>
  {#if shown}
    <!-- svelte-ignore a11y_interactive_supports_focus (focus moves between the days of the grid, not to the grid) -->
    <div
      class="bless-rangecal__grid"
      role="grid"
      aria-label={`${label}, ${monthFmt.format(shown)}`}
      aria-describedby={hintId}
      aria-multiselectable="true"
      onkeyup={onKeyup}
    >
      <div class="bless-rangecal__row" role="row">
        {#each heads as h (h)}
          <span class="bless-rangecal__head" role="columnheader">{h}</span>
        {/each}
      </div>
      {#each weeks as w, wi (wi)}
        <div class="bless-rangecal__row" role="row">
          {#each w as iso, ci (ci)}
            {#if !iso}
              <span class="bless-rangecal__gap" role="gridcell" aria-hidden="true"></span>
            {:else}
              <button
                id={`${id}-${iso}`}
                type="button"
                role="gridcell"
                class={[
                  "bless-rangecal__day",
                  chosen.has(iso) ? "bless-rangecal__day--on" : "",
                  paint?.mode === "set" && preview?.has(iso) ? "bless-rangecal__day--set" : "",
                  paint?.mode === "clear" && preview?.has(iso) ? "bless-rangecal__day--clear" : "",
                  iso === today ? "bless-rangecal__day--today" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                data-day={iso}
                aria-selected={chosen.has(iso)}
                aria-disabled={off(iso) || undefined}
                aria-label={dayFmt.format(fromISO(iso))}
                aria-current={iso === today ? "date" : undefined}
                tabindex={stopDay === iso ? 0 : -1}
                onpointerdown={(e) => down(iso, e)}
                onpointermove={move}
                onpointerup={up}
                onpointercancel={() => (paint = null)}
                onkeydown={(e) => onKey(iso, e)}
                onfocus={() => (cursor = iso)}
              >
                {Number(iso.slice(8))}
              </button>
            {/if}
          {/each}
        </div>
      {/each}
    </div>
  {/if}
  <div class="bless-rangecal__foot">
    <span class="bless-rangecal__summary">
      {#if summarySnippet}
        {@render summarySnippet({ blocks: runs })}
      {:else}
        {summary}
      {/if}
    </span>
    <BlessButton
      size="sm"
      variant="outline"
      disabled={!value.length}
      onclick={() => {
        value = [];
        onchange?.([]);
      }}
    >
      {text.clear}
    </BlessButton>
  </div>
  <span id={hintId} hidden>{text.hint}</span>
  <span class="bless-rangecal__live bless-sr" aria-live="polite">{live}</span>
</div>
