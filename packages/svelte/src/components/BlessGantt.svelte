<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessGanttTask {
    id: string | number;
    label: string;
    /** ISO dates, `YYYY-MM-DD`; the task covers both days */
    start: string;
    end: string;
    /** 0 to 100 */
    progress?: number;
    /** ids of tasks that must finish first; an arrow runs from each to this one */
    after?: (string | number)[];
  }

  export interface BlessGanttLabels {
    span: (task: string, from: string, to: string) => string;
    done: (percent: number) => string;
    after: (names: string[]) => string;
  }

  export interface BlessGanttProps extends BlessExpressionOptions {
    /** the schedule; with `editable`, moves and resizes come back through here */
    tasks: BlessGanttTask[];
    selected?: BlessGanttTask["id"] | null;
    /** width of one day in px; under 12 the day numbers are left out */
    dayWidth?: number;
    rowHeight?: number;
    /** first and last day shown; defaults to the span of the tasks */
    from?: string;
    to?: string;
    locale?: string;
    /** width of the label column in px */
    labelWidth?: number;
    /** drag a bar to move it and its ends to resize it; Alt + arrows from the keyboard */
    editable?: boolean;
    label?: string;
    /** the sentence read for a bar and the one announced after an edit; dates arrive formatted */
    labels?: Partial<BlessGanttLabels>;
    onselect?: (task: BlessGanttTask) => void;
    onchange?: (task: BlessGanttTask, dates: { start: string; end: string }) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { isoToday } from "@blessing-ui/core/utils/date";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessGantt.css";

  const DAY = 86400000;
  const num = (isoStr: string) => {
    const [y, m, d] = isoStr.split("-").map(Number);
    return Date.UTC(y!, (m ?? 1) - 1, d ?? 1) / DAY;
  };
  const date = (n: number) => new Date(n * DAY); // UTC midnight
  const iso = (n: number) => date(n).toISOString().slice(0, 10);

  let {
    expression,
    expressionMotion,
    tasks = $bindable<BlessGanttTask[]>(),
    selected = $bindable<BlessGanttTask["id"] | null>(null),
    dayWidth = 28,
    rowHeight = 44,
    from,
    to,
    locale,
    labelWidth = 160,
    editable = false,
    label = "Schedule",
    labels,
    onselect,
    onchange,
    class: className = "",
    ...rest
  }: BlessGanttProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const uid = $props.id();
  const markerId = `${uid}-head`;
  const pack = useLabelPack("BlessGantt");
  const text = $derived<BlessGanttLabels>({
    span: (t: string, a: string, b: string) => `${t}: ${a} to ${b}`,
    done: (p: number) => `${p}% done`,
    after: (names: string[]) => `after ${names.join(" and ")}`,
    ...(pack() as Partial<BlessGanttLabels>),
    ...labels,
  });

  /** the task being dragged: its days as they would be if let go now */
  let drag = $state<{
    id: BlessGanttTask["id"];
    mode: "move" | "start" | "end";
    x0: number;
    s: number;
    e: number;
    delta: number;
  } | null>(null);

  /** start and end of a task as numbers, with a drag in progress applied */
  function span(t: BlessGanttTask) {
    let s = num(t.start);
    let e = num(t.end);
    const d = drag;
    if (d && d.id === t.id) {
      if (d.mode === "move") {
        s = d.s + d.delta;
        e = d.e + d.delta;
      } else if (d.mode === "start") {
        s = Math.min(d.s + d.delta, d.e);
      } else {
        e = Math.max(d.e + d.delta, d.s);
      }
    }
    return { s, e };
  }

  const first = $derived(
    from ? num(from) : Math.min(...tasks.map((t) => span(t).s), num(isoToday())),
  );
  const last = $derived(to ? num(to) : Math.max(...tasks.map((t) => span(t).e), first));
  const days = $derived(Math.max(1, last - first + 1));
  const width = $derived(days * dayWidth);

  const fmt = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...o, timeZone: "UTC" });
  const monthFmt = $derived(fmt({ month: "long", year: "numeric" }));
  const dayFmt = $derived(fmt({ month: "short", day: "numeric" }));

  const months = $derived.by(() => {
    const out: { text: string; left: number; width: number }[] = [];
    for (let i = 0; i < days; i++) {
      const d = date(first + i);
      if (!out.length || d.getUTCDate() === 1) {
        out.push({ text: monthFmt.format(d), left: i * dayWidth, width: 0 });
      }
      out.at(-1)!.width += dayWidth;
    }
    return out;
  });

  const ticks = $derived(
    dayWidth < 12
      ? []
      : Array.from({ length: days }, (_, i) => {
          const d = date(first + i);
          const dow = d.getUTCDay();
          return { n: d.getUTCDate(), weekend: dow === 0 || dow === 6 };
        }),
  );

  function bar(t: BlessGanttTask) {
    const v = span(t);
    const s = Math.max(v.s, first);
    const e = Math.min(v.e, last);
    return {
      left: `${(s - first) * dayWidth}px`,
      width: `${Math.max(1, e - s + 1) * dayWidth}px`,
    };
  }

  const todayLeft = $derived.by(() => {
    const n = num(isoToday());
    return n >= first && n <= last ? (n - first + 0.5) * dayWidth : null;
  });

  const pct = (t: BlessGanttTask) => Math.min(100, Math.max(0, t.progress ?? 0));

  function describe(t: BlessGanttTask) {
    const v = span(t);
    const waits = (t.after ?? [])
      .map((id) => tasks.find((x) => x.id === id)?.label)
      .filter((x): x is string => Boolean(x));
    return (
      text.span(t.label, dayFmt.format(date(v.s)), dayFmt.format(date(v.e))) +
      (t.progress != null ? `, ${text.done(pct(t))}` : "") +
      (waits.length ? `, ${text.after(waits)}` : "")
    );
  }

  /** elbow arrows from the end of each task a task waits for to its start */
  const arrows = $derived.by(() => {
    const out: string[] = [];
    const rh = rowHeight;
    tasks.forEach((t, row) => {
      for (const id of t.after ?? []) {
        const pr = tasks.findIndex((x) => x.id === id);
        if (pr < 0) continue;
        const a = bar(tasks[pr]!);
        const b = bar(t);
        const x1 = parseFloat(a.left) + parseFloat(a.width);
        const x2 = parseFloat(b.left);
        const y1 = pr * rh + rh / 2;
        const y2 = row * rh + rh / 2;
        const ym = y1 + (y2 > y1 ? rh / 2 : -rh / 2);
        out.push(
          x2 >= x1 + 12
            ? `M${x1} ${y1}H${x1 + 6}V${y2}H${x2 - 1}`
            : `M${x1} ${y1}H${x1 + 6}V${ym}H${x2 - 8}V${y2}H${x2 - 1}`,
        );
      }
    });
    return out;
  });

  // editing: drag the bar to move it, an end to resize it
  let live = $state("");
  let swallow = false;

  function down(t: BlessGanttTask, mode: "move" | "start" | "end", e: PointerEvent) {
    if (!editable || e.button) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    drag = { id: t.id, mode, x0: e.clientX, s: num(t.start), e: num(t.end), delta: 0 };
  }

  function move(e: PointerEvent) {
    if (!drag) return;
    drag.delta = Math.round((e.clientX - drag.x0) / dayWidth);
  }

  function release() {
    const d = drag;
    if (!d) return;
    drag = null;
    swallow = d.delta !== 0; // the click that ends a drag must not toggle the selection
    if (d.delta === 0) return;
    const t = tasks.find((x) => x.id === d.id);
    if (!t) return;
    const v =
      d.mode === "move"
        ? { s: d.s + d.delta, e: d.e + d.delta }
        : d.mode === "start"
          ? { s: Math.min(d.s + d.delta, d.e), e: d.e }
          : { s: d.s, e: Math.max(d.e + d.delta, d.s) };
    commit(t, v.s, v.e);
  }

  function commit(t: BlessGanttTask, s: number, e: number) {
    const dates = { start: iso(s), end: iso(e) };
    const updated = { ...t, ...dates };
    tasks = tasks.map((x) => (x.id === t.id ? updated : x));
    onchange?.(updated, dates);
    live = text.span(t.label, dayFmt.format(date(s)), dayFmt.format(date(e)));
  }

  // one tab stop on the bars, arrows move between them
  let rootEl = $state<HTMLElement | undefined>(undefined);
  let stop = $state(0);

  function onKey(i: number, e: KeyboardEvent) {
    const target =
      e.key === "ArrowDown"
        ? i + 1
        : e.key === "ArrowUp"
          ? i - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? tasks.length - 1
              : null;
    if (target != null) {
      e.preventDefault();
      const n = Math.min(tasks.length - 1, Math.max(0, target));
      stop = n;
      rootEl?.querySelectorAll<HTMLElement>(".bless-gantt__bar")[n]?.focus();
      return;
    }
    if (editable && e.altKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.preventDefault();
      const t = tasks[i];
      if (!t) return;
      const d = e.key === "ArrowRight" ? 1 : -1;
      // Alt+arrow moves the task a day; Alt+Shift+arrow moves its end (never before its start)
      if (e.shiftKey) commit(t, num(t.start), Math.max(num(t.start), num(t.end) + d));
      else commit(t, num(t.start) + d, num(t.end) + d);
      tick().then(() => revealBar(i));
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const t = tasks[i];
      if (t) pick(t);
    }
  }

  function revealBar(i: number) {
    rootEl?.querySelectorAll<HTMLElement>(".bless-gantt__bar")[i]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
  }

  function pick(t: BlessGanttTask) {
    if (swallow) {
      swallow = false;
      return;
    }
    selected = selected === t.id ? null : t.id;
    onselect?.(t);
  }
