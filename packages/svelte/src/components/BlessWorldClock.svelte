<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessClockZone {
    /** the IANA name, for example `Asia/Jakarta` */
    zone: string;
    /** the name to show; default: the city of the zone, for example "Jakarta" */
    label?: string;
  }

  export interface BlessWorldClockProps extends BlessExpressionOptions {
    zones: (BlessClockZone | string)[];
    /** language of the times and the day words, for example `id`. Default: English. */
    locale?: string;
    /** a 12-hour clock; default: the habit of the locale */
    hour12?: boolean;
    /** the zone that "today" and "tomorrow" compare with; default: the zone of the reader */
    home?: string;
    /** a fixed moment; with it the clocks do not run */
    now?: Date | number;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessWorldClock.css";

  let {
    expression,
    expressionMotion,
    zones,
    locale = "en",
    hour12,
    home,
    now,
    class: className = "",
    ...rest
  }: BlessWorldClockProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  // the server and the browser disagree on "now", so the clocks start after mount, or at once with a fixed `now`
  let ms = $state<number | undefined>(undefined);

  $effect(() => {
    if (now !== undefined) return;
    ms = Date.now();
    const timer = setInterval(() => {
      ms = Date.now();
    }, 15_000);
    return () => clearInterval(timer);
  });

  const at = $derived(now !== undefined ? +now : ms);

  function city(zone: string): string {
    return (zone.split("/").pop() ?? zone).replaceAll("_", " ");
  }

  function ymd(d: Date, timeZone?: string): number {
    const p = Object.fromEntries(
      new Intl.DateTimeFormat("en", { year: "numeric", month: "numeric", day: "numeric", timeZone })
        .formatToParts(d)
        .map((x) => [x.type, x.value]),
    );
    return Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day));
  }

  const clocks = $derived.by(() => {
    const days = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
    return zones.map((z) => {
      const { zone, label } = typeof z === "string" ? { zone: z, label: undefined } : z;
      const name = label ?? city(zone);
      if (at === undefined) {
        return { zone, name, time: "--:--", day: "", offset: "", night: false };
      }
      const d = new Date(at);
      const parts = new Intl.DateTimeFormat(locale, {
        hour: "numeric",
        minute: "2-digit",
        hour12,
        timeZone: zone,
        timeZoneName: "shortOffset",
      }).formatToParts(d);
      const time = parts
        .filter((x) => x.type !== "timeZoneName")
        .map((x) => x.value)
        .join("")
        .trim();
      const offset = parts.find((x) => x.type === "timeZoneName")?.value ?? "";
      const hour = Number(
        new Intl.DateTimeFormat("en", {
          hour: "numeric",
          hourCycle: "h23",
          timeZone: zone,
        }).format(d),
      );
      const diff = Math.round((ymd(d, zone) - ymd(d, home)) / 86_400_000);
      return {
        zone,
        name,
        time,
        day: days.format(diff, "day"),
        offset,
        night: hour < 6 || hour >= 18,
      };
    });
  });
</script>

<ul
  class={["bless-stagger", "bless-clock", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#each clocks as c (c.zone)}
    <li class={["bless-clock__zone", c.night ? "is-night" : ""].filter(Boolean).join(" ")}>
      <span class="bless-clock__name">{c.name}</span>
      <time class="bless-clock__time">{c.time}</time>
      <span class="bless-clock__meta">{[c.day, c.offset].filter(Boolean).join(" · ")}</span>
    </li>
  {/each}
</ul>
