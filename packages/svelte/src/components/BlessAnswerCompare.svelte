<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export type BlessAnswerVote = "a" | "b" | "tie" | "bad";

  export interface BlessComparedAnswer {
    text: string;
    /** the model or the setting behind the answer; hidden until the vote when `blind` is on */
    source?: string;
  }

  export type BlessAnswerCompareLabels = Record<BlessAnswerVote, string> & {
    prompt: string;
    answer: (letter: string) => string;
    question: string;
    thanks: string;
  };

  export interface BlessAnswerCompareProps extends BlessExpressionOptions {
    prompt?: string;
    answers: [BlessComparedAnswer, BlessComparedAnswer];
    /** hide the sources until the person votes, so the names do not sway the vote */
    blind?: boolean;
    value?: BlessAnswerVote | null;
    labels?: Partial<BlessAnswerCompareLabels>;
    class?: string;
    onchange?: (vote: BlessAnswerVote | null) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessAnswerCompare.css";

  const VOTES: readonly BlessAnswerVote[] = ["a", "b", "tie", "bad"];

  let {
    expression,
    expressionMotion,
    prompt,
    answers,
    blind = true,
    value = $bindable<BlessAnswerVote | null>(null),
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessAnswerCompareProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessAnswerCompare");
  const text = $derived<BlessAnswerCompareLabels>({
    a: "A is better",
    b: "B is better",
    tie: "Both are good",
    bad: "Both are bad",
    prompt: "Prompt",
    answer: (l: string) => `Answer ${l}`,
    question: "Which answer is better?",
    thanks: "Thank you. Your vote helps make the answers better.",
    ...(pack() as Partial<BlessAnswerCompareLabels>),
    ...labels,
  });

  const show = $derived(!blind || value != null);

  function won(i: number): boolean {
    return (value === "a" && i === 0) || (value === "b" && i === 1);
  }

  function choose(v: BlessAnswerVote) {
    value = v;
    onchange?.(v);
  }
</script>

<div class={["bless-ab", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#if prompt}
    <div class="bless-ab__prompt">
      <span class="bless-ab__label">{text.prompt}</span>
      <div>{prompt}</div>
    </div>
  {/if}
  <div class="bless-ab__pair">
    {#each answers as a, i (i)}
      <section
        class={["bless-ab__answer", won(i) ? "is-won" : ""].filter(Boolean).join(" ")}
        aria-label={text.answer(i ? "B" : "A")}
      >
        <div class="bless-ab__head">
          <span class="bless-ab__letter">{text.answer(i ? "B" : "A")}</span>
          {#if show && a.source}
            <span class="bless-ab__source">{a.source}</span>
          {/if}
          {#if won(i)}
            <span class="bless-ab__won" aria-hidden="true">✓</span>
          {/if}
        </div>
        <div class="bless-ab__text">{a.text}</div>
      </section>
    {/each}
  </div>
  <div class="bless-ab__vote" role="group" aria-label={text.question}>
    <span class="bless-ab__question" aria-hidden="true">{text.question}</span>
    {#each VOTES as v (v)}
      <button type="button" aria-pressed={value === v} onclick={() => choose(v)}>
        {text[v]}
      </button>
    {/each}
  </div>
  <p class="bless-ab__thanks" role="status">{value ? text.thanks : ""}</p>
</div>
