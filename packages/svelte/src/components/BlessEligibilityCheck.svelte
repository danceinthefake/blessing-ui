<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessEligibilityQuestion {
    id: string;
    text: string;
    hint?: string;
    /** each answer leads to another question or to an outcome, by id */
    options: { label: string; next: string }[];
  }

  export interface BlessEligibilityOutcome {
    id: string;
    title: string;
    body?: string;
    eligible: boolean;
    href?: string;
    cta?: string;
  }

  export interface BlessEligibilityCheckLabels {
    question: (n: number) => string;
    next: string;
    back: string;
    restart: string;
    pick: string;
    yes: string;
    no: string;
  }

  export interface BlessEligibilityCheckProps extends BlessExpressionOptions {
    /** the first question in the list is the start */
    questions: BlessEligibilityQuestion[];
    outcomes: BlessEligibilityOutcome[];
    labels?: Partial<BlessEligibilityCheckLabels>;
    class?: string;
    onresult?: (outcome: string, answers: Record<string, string>) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessEligibilityCheck.css";

  let {
    expression,
    expressionMotion,
    questions,
    outcomes,
    labels,
    class: className = "",
    onresult,
    ...rest
  }: BlessEligibilityCheckProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessEligibilityCheck");
  const id = $props.id();

  const text = $derived<BlessEligibilityCheckLabels>({
    question: (n: number) => `Question ${n}`,
    next: "Continue",
    back: "Back",
    restart: "Start again",
    pick: "Choose an answer.",
    yes: "You can apply",
    no: "You cannot apply",
    ...(pack() as Partial<BlessEligibilityCheckLabels>),
    ...labels,
  });

  // the questions answered so far, with the index of the answer
  let path = $state<{ q: string; a: number }[]>([]);
  let currentId = $state<string | undefined>(undefined);
  let choice = $state<number | undefined>(undefined);
  let error = $state(false);
  let head = $state<HTMLElement | undefined>(undefined);

  // questions that load late: start at the first one, if the check has not started
  const at = $derived(
    currentId !== undefined && (path.length > 0 || questions.some((x) => x.id === currentId))
      ? currentId
      : (questions[0]?.id ?? ""),
  );
  const question = $derived(questions.find((q) => q.id === at));
  const outcome = $derived(outcomes.find((o) => o.id === at));

  async function go(to: string) {
    currentId = to;
    error = false;
    await tick();
    head?.focus();
  }

  function questionOf(qid: string): BlessEligibilityQuestion | undefined {
    return questions.find((q) => q.id === qid);
  }

  function next(e: SubmitEvent) {
    e.preventDefault();
    if (choice == null) {
      error = true;
      return;
    }
    const q = question;
    if (!q) return;
    const nextPath = [...path, { q: q.id, a: choice }];
    path = nextPath;
    const to = q.options[choice]!.next;
    choice = undefined;
    go(to);
    if (outcomes.some((o) => o.id === to)) {
      const answers = Object.fromEntries(
        nextPath.map((p) => [p.q, questionOf(p.q)!.options[p.a]!.label]),
      );
      onresult?.(to, answers);
    }
  }

  function back() {
    if (!path.length) return;
    const last = path[path.length - 1]!;
    path = path.slice(0, -1);
    choice = last.a;
    go(last.q);
  }

  function restart() {
    path = [];
    choice = undefined;
    go(questions[0]?.id ?? "");
  }
</script>

<div class={["bless-elig", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if question}
    <form class="bless-elig__form" novalidate onsubmit={next}>
      <fieldset
        class="bless-elig__set"
        aria-describedby={error ? `${id}-err` : question.hint ? `${id}-hint` : undefined}
      >
        <legend class="bless-elig__legend">
          <span class="bless-elig__count">{text.question(path.length + 1)}</span>
          <span bind:this={head} tabindex="-1" class="bless-elig__q">{question.text}</span>
        </legend>
        {#if question.hint}
          <div id={`${id}-hint`} class="bless-elig__hint">
            {question.hint}
          </div>
        {/if}
        {#if error}
          <div id={`${id}-err`} class="bless-elig__error">{text.pick}</div>
        {/if}
        {#each question.options as o, i (i)}
          <label class="bless-elig__option">
            <input bind:group={choice} type="radio" name={`${id}-${question.id}`} value={i} />
            {o.label}
          </label>
        {/each}
      </fieldset>
      <div class="bless-elig__actions">
        <button type="submit" class="is-main">{text.next}</button>
        {#if path.length}
          <button type="button" onclick={back}>{text.back}</button>
        {/if}
      </div>
    </form>
  {:else if outcome}
    <section class={`bless-elig__result ${outcome.eligible ? "is-yes" : "is-no"}`}>
      <div class="bless-elig__verdict">
        <span aria-hidden="true">{outcome.eligible ? "✓" : "✕"}</span>
        {outcome.eligible ? text.yes : text.no}
      </div>
      <h3 bind:this={head} tabindex="-1" class="bless-elig__title">{outcome.title}</h3>
      {#if outcome.body}
        <div class="bless-elig__body">{outcome.body}</div>
      {/if}
      <div class="bless-elig__actions">
        {#if outcome.href}
          <a href={outcome.href} class="is-main">{outcome.cta ?? outcome.title}</a>
        {/if}
        <button type="button" onclick={back}>{text.back}</button>
        <button type="button" onclick={restart}>{text.restart}</button>
      </div>
    </section>
  {/if}
</div>
