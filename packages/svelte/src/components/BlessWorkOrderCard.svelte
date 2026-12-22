<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessWorkOrderState = "queued" | "running" | "paused" | "blocked" | "done";

  export interface BlessWorkOrderCardLabels {
    queued: string;
    running: string;
    paused: string;
    blocked: string;
    done: string;
    start: string;
    pause: string;
    resume: string;
    finish: string;
    due: (time: string) => string;
    progress: (done: string, target: string) => string;
  }

  export interface BlessWorkOrderCardProps extends BlessExpressionOptions {
    number: string;
    product: string;
    /** how many to make */
    target: number;
    /** how many are made */
    done?: number;
    unit?: string;
    /** the due time, as text */
    due?: string;
    /** the station or the line */
    station?: string;
    state?: BlessWorkOrderState;
    locale?: string;
    labels?: Partial<BlessWorkOrderCardLabels>;
    onstart?: () => void;
    onpause?: () => void;
    onfinish?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessWorkOrderCard.css";

  const MARK: Record<BlessWorkOrderState, string> = {
    queued: "○",
    running: "▶",
    paused: "❚❚",
    blocked: "✕",
    done: "✓",
  };

  let {
    expression,
    expressionMotion,
    number,
    product,
    target,
    done = 0,
    unit = "pcs",
    due,
    station,
    state = "queued",
    locale = "en",
    labels,
    onstart,
    onpause,
    onfinish,
    class: className = "",
    ...rest
  }: BlessWorkOrderCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessWorkOrderCard");
  const text = $derived<BlessWorkOrderCardLabels>({
    queued: "Queued",
    running: "Running",
    paused: "Paused",
    blocked: "Blocked",
    done: "Done",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    finish: "Finish",
    due: (t: string) => `Due ${t}`,
    progress: (d: string, t: string) => `${d} of ${t}`,
    ...(pack() as Partial<BlessWorkOrderCardLabels>),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale));
  const share = $derived(target ? Math.min(1, done / target) : 0);
  const progressLabel = $derived(text.progress(num.format(done), `${num.format(target)} ${unit}`));
</script>

<article
  class={["bless-workorder", `is-${state}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-workorder__top">
    <span class="bless-workorder__number">{number}</span>
    <span class="bless-workorder__state">
      <span aria-hidden="true">{MARK[state]}</span>
      {text[state]}
    </span>
  </div>
  <h3 class="bless-workorder__product">{product}</h3>
  <p class="bless-workorder__meta">
    {#if station}{station}{/if}{#if station && due}{" · "}{/if}{#if due}{text.due(due)}{/if}
  </p>
  <div class="bless-workorder__progress">
    <span class="bless-workorder__count">{progressLabel}</span>
    <progress value={done} max={target} aria-label={progressLabel}></progress>
    <span class="bless-workorder__pct" aria-hidden="true">{Math.round(share * 100)}%</span>
  </div>
  {#if state !== "done"}
    <div class="bless-workorder__actions">
      {#if state === "queued"}
        <BlessButton size="sm" onclick={() => onstart?.()}>{text.start}</BlessButton>
      {:else if state === "running"}
        <BlessButton size="sm" variant="outline" onclick={() => onpause?.()}>
          {text.pause}
        </BlessButton>
      {:else}
        <BlessButton size="sm" onclick={() => onstart?.()}>{text.resume}</BlessButton>
      {/if}
      {#if state !== "queued"}
        <BlessButton size="sm" variant="ghost" onclick={() => onfinish?.()}>
          {text.finish}
        </BlessButton>
      {/if}
    </div>
  {/if}
</article>
