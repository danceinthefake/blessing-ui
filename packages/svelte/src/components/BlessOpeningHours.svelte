<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessShift {
    open: string;
    close: string;
  }

  export type BlessWeekHours = BlessShift[][];

  export interface BlessOpeningHoursLabels {
    title: string;
    open: string;
    closed: string;
    closesAt: (time: string) => string;
    opensAt: (day: string, time: string) => string;
    today: string;
  }

  export interface BlessOpeningHoursProps extends BlessExpressionOptions {
    hours: BlessWeekHours;
    timeZone?: string;
    locale?: string;
    now?: Date | number;
    labels?: Partial<BlessOpeningHoursLabels>;
    class?: string;
    [key: string]: unknown;
  }

  const mins = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return (h ?? 0) * 60 + (m ?? 0);
  };

  export function hoursState(week: BlessWeekHours, day: number, minute: number) {
    const W = 7 * 1440;
    const now = day * 1440 + minute;
    const spans = week.flatMap((shifts, d) =>
      shifts.map((s) => {
        const start = d * 1440 + mins(s.open);
        const len = (mins(s.close) - mins(s.open) + 1440) % 1440 || 1440;
        return { start, end: start + len };
      }),
    );
    for (const s of spans)
      for (const shift of [0, -W])
        if (now >= s.start + shift && now < s.end + shift)
          return { open: true as const, closes: (s.end + shift) % 1440 };
    const next = spans
      .map((s) => (s.start - now + W) % W)
      .reduce((a, b) => Math.min(a, b), Infinity);
    if (next === Infinity) return { open: false as const };
    const at = (now + next) % W;
    return { open: false as const, opensDay: Math.floor(at / 1440), opens: at % 1440 };
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessOpeningHours.css";

  let {
    expression,
    expressionMotion,
    hours,
    timeZone,
    locale = "en",
    now: nowProp,
    labels,
    class: className = "",
    ...rest
  }: BlessOpeningHoursProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOpeningHours");
  const text = $derived<BlessOpeningHoursLabels>({
    title: "Opening hours",
    open: "Open now",
    closed: "Closed",
    closesAt: (t) => `closes at ${t}`,
    opensAt: (d, t) => `opens ${d} at ${t}`,
    today: "today",
    ...(pack() as Partial<BlessOpeningHoursLabels>),
    ...labels,
  });

  let ms = $state<number | undefined>(undefined);
  let timer: ReturnType<typeof setInterval> | undefined;

  $effect(() => {
    if (nowProp !== undefined) return;
    if (typeof window === "undefined") return;
    ms = Date.now();
    timer = setInterval(() => (ms = Date.now()), 60_000);
    return () => clearInterval(timer);
  });

  function dayName(d: number) {
    return new Intl.DateTimeFormat(locale, { weekday: "long", timeZone: "UTC" }).format(
      new Date(Date.UTC(2026, 0, 5 + d)),
    );
  }

  function clock(minute: number) {
    return new Intl.DateTimeFormat(locale, {
      hour: "numeric",
      minute: "2-digit",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(2026, 0, 5, 0, minute)));
  }

  function span(s: BlessShift) {
    return `${clock(mins(s.open))}–${clock(mins(s.close))}`;
  }

  const here = $derived.by(() => {
    const at = nowProp !== undefined ? +nowProp : ms;
    if (at === undefined) return undefined;
    const p = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
        timeZone: timeZone,
      })
        .formatToParts(new Date(at))
        .map((x) => [x.type, x.value]),
    );
    const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(p.weekday!);
    return { day, minute: +p.hour! * 60 + +p.minute! };
  });

  const hoursNow = $derived(here ? hoursState(hours, here.day, here.minute) : undefined);

  const status = $derived.by(() => {
    const s = hoursNow;
    const h = here;
    if (!s) return "";
    if (s.open) return `${text.open} · ${text.closesAt(clock(s.closes))}`;
    if (s.opensDay === undefined) return text.closed;
    const today = s.opensDay === h!.day && s.opens > h!.minute;
    const day = today ? text.today : dayName(s.opensDay);
    return `${text.closed} · ${text.opensAt(day, clock(s.opens))}`;
  });
</script>

<section
  class={["bless-hours", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  {#if hoursNow}
    <p class={["bless-hours__status", hoursNow.open ? "is-open" : "is-closed"].join(" ")}>
      <span class="bless-hours__dot" aria-hidden="true"></span>{status}
    </p>
  {/if}
  <dl class="bless-hours__week">
    {#each hours as shifts, d (d)}
      <div
        class={["bless-hours__day", here?.day === d ? "is-today" : ""].filter(Boolean).join(" ")}
      >
        <dt>
          {dayName(d)}{#if here?.day === d}<span class="bless-hours__today">
              {" · "}{text.today}
            </span>{/if}
        </dt>
        <dd>
          {#if shifts.length}
            {#each shifts as s, i (i)}
              <span>{span(s)}</span>
            {/each}
          {:else}
            <span class="bless-hours__closed">{text.closed}</span>
          {/if}
        </dd>
      </div>
    {/each}
  </dl>
</section>
