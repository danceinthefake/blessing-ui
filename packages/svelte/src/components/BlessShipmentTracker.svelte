<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessShipmentEvent {
    time: string;
    text: string;
    place?: string;
  }

  const STAGES = ["ordered", "packed", "shipped", "out", "delivered"] as const;
  type Stage = (typeof STAGES)[number];

  export interface BlessShipmentTrackerProps extends BlessExpressionOptions {
    stage: number;
    dates?: (string | undefined)[];
    events?: BlessShipmentEvent[];
    problem?: string;
    carrier?: string;
    tracking?: string;
    trackingUrl?: string;
    labels?: Partial<
      Record<Stage, string> & {
        title: string;
        latest: string;
        history: string;
        tracking: string;
        done: string;
        current: string;
      }
    >;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessShipmentTracker.css";

  let {
    expression,
    expressionMotion,
    stage,
    dates = [],
    events = [],
    problem,
    carrier,
    tracking,
    trackingUrl,
    labels,
    class: className = "",
    ...rest
  }: BlessShipmentTrackerProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessShipmentTracker");
  const text = $derived({
    title: "Delivery",
    ordered: "Ordered",
    packed: "Packed",
    shipped: "Shipped",
    out: "Out for delivery",
    delivered: "Delivered",
    latest: "Latest update",
    history: "All updates",
    tracking: "Tracking number",
    done: "done",
    current: "current step",
    ...(pack() as object),
    ...labels,
  });

  const at = $derived(Math.min(Math.max(0, Math.round(stage)), STAGES.length - 1));
</script>

<section
  class={["bless-ship", problem ? "has-problem" : "", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ol class="bless-stagger bless-ship__stages" style:--_done={at / (STAGES.length - 1)}>
    {#each STAGES as s, i (s)}
      <li
        class={[
          "bless-ship__stage",
          i < at || (i === at && s === "delivered") ? "is-done" : "",
          i === at ? "is-current" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-current={i === at ? "step" : undefined}
      >
        <span class="bless-ship__dot" aria-hidden="true">
          {#if i < at || (i === at && !problem)}
            <svg viewBox="0 0 16 16" width="12" height="12">
              <path d="M3 8.5 6.5 12 13 4.5" />
            </svg>
          {:else if i === at}
            <b>!</b>
          {/if}
        </span>
        <span class="bless-ship__name">{text[s]}</span>
        {#if dates[i] && i <= at}
          <span class="bless-ship__date">{dates[i]}</span>
        {/if}
        <span class="bless-sr">
          {i < at ? `, ${text.done}` : i === at ? `, ${text.current}` : ""}
        </span>
      </li>
    {/each}
  </ol>
  {#if problem}
    <p class="bless-ship__problem" role="alert">{problem}</p>
  {/if}
  {#if events.length}
    <div class="bless-ship__latest">
      <span class="bless-ship__label">{text.latest}</span>
      <p>
        <strong>{events[0]!.text}</strong>
        <span class="bless-ship__meta">
          {[events[0]!.place, events[0]!.time].filter(Boolean).join(" · ")}
        </span>
      </p>
    </div>
  {/if}
  {#if events.length > 1}
    <details class="bless-ship__history">
      <summary class="bless-disclosure">{text.history} ({events.length})</summary>
      <ol>
        {#each events as e, i (i)}
          <li>
            <span class="bless-ship__meta">{e.time}</span>
            <span>
              {e.text}{#if e.place}{" · "}{e.place}{/if}
            </span>
          </li>
        {/each}
      </ol>
    </details>
  {/if}
  {#if tracking}
    <p class="bless-ship__tracking">
      {text.tracking}{#if carrier}{" "}({carrier}){/if}:
      {#if trackingUrl}
        <a class="bless-hit" href={trackingUrl}>{tracking}</a>
      {:else}
        <code>{tracking}</code>
      {/if}
    </p>
  {/if}
</section>
