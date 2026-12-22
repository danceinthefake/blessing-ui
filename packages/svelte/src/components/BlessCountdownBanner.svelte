<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  /** Whole days, hours, minutes, and seconds in a span of milliseconds; a span in the past is all zero. */
  export function splitSpan(ms: number): { d: number; h: number; m: number; s: number } {
    const t = Math.max(0, Math.floor(ms / 1000));
    return {
      d: Math.floor(t / 86400),
      h: Math.floor((t % 86400) / 3600),
      m: Math.floor((t % 3600) / 60),
      s: t % 60,
    };
  }

  export interface BlessCountdownBannerLabels {
    startsIn: string;
    live: string;
    startsAt: (date: string) => string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  }

  export interface BlessCountdownBannerProps extends BlessExpressionOptions {
    to: Date | number | string;
    title: string;
    locale?: string;
    now?: Date | number;
    labels?: Partial<BlessCountdownBannerLabels>;
    class?: string;
    action?: Snippet;
    onstart?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessBanner from "./BlessBanner.svelte";
  import "@blessing-ui/core/styles/components/BlessCountdownBanner.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    to,
    title,
    locale = "en",
    now,
    labels,
    class: className = "bless-countdown",
    action,
    onstart,
    ...rest
  }: BlessCountdownBannerProps = $props();

  const pack = useLabelPack("BlessCountdownBanner");
  const text = $derived<BlessCountdownBannerLabels>({
    startsIn: "Starts in",
    live: "Live now",
    startsAt: (d: string) => `Starts ${d}`,
    days: "d",
    hours: "h",
    minutes: "m",
    seconds: "s",
    ...(pack() as Partial<BlessCountdownBannerLabels>),
    ...labels,
  });

  const target = $derived(+new Date(to));
  let ms = $state<number | undefined>();

  $effect(() => {
    if (now !== undefined) return;
    ms = Date.now();
    const timer = setInterval(() => {
      const was = ms! < target;
      ms = Date.now();
      if (was && ms >= target) onstart?.();
    }, 1000);
    return () => clearInterval(timer);
  });

  const at = $derived(now !== undefined ? +now : ms);
  const live = $derived(at !== undefined && at >= target);
  const parts = $derived.by(() => {
    if (at === undefined) return undefined;
    const p = splitSpan(target - at);
    return [
      { v: p.d, u: text.days },
      { v: p.h, u: text.hours },
      { v: p.m, u: text.minutes },
      { v: p.s, u: text.seconds },
    ].filter((x, i) => i > 0 || x.v > 0);
  });
  const when = $derived(
    new Intl.DateTimeFormat(locale, { dateStyle: "full", timeStyle: "short" }).format(target),
  );
</script>

<BlessBanner class={className} {action} {...rest} {expression} {expressionMotion}>
  <span class="bless-countdown__title">{title}</span>
  {#if live}
    <span class="bless-countdown__live">{text.live}</span>
  {:else}
    <span class="bless-countdown__in" aria-hidden="true">{text.startsIn}</span>
    <span class="bless-countdown__clock" aria-hidden="true">
      {#if parts}
        {#each parts as p, i (i)}
          <span class="bless-countdown__part">
            <b>{String(p.v).padStart(2, "0")}</b>{p.u}
          </span>
        {/each}
      {:else}
        <span class="bless-countdown__part"><b>--</b></span>
      {/if}
    </span>
    {#if parts}
      <span class="bless-sr">{text.startsAt(when)}</span>
    {/if}
  {/if}
</BlessBanner>
