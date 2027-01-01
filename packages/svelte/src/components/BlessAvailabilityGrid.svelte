<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAvailabilityGridLabels {
    label: string;
    free: string;
    busy: string;
  }

  export interface BlessAvailabilityGridProps extends BlessExpressionOptions {
    /** the columns: any text, for example `Mon` or `2026-11-16` */
    days: string[];
    /** the first and the last hour (0-24) */
    dayStart?: number;
    dayEnd?: number;
    /** minutes in one cell */
    step?: number;
    /** shows the times in the format of this locale */
    locale?: string;
    disabled?: boolean;
    labels?: Partial<BlessAvailabilityGridLabels>;
    /** the free cells, each as `day HH:MM`, for example `Mon 09:30` */
    value?: string[];
    onchange?: (value: string[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { fmtTime } from "@blessing-ui/core/utils/schedule";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessAvailabilityGrid.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    days,
    dayStart = 9,
    dayEnd = 18,
    step = 30,
    locale,
    disabled = false,
    labels,
    value = $bindable<string[]>([]),
    onchange,
    class: className = "",
    ...rest
  }: BlessAvailabilityGridProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAvailabilityGrid");
  const text = $derived<BlessAvailabilityGridLabels>({
    label: "Free times",
    free: "free",
    busy: "busy",
    ...(pack() as Partial<BlessAvailabilityGridLabels>),
    ...labels,
  });

  const times = $derived.by(() => {
    const out: number[] = [];
    const safeStep = Math.max(1, step);
    for (let m = dayStart * 60; m < dayEnd * 60; m += safeStep) out.push(m);
    return out;
  });

  const on = $derived(new Set(value));
  let cur = $state({ d: 0, t: 0 });
  let root: HTMLTableElement | undefined;
  let drag: { d: number; t: number; free: boolean; before: Set<string> } | undefined;

  const hhmm = (m: number) =>
    `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const cellKey = (d: number, t: number) => `${days[d]} ${hhmm(times[t]!)}`;

  function cellAt(e: PointerEvent) {
    const el = (document.elementFromPoint?.(e.clientX, e.clientY) ??
      e.target) as HTMLElement | null;
    const cell = el?.closest<HTMLElement>("[data-cell]");
    if (!cell || !root?.contains(cell)) return undefined;
    const [d, t] = cell.dataset.cell!.split(",").map(Number);
    return { d: d!, t: t! };
  }

  function paint(to: { d: number; t: number }) {
    if (!drag) return;
    const next = new Set(drag.before);
    for (let d = Math.min(drag.d, to.d); d <= Math.max(drag.d, to.d); d++) {
      for (let t = Math.min(drag.t, to.t); t <= Math.max(drag.t, to.t); t++) {
        if (drag.free) next.add(cellKey(d, t));
        else next.delete(cellKey(d, t));
      }
    }
    const nextList = [...next];
    value = nextList;
    onchange?.(nextList);
  }

  function focusCell(d: number, t: number) {
    cur = { d, t };
    tick().then(() => root?.querySelector<HTMLElement>(`[data-cell="${d},${t}"]`)?.focus());
  }

  function onDown(e: PointerEvent) {
    if (disabled || e.button !== 0) return;
    const c = cellAt(e);
    if (!c) return;
    e.preventDefault();
    root?.setPointerCapture?.(e.pointerId);
    focusCell(c.d, c.t);
    drag = { ...c, free: !on.has(cellKey(c.d, c.t)), before: new Set(value) };
    paint(c);
  }

  function onMove(e: PointerEvent) {
    const c = drag && cellAt(e);
    if (c) paint(c);
  }

  function onUp() {
    drag = undefined;
  }

  function onKey(e: KeyboardEvent) {
    const { d, t } = cur;
    const lastD = days.length - 1;
    const lastT = times.length - 1;
    const k = logicalKey(e);
    if (k === "ArrowRight") focusCell(Math.min(lastD, d + 1), t);
    else if (k === "ArrowLeft") focusCell(Math.max(0, d - 1), t);
    else if (k === "ArrowDown") focusCell(d, Math.min(lastT, t + 1));
    else if (k === "ArrowUp") focusCell(d, Math.max(0, t - 1));
    else if (k === "Home") focusCell(0, t);
    else if (k === "End") focusCell(lastD, t);
    else if ((k === " " || k === "Enter") && !disabled) {
      const id = cellKey(d, t);
      const nextList = on.has(id) ? value.filter((x) => x !== id) : [...value, id];
      value = nextList;
      onchange?.(nextList);
    } else return;
    e.preventDefault();
  }
</script>

<div
  class={["bless-avail", disabled ? "bless-avail--disabled" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <table
    bind:this={root}
    class="bless-avail__grid"
    style:min-inline-size={`calc(4.5rem + ${days.length} * var(--bless-target-min) + 1px)`}
    role="grid"
    aria-label={text.label}
    aria-disabled={disabled || undefined}
    onpointerdown={onDown}
    onpointermove={onMove}
    onpointerup={onUp}
    onpointercancel={onUp}
    onkeydown={onKey}
  >
    <thead>
      <tr>
        <td></td>
        {#each days as day (day)}
          <th scope="col">{day}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each times as m, t (m)}
        <tr>
          <th scope="row" class="bless-avail__time">
            {#if m % 60 === 0}
              <span>{fmtTime(m, locale)}</span>
            {:else}
              <span class="bless-sr">{fmtTime(m, locale)}</span>
            {/if}
          </th>
          {#each days as day, d (day)}
            {@const id = cellKey(d, t)}
            {@const isOn = on.has(id)}
            <td
              role="gridcell"
              class={[
                "bless-avail__cell",
                isOn ? "bless-avail__cell--on" : "",
                m % 60 === 0 ? "bless-avail__cell--hour" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              data-cell={`${d},${t}`}
              aria-selected={isOn}
              tabindex={cur.d === d && cur.t === t ? 0 : -1}
              onfocus={() => (cur = { d, t })}
            >
              <span class="bless-sr">{isOn ? text.free : text.busy}</span>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>
