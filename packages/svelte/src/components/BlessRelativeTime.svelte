<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRelativeTimeProps extends BlessExpressionOptions {
    /** a Date, a timestamp in ms, or a date string */
    value: Date | number | string;
    /** language of the words, for example `de`. Default: English until you choose. */
    locale?: string;
    /** `auto` writes "yesterday" and "now". `always` writes "1 day ago". */
    numeric?: "auto" | "always";
    /** `long` ("2 hours ago"), `short` ("2 hr. ago"), or `narrow` */
    format?: "long" | "short" | "narrow";
    /** keep the text up to date while the page is open */
    live?: boolean;
    /** the moment to count from. Default: the time now. Pass one for a fixed result. */
    now?: Date | number;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { refreshEvery, relativeParts, toDate } from "@blessing-ui/core/helpers/relativeTime";

  let {
    expression,
    expressionMotion,
    value,
    locale,
    numeric = "auto",
    format = "long",
    live = true,
    now,
    class: className = "",
    ...rest
  }: BlessRelativeTimeProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  let tick = $state(0);
  let mounted = $state(false);

  const date = $derived(toDate(value));
  const valid = $derived(!Number.isNaN(date.getTime()));
  const nowMs = $derived.by(() => {
    void tick; // reading it makes the text update when the timer fires
    void value; // and a new value counts from the time now, not from the old "now"
    return now !== undefined ? +now : Date.now();
  });
  const seconds = $derived((date.getTime() - nowMs) / 1000);

  // The server and the browser disagree on "now", and on the time zone. So before mount the text is
  // a plain date in UTC, and the relative text appears after mount. A fixed `now` agrees on both sides, so it shows at once.
  const absolute = $derived(
    valid
      ? new Intl.DateTimeFormat(locale ?? "en", {
          dateStyle: "medium",
          timeZone: "UTC",
        }).format(date)
      : "",
  );

  const relative = $derived.by(() => {
    if (!valid) return "";
    const [n, unit] = relativeParts(seconds);
    return new Intl.RelativeTimeFormat(locale ?? "en", {
      numeric,
      style: format,
    }).format(n, unit);
  });

  // the full date and time, in the time zone of the reader, for the tooltip
  const full = $derived(
    valid
      ? new Intl.DateTimeFormat(locale ?? "en", {
          dateStyle: "full",
          timeStyle: "short",
        }).format(date)
      : "",
  );

  $effect(() => {
    mounted = true;
  });

  $effect(() => {
    void value;
    void tick;
    if (!live || now !== undefined || !valid) return;
    const timer = setTimeout(() => {
      tick++;
    }, refreshEvery(seconds));
    return () => clearTimeout(timer);
  });
</script>

{#if valid}
  <time
    class={["bless-reltime", className].filter(Boolean).join(" ")}
    datetime={date.toISOString()}
    title={mounted ? full : undefined}
    {...rest}
    {...expressionFrame()}
  >
    {mounted || now !== undefined ? relative : absolute}
  </time>
{/if}
