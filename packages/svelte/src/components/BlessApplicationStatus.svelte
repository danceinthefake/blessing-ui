<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessApplicationState = "progress" | "action" | "approved" | "rejected";

  export interface BlessApplicationStep {
    label: string;
    /** the date as text, once the step is done */
    date?: string;
    note?: string;
  }

  export type BlessApplicationStatusLabels = Record<BlessApplicationState, string> & {
    reference: string;
    steps: string;
    done: string;
    now: string;
    later: string;
    next: string;
  };

  export interface BlessApplicationStatusProps extends BlessExpressionOptions {
    /** the name of the service, for example "Business permit" */
    title: string;
    reference: string;
    steps: BlessApplicationStep[];
    /** the index of the step that is going on now */
    current: number;
    state?: BlessApplicationState;
    /** what happens next, in plain words */
    next?: string;
    /** when the person needs to do something: what, and a link to do it */
    action?: string;
    actionHref?: string;
    actionLabel?: string;
    labels?: Partial<BlessApplicationStatusLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessApplicationStatus.css";

  const MARK: Record<BlessApplicationState, string> = {
    progress: "◐",
    action: "!",
    approved: "✓",
    rejected: "✕",
  };

  let {
    expression,
    expressionMotion,
    title,
    reference,
    steps,
    current,
    state = "progress",
    next,
    action,
    actionHref,
    actionLabel,
    labels,
    class: className = "",
    ...rest
  }: BlessApplicationStatusProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessApplicationStatus");
  const text = $derived<BlessApplicationStatusLabels>({
    progress: "In progress",
    action: "We need something from you",
    approved: "Approved",
    rejected: "Not approved",
    reference: "Reference",
    steps: "Steps",
    done: "done",
    now: "now",
    later: "to come",
    next: "What happens next",
    ...(pack() as Partial<BlessApplicationStatusLabels>),
    ...labels,
  });

  function when(i: number): "done" | "now" | "later" {
    if (i < current || (i === current && (state === "approved" || state === "rejected"))) {
      return "done";
    }
    return i === current ? "now" : "later";
  }
</script>

<section
  class={["bless-appstatus", className].filter(Boolean).join(" ")}
  aria-label={`${title}, ${reference}`}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-appstatus__head">
    <div class="bless-appstatus__title">{title}</div>
    <div class="bless-appstatus__ref">{text.reference} <strong>{reference}</strong></div>
  </header>
  <div class={`bless-appstatus__state is-${state}`} role="status">
    <span aria-hidden="true" class="bless-appstatus__mark">{MARK[state]}</span>
    {text[state]}
  </div>
  {#if action}
    <div class="bless-appstatus__action">
      <div>{action}</div>
      {#if actionHref}
        <a class="bless-reference" href={actionHref}>{actionLabel ?? action}</a>
      {/if}
    </div>
  {/if}
  <ol class="bless-stagger bless-appstatus__steps" aria-label={text.steps}>
    {#each steps as s, i (i)}
      {@const status = when(i)}
      <li class={`is-${status}`} aria-current={status === "now" ? "step" : undefined}>
        <div class="bless-appstatus__step">
          <span class="bless-appstatus__dot" aria-hidden="true">
            {status === "done" ? "✓" : i + 1}
          </span>
          <span class="bless-appstatus__body">
            <span class="bless-appstatus__label">
              {s.label}<span class="bless-sr">{`, ${text[status]}`}</span>
            </span>
            {#if s.date}
              <span class="bless-appstatus__date">{s.date}</span>
            {/if}
            {#if s.note}
              <span class="bless-appstatus__note">{s.note}</span>
            {/if}
          </span>
        </div>
      </li>
    {/each}
  </ol>
  {#if next}
    <div class="bless-appstatus__next">
      <div class="bless-appstatus__label">{text.next}</div>
      <div>{next}</div>
    </div>
  {/if}
</section>
