<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAssignmentLabels {
    due: (when: string) => string;
    points: (n: number) => string;
    todo: string;
    done: string;
    late: string;
    graded: string;
    yourWork: string;
    drop: string;
    submit: string;
    submittedAt: (when: string) => string;
    grade: string;
    feedback: string;
  }

  export interface BlessAssignmentProps extends BlessExpressionOptions {
    title: string;
    /** the due date as text */
    due?: string;
    points?: number;
    instructions?: string;
    /** when the work was handed in, as text; leave it out before that */
    submitted?: string;
    late?: boolean;
    /** the grade as text, for example "88 / 100" or "A-" */
    grade?: string;
    feedback?: string;
    accept?: string;
    labels?: Partial<BlessAssignmentLabels>;
    value?: File[];
    class?: string;
    onsubmit?: (files: File[]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessFileInput from "./BlessFileInput.svelte";
  import "@blessing-ui/core/styles/components/BlessAssignment.css";

  let {
    expression,
    expressionMotion,
    title,
    due,
    points,
    instructions,
    submitted,
    late = false,
    grade,
    feedback,
    accept,
    labels,
    value = $bindable<File[]>([]),
    class: className = "",
    onsubmit,
    ...rest
  }: BlessAssignmentProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAssignment");
  const text = $derived<BlessAssignmentLabels>({
    due: (w: string) => `Due ${w}`,
    points: (n: number) => `${n} points`,
    todo: "To do",
    done: "Handed in",
    late: "Handed in late",
    graded: "Graded",
    yourWork: "Your work",
    drop: "Drop your files here or click to pick them",
    submit: "Hand in",
    submittedAt: (w: string) => `Handed in ${w}`,
    grade: "Grade",
    feedback: "Feedback",
    ...(pack() as Partial<BlessAssignmentLabels>),
    ...labels,
  });

  const state = $derived(grade ? "graded" : submitted ? (late ? "late" : "done") : "todo");
</script>

<article
  class={["bless-assign", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <header class="bless-assign__head">
    <h3 class="bless-assign__title">{title}</h3>
    <span class={["bless-assign__state", `is-${state}`].join(" ")}>{text[state]}</span>
    <div class="bless-assign__facts">
      {#if due}
        <span>{text.due(due)}</span>
      {/if}
      {#if points != null}
        <span>{text.points(points)}</span>
      {/if}
    </div>
  </header>
  {#if instructions}
    <div class="bless-assign__text">{instructions}</div>
  {/if}
  {#if grade}
    <section class="bless-assign__grade" aria-label={text.grade}>
      <div class="bless-assign__score">
        <span>{text.grade}</span>
        <strong>{grade}</strong>
      </div>
      {#if feedback}
        <div class="bless-assign__feedback">
          <span>{text.feedback}</span>
          <div>{feedback}</div>
        </div>
      {/if}
    </section>
  {/if}
  <section class="bless-assign__work" aria-label={text.yourWork}>
    <div class="bless-assign__label" aria-hidden="true">{text.yourWork}</div>
    {#if submitted}
      <div>✓ {text.submittedAt(submitted)}</div>
      {#if value.length}
        <ul class="bless-assign__files" role="list">
          {#each value as f (f.name)}
            <li>{f.name}</li>
          {/each}
        </ul>
      {/if}
    {:else}
      <BlessFileInput bind:value multiple {accept} label={text.drop} />
      <BlessButton disabled={!value.length} onclick={() => onsubmit?.(value)}>
        {text.submit}
      </BlessButton>
    {/if}
  </section>
</article>