</script>

<div
  bind:this={rootEl}
  class={["bless-gantt", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div class="bless-gantt__scroll" style:scroll-padding-inline-start={`${labelWidth}px`}>
    <div class="bless-gantt__body" style={`--bless-gantt-label:${labelWidth}px`}>
      <div class="bless-gantt__labels">
        <div class="bless-gantt__corner" style:height="56px"></div>
        {#each tasks as t, i (t.id)}
          <label
            class="bless-gantt__label"
            for={`${uid}-bar-${i}`}
            style:height={`${rowHeight}px`}
            title={t.label}
          >
            {t.label}
          </label>
        {/each}
      </div>
      <div class="bless-gantt__plot" style:width={`${width}px`}>
        <div class="bless-gantt__head" aria-hidden="true">
          <div class="bless-gantt__months">
            {#each months as m (m.left)}
              <span
                class="bless-gantt__month"
                style:left={`${m.left}px`}
                style:width={`${m.width}px`}
              >
                {m.text}
              </span>
            {/each}
          </div>
          {#if ticks.length}
            <div class="bless-gantt__days">
              {#each ticks as d, i (i)}
                <span
                  class={["bless-gantt__day", d.weekend ? "bless-gantt__day--weekend" : ""]
                    .filter(Boolean)
                    .join(" ")}
                  style:width={`${dayWidth}px`}
                >
                  {d.n}
                </span>
              {/each}
            </div>
          {/if}
        </div>
        <div
          class="bless-gantt__rows"
          style:height={`${tasks.length * rowHeight}px`}
          style:background-size={`${dayWidth}px 100%`}
        >
          {#if todayLeft != null}
            <span class="bless-gantt__today" aria-hidden="true" style:left={`${todayLeft}px`}
            ></span>
          {/if}
          {#if arrows.length}
            <svg
              class="bless-gantt__arrows"
              {width}
              height={tasks.length * rowHeight}
              aria-hidden="true"
            >
              <defs>
                <marker
                  id={markerId}
                  viewBox="0 0 8 8"
                  refX="7"
                  refY="4"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M0 0L8 4L0 8z" fill="currentColor" />
                </marker>
              </defs>
              {#each arrows as d, k (k)}
                <path {d} marker-end={`url(#${markerId})`} />
              {/each}
            </svg>
          {/if}
          {#each tasks as t, i (t.id)}
            {@const b = bar(t)}
            <button
              id={`${uid}-bar-${i}`}
              type="button"
              class={[
                "bless-gantt__bar",
                selected === t.id ? "bless-gantt__bar--on" : "",
                editable ? "bless-gantt__bar--edit" : "",
                drag?.id === t.id ? "bless-gantt__bar--drag" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              style:left={b.left}
              style:width={b.width}
              style:top={`${i * rowHeight + 6}px`}
              style:height={`${rowHeight - 12}px`}
              tabindex={i === stop ? 0 : -1}
              aria-label={describe(t)}
              aria-pressed={selected === t.id}
              onclick={() => {
                stop = i;
                pick(t);
                revealBar(i);
              }}
              onfocus={() => {
                stop = i;
              }}
              onkeydown={(e) => onKey(i, e)}
              onpointerdown={(e) => down(t, "move", e)}
              onpointermove={move}
              onpointerup={release}
              onpointercancel={release}
            >
              {#if editable}
                <span
                  class="bless-gantt__grip bless-gantt__grip--start"
                  aria-hidden="true"
                  onpointerdown={(e) => down(t, "start", e)}
                  onpointermove={move}
                  onpointerup={release}
                  onpointercancel={release}
                ></span>
                <span
                  class="bless-gantt__grip bless-gantt__grip--end"
                  aria-hidden="true"
                  onpointerdown={(e) => down(t, "end", e)}
                  onpointermove={move}
                  onpointerup={release}
                  onpointercancel={release}
                ></span>
              {/if}
              {#if t.progress != null}
                <span class="bless-gantt__done" style:width={`${pct(t)}%`}></span>
              {/if}
            </button>
          {/each}
        </div>
      </div>
    </div>
  </div>
  <span class="bless-gantt__live bless-sr" aria-live="polite">{live}</span>
</div>
