<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessInstructionStep {
    title: string;
    body: string;
    image?: string;
    /** what the picture shows */
    alt?: string;
    /** a safety or quality warning for this step */
    caution?: string;
  }

  export interface BlessWorkInstructionsLabels {
    title: string;
    step: (n: number, total: number) => string;
    back: string;
    next: string;
    finish: string;
    caution: string;
  }

  export interface BlessWorkInstructionsProps extends BlessExpressionOptions {
    /** the job, for the title */
    job?: string;
    steps: BlessInstructionStep[];
    /** the index of the step on the screen */
    value?: number;
    labels?: Partial<BlessWorkInstructionsLabels>;
    onchange?: (value: number) => void;
    onfinish?: () => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessWorkInstructions.css";

  let {
    expression,
    expressionMotion,
    job,
    steps,
    value = $bindable(0),
    labels,
    onchange,
    onfinish,
    class: className = "",
    ...rest
  }: BlessWorkInstructionsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessWorkInstructions");
  const text = $derived<BlessWorkInstructionsLabels>({
    title: "Work instructions",
    step: (n: number, t: number) => `Step ${n} of ${t}`,
    back: "Back",
    next: "Next step",
    finish: "Finish",
    caution: "Caution",
    ...(pack() as Partial<BlessWorkInstructionsLabels>),
    ...labels,
  });

  const step = $derived(steps[value]);
  const last = $derived(value >= steps.length - 1);
  let root: HTMLElement | undefined;

  function go(d: 1 | -1) {
    if (d === 1 && last) {
      onfinish?.();
      return;
    }
    const next = Math.min(steps.length - 1, Math.max(0, value + d));
    value = next;
    onchange?.(next);
    tick().then(() => root?.querySelector<HTMLElement>(".bless-instructions__title")?.focus());
  }
</script>

<section
  bind:this={root}
  class={["bless-instructions", className].filter(Boolean).join(" ")}
  aria-label={job ?? text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-instructions__top">
    {#if job}
      <span class="bless-instructions__job">{job}</span>
    {/if}
    <span class="bless-instructions__count">{text.step(value + 1, steps.length)}</span>
  </div>
  <div class="bless-instructions__track" aria-hidden="true">
    {#each steps as _, i (i)}
      <span class={i < value ? "is-done" : i === value ? "is-now" : undefined}></span>
    {/each}
  </div>
  {#if step}
    <article class="bless-instructions__step">
      <h3 class="bless-instructions__title" tabindex="-1">{step.title}</h3>
      {#if step.image}
        <img class="bless-instructions__img" src={step.image} alt={step.alt ?? ""} />
      {/if}
      {#if step.caution}
        <p class="bless-instructions__caution" role="note">
          <strong><span aria-hidden="true">⚠ </span>{text.caution}:</strong>
          {step.caution}
        </p>
      {/if}
      <p class="bless-instructions__body">{step.body}</p>
    </article>
  {/if}
  <div class="bless-instructions__nav">
    <button
      type="button"
      class="bless-instructions__btn"
      disabled={value === 0}
      onclick={() => go(-1)}
    >
      ← {text.back}
    </button>
    <BlessButton class="bless-instructions__btn is-next" onclick={() => go(1)}>
      {last ? text.finish : text.next} →
    </BlessButton>
  </div>
</section>
