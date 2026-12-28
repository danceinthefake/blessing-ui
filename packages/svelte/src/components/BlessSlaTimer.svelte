<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export function minutesLeft(due: string, now: string | number): number {
    const n = typeof now === "number" ? now : Date.parse(now);
    return Math.floor((Date.parse(due) - n) / 60000);
  }

  export interface BlessSlaTimerLabels {
    left: (time: string) => string;
    over: (time: string) => string;
    met: string;
    atRisk: string;
    time: (h: number, m: number) => string;
  }

  export interface BlessSlaTimerProps extends BlessExpressionOptions {
    label: string;
    due: string;
    window?: number;
    warn?: number;
    now?: string;
    met?: boolean;
    labels?: Partial<BlessSlaTimerLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessSlaTimer.css";

  const MARK = { ok: "◷", warning: "!", breached: "✕", met: "✓", wait: "◷" } as const;

  let {
    expression,
    expressionMotion,
    label,
    due,
    window: windowMin = 480,
    warn = 60,
    now: nowProp,
    met = false,
    labels,
    class: className = "",
    ...rest
  }: BlessSlaTimerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSlaTimer");
  const text = $derived<BlessSlaTimerLabels>({
    left: (t: string) => `${t} left`,
    over: (t: string) => `Overdue by ${t}`,
    met: "Met",
    atRisk: "At risk",
    time: (h: number, m: number) => (h ? (m ? `${h} h ${m} min` : `${h} h`) : `${m} min`),
    ...(pack() as Partial<BlessSlaTimerLabels>),
    ...labels,
  });

  let clock = $state<number | undefined>();

  $effect(() => {
    if (nowProp) return;
    clock = Date.now();
    const timer = setInterval(() => (clock = Date.now()), 30000);
    return () => clearInterval(timer);
  });

  const left = $derived.by(() => {
    const n = nowProp ?? clock;
    return n === undefined ? undefined : minutesLeft(due, n);
  });

  const phase = $derived(
    met
      ? "met"
      : left === undefined
        ? "wait"
        : left < 0
          ? "breached"
          : left <= warn
            ? "warning"
            : "ok",
  );

  const span = (m: number) => text.time(Math.floor(Math.abs(m) / 60), Math.abs(m) % 60);

  const words = $derived.by(() => {
    if (met) return text.met;
    if (left === undefined) return "";
    return left < 0 ? text.over(span(left)) : text.left(span(left));
  });

  const share = $derived(left === undefined ? 0 : Math.min(1, Math.max(0, left / windowMin)));
</script>

<div
  class={["bless-sla", `is-${phase}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-sla__line">
    <span class="bless-sla__label">{label}</span>
    <span class="bless-sla__time">
      <span aria-hidden="true">{MARK[phase]}</span>
      {words}{#if phase === "warning"}{" · "}{text.atRisk}{/if}
    </span>
  </div>
  {#if !met}
    <div class="bless-sla__track" aria-hidden="true">
      <span style:inline-size="{share * 100}%"></span>
    </div>
  {/if}
</div>
