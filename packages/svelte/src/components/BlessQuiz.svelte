<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessQuizQuestion {
    question: string;
    choices: string[];
    /** the index of the right choice */
    answer: number;
    /** why the right choice is right */
    explain?: string;
  }

  export interface BlessQuizLabels {
    check: string;
    next: string;
    finish: string;
    restart: string;
    right: string;
    wrong: (answer: string) => string;
    progress: (n: number, total: number) => string;
    score: (right: number, total: number) => string;
  }

  export interface BlessQuizBeforeContext {
    question: BlessQuizQuestion;
    index: number;
  }

  export interface BlessQuizProps extends BlessExpressionOptions {
    questions: BlessQuizQuestion[];
    labels?: Partial<BlessQuizLabels>;
    onfinish?: (right: number, total: number) => void;
    /** each checked answer: the index of the question, and whether it was right */
    onanswer?: (index: number, right: boolean) => void;
    /** the index of the question that shows now */
    onquestion?: (index: number) => void;
    before?: Snippet<[BlessQuizBeforeContext]>;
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
  import "@blessing-ui/core/styles/components/BlessQuiz.css";

  let {
    expression,
    expressionMotion,
    questions,
    labels,
    onfinish,
    onanswer,
    onquestion,
    before,
    class: className = "",
    ...rest
  }: BlessQuizProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessQuiz");
  const text = $derived<BlessQuizLabels>({
    check: "Check",
    next: "Next question",
    finish: "See the score",
    restart: "Start again",
    right: "Right!",
    wrong: (a: string) => `Not this one. The answer is: ${a}`,
    progress: (n: number, t: number) => `Question ${n} of ${t}`,
    score: (r: number, t: number) => `You got ${r} of ${t} right.`,
    ...(pack() as Partial<BlessQuizLabels>),
    ...labels,
  });

  const uid = $props.id();
  let at = $state(0);
  let pick = $state<number | undefined>(undefined);
  let checked = $state(false);
  let right = $state(0);
  let done = $state(false);
  let root = $state<HTMLElement | undefined>();

  const q = $derived(questions[at]);

  $effect(() => {
    onquestion?.(at);
  });

  function focusTop() {
    tick().then(() => root?.querySelector<HTMLElement>(".bless-quiz__focus")?.focus());
  }

  function check() {
    if (pick === undefined || checked || !q) return;
    checked = true;
    const ok = pick === q.answer;
    if (ok) right += 1;
    onanswer?.(at, ok);
  }

  function next() {
    if (at + 1 >= questions.length) {
      done = true;
      onfinish?.(right, questions.length);
    } else {
      at += 1;
      pick = undefined;
      checked = false;
    }
    focusTop();
  }

  function restart() {
    at = 0;
    pick = undefined;
    checked = false;
    right = 0;
    done = false;
    focusTop();
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (checked) next();
    else check();
  }
</script>

<div
  bind:this={root}
  class={["bless-quiz", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if done}
    <div class="bless-quiz__end">
      <p class="bless-quiz__score bless-quiz__focus" tabindex="-1">
        {text.score(right, questions.length)}
      </p>
      <BlessButton size="sm" variant="outline" onclick={restart}>{text.restart}</BlessButton>
    </div>
  {:else if q}
    <form class="bless-quiz__card" onsubmit={handleSubmit}>
      <p class="bless-quiz__progress">{text.progress(at + 1, questions.length)}</p>
      <!-- material for the question, for example a code sample -->
      {@render before?.({ question: q, index: at })}
      <fieldset class="bless-quiz__set">
        <legend class="bless-quiz__question">
          <span class="bless-quiz__focus" tabindex="-1">{q.question}</span>
        </legend>
        {#each q.choices as c, i (i)}
          <label
            class={[
              "bless-quiz__choice",
              checked && i === q.answer ? "is-right" : "",
              checked && i === pick && i !== q.answer ? "is-wrong" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <input
              type="radio"
              name={`${uid}-q${at}`}
              value={i}
              checked={pick === i}
              disabled={checked}
              onchange={() => (pick = i)}
            />
            <span>{c}</span>
            {#if checked && i === q.answer}
              <span class="bless-quiz__mark" aria-hidden="true">✓</span>
            {:else if checked && i === pick}
              <span class="bless-quiz__mark" aria-hidden="true">✕</span>
            {/if}
          </label>
        {/each}
      </fieldset>
      <div class="bless-quiz__feedback" role="status">
        {#if checked}
          <strong>{pick === q.answer ? text.right : text.wrong(q.choices[q.answer]!)}</strong>
          {#if q.explain}
            <p class="bless-quiz__explain">{q.explain}</p>
          {/if}
        {/if}
      </div>
      <BlessButton type="submit" size="sm" disabled={pick === undefined}>
        {!checked ? text.check : at + 1 >= questions.length ? text.finish : text.next}
      </BlessButton>
    </form>
  {/if}
</div>
