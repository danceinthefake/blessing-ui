<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTimeEntry {
    id: string;
    task: string;
    /** the start and the end, in milliseconds since 1970 */
    start: number;
    end: number;
  }

  export interface BlessTimeRunning {
    task: string;
    start: number;
  }

  export interface BlessTimeTrackerLabels {
    task: string;
    start: string;
    stop: string;
    remove: (task: string) => string;
    total: string;
    untitled: string;
    duration: (h: number, m: number) => string;
  }

  export interface BlessTimeTrackerProps extends BlessExpressionOptions {
    value?: BlessTimeEntry[];
    /** the task that runs now, if any; keep it in your store so a reload does not lose it */
    running?: BlessTimeRunning | null;
    locale?: string;
    /** an IANA time zone for the days and times; set it when you render on a server */
    timeZone?: string;
    labels?: Partial<BlessTimeTrackerLabels>;
    onchange?: (entries: BlessTimeEntry[]) => void;
    onrunningchange?: (running: BlessTimeRunning | null) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessTimeTracker.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<BlessTimeEntry[]>([]),
    running = $bindable<BlessTimeRunning | null>(null),
    locale = "en",
    timeZone,
    labels,
    onchange,
    onrunningchange,
    class: className = "",
    ...rest
  }: BlessTimeTrackerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTimeTracker");
  const text = $derived<BlessTimeTrackerLabels>({
    task: "What are you working on?",
    start: "Start",
    stop: "Stop",
    remove: (t: string) => `Delete ${t}`,
    total: "Total",
    untitled: "No task name",
    duration: (h: number, m: number) =>
      h ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`,
    ...(pack() as Partial<BlessTimeTrackerLabels>),
    ...labels,
  });

  let task = $state(untrack(() => running?.task ?? ""));
  let now = $state(0);
  // a timer started outside, or restored, shows its task in the box
  let shownTask = untrack(() => running?.task);
  $effect(() => {
    const t = running?.task;
    if (t === shownTask) return;
    shownTask = t;
    if (t !== undefined) task = t;
  });

  $effect(() => {
    if (!running || typeof window === "undefined") return;
    now = Date.now();
    const tick = setInterval(() => {
      now = Date.now();
    }, 1000);
    return () => clearInterval(tick);
  });

  function toggle(e: SubmitEvent) {
    e.preventDefault();
    const t = Date.now();
    now = t;
    if (!running) {
      const nextRunning: BlessTimeRunning = { task: task.trim(), start: t };
      running = nextRunning;
      onrunningchange?.(nextRunning);
      return;
    }
    const r = running;
    const nextEntries: BlessTimeEntry[] = [
      { id: String(r.start), task: r.task, start: r.start, end: t },
      ...value,
    ];
    value = nextEntries;
    running = null;
    task = "";
    onchange?.(nextEntries);
    onrunningchange?.(null);
  }

  function remove(id: string) {
    const nextEntries = value.filter((e) => e.id !== id);
    value = nextEntries;
    onchange?.(nextEntries);
  }

  const clock = $derived.by(() => {
    const s = running ? Math.max(0, Math.floor((now - running.start) / 1000)) : 0;
    const p = (n: number) => String(n).padStart(2, "0");
    return `${Math.floor(s / 3600)}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`;
  });

  function dur(ms: number) {
    const m = Math.round(ms / 60000);
    return text.duration(Math.floor(m / 60), m % 60);
  }

  const dayFmt = $derived(
    new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone,
    }),
  );

  const timeFmt = $derived(
    new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      timeZone,
    }),
  );

  const days = $derived.by(() => {
    const m = new Map<string, BlessTimeEntry[]>();
    for (const e of [...value].sort((a, b) => b.start - a.start)) {
      const k = dayFmt.format(e.start);
      m.set(k, [...(m.get(k) ?? []), e]);
    }
    return [...m].map(([day, list]) => ({
      day,
      list,
      total: list.reduce((a, e) => a + e.end - e.start, 0),
    }));
  });
</script>

<div
  class={["bless-timetrack", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <form
    class={["bless-timetrack__bar", running ? "is-on" : ""].filter(Boolean).join(" ")}
    onsubmit={toggle}
  >
    <input
      value={running ? running.task : task}
      oninput={(e) => {
        task = (e.currentTarget as HTMLInputElement).value;
      }}
      aria-label={text.task}
      placeholder={text.task}
      readonly={!!running}
    />
    <span class="bless-timetrack__clock" role="timer">{clock}</span>
    <button type="submit">
      <span aria-hidden="true">{running ? "■" : "▶"}</span>
      {running ? text.stop : text.start}
    </button>
  </form>
  {#each days as d (d.day)}
    <section class="bless-timetrack__day" aria-label={d.day}>
      <div class="bless-timetrack__head">
        <strong>{d.day}</strong>
        <span>{text.total} {dur(d.total)}</span>
      </div>
      <ul class="bless-timetrack__list" role="list">
        {#each d.list as e (e.id)}
          <li>
            <div class="bless-timetrack__entry">
              <span class="bless-timetrack__task">{e.task || text.untitled}</span>
              <span class="bless-timetrack__range">
                {timeFmt.format(e.start)}–{timeFmt.format(e.end)}
              </span>
              <span class="bless-timetrack__dur">{dur(e.end - e.start)}</span>
              <button
                type="button"
                aria-label={text.remove(e.task || text.untitled)}
                onclick={() => remove(e.id)}
              >
                ✕
              </button>
            </div>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
