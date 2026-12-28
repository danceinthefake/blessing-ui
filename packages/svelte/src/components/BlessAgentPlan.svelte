<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessStepStatus = "pending" | "running" | "done" | "failed" | "skipped";

  export interface BlessPlanStep {
    id: string | number;
    title: string;
    status: BlessStepStatus;
    /** a short line under the step, for example what it found or why it failed */
    detail?: string;
  }

  export type BlessAgentPlanLabels = Record<BlessStepStatus, string> & {
    /** the line with the progress */
    summary: (done: number, total: number) => string;
  };

  export interface BlessAgentPlanProps extends BlessExpressionOptions {
    steps: BlessPlanStep[];
    /** the goal of the plan, at the top */
    title?: string;
    labels?: Partial<BlessAgentPlanLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessAgentPlan.css";

  const ICON: Partial<Record<BlessStepStatus, string>> = {
    done: "M3 8.5 6.5 12 13 4.5",
    failed: "M4 4l8 8M12 4l-8 8",
    skipped: "M4 8h8",
  };

  let {
    expression,
    expressionMotion,
    steps,
    title,
    labels,
    class: className = "",
    ...rest
  }: BlessAgentPlanProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAgentPlan");
  const text = $derived<BlessAgentPlanLabels>({
    pending: "Waiting",
    running: "Running",
    done: "Done",
    failed: "Failed",
    skipped: "Skipped",
    summary: (d: number, t: number) => `${d} of ${t} steps done`,
    ...(pack() as Partial<BlessAgentPlanLabels>),
    ...labels,
  });

  const done = $derived(steps.filter((s) => s.status === "done").length);
  const current = $derived(steps.find((s) => s.status === "running"));
</script>

<section
  class={["bless-plan", className].filter(Boolean).join(" ")}
  aria-label={title ?? text.summary(done, steps.length)}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-plan__head">
    {#if title}
      <strong class="bless-plan__title">{title}</strong>
    {/if}
    <span class="bless-plan__summary">{text.summary(done, steps.length)}</span>
    <span class="bless-plan__bar" aria-hidden="true">
      <span style={`inline-size:${(done / Math.max(1, steps.length)) * 100}%`}></span>
    </span>
  </header>
  <ol class="bless-stagger bless-plan__list">
    {#each steps as s (s.id)}
      <li
        class={`bless-plan__step is-${s.status}`}
        aria-current={s.status === "running" ? "step" : undefined}
      >
        <span class="bless-plan__icon" aria-hidden="true">
          {#if s.status === "running"}
            <BlessSpinner size="sm" label="" />
          {:else if ICON[s.status]}
            <svg viewBox="0 0 16 16" width="14" height="14">
              <path d={ICON[s.status]} />
            </svg>
          {:else}
            <i class="bless-plan__dot"></i>
          {/if}
        </span>
        <div class="bless-plan__main">
          <span class="bless-plan__step-title">{s.title}</span>
          <span class="bless-sr">, {text[s.status]}</span>
          {#if s.detail}
            <span class="bless-plan__detail">{s.detail}</span>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
  <p class="bless-sr" role="status">{current ? `${text.running}: ${current.title}` : ""}</p>
</section>
