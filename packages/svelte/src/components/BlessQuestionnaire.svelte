<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { BlessAnswers, BlessQuestion } from "@blessing-ui/core/helpers/questionnaire";

  export type { BlessAnswers, BlessQuestion };

  export interface BlessQuestionnaireLabels {
    next: string;
    previous: string;
    skip: string;
    submit: string;
    required: string;
  }

  export interface BlessQuestionnaireProps extends BlessExpressionOptions {
    questions: BlessQuestion[];
    shortcuts?: boolean;
    labels?: Partial<BlessQuestionnaireLabels>;
    value?: BlessAnswers;
    step?: number;
    onsubmit?: (answers: BlessAnswers) => void;
    onskip?: (question: BlessQuestion) => void;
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
  import BlessCheckbox from "./BlessCheckbox.svelte";
  import BlessProgress from "./BlessProgress.svelte";
  import BlessRadio from "./BlessRadio.svelte";
  import BlessRadioGroup from "./BlessRadioGroup.svelte";
  import BlessTextarea from "./BlessTextarea.svelte";
  import "@blessing-ui/core/styles/components/BlessQuestionnaire.css";

  let {
    expression,
    expressionMotion,
    questions,
    shortcuts = true,
    labels,
    value = $bindable<BlessAnswers>({}),
    step = $bindable(0),
    onsubmit,
    onskip,
    class: className = "",
    ...rest
  }: BlessQuestionnaireProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessQuestionnaire");
  const L = $derived<BlessQuestionnaireLabels>({
    next: "Next",
    previous: "Back",
    skip: "Skip",
    submit: "Submit",
    required: "Please answer to continue.",
    ...(pack() as Partial<BlessQuestionnaireLabels>),
    ...labels,
  });

  const q = $derived(questions[step]);
  const last = $derived(step === questions.length - 1);
  let error = $state("");
  const uid = $props.id();
  const legendId = $derived(`${uid}-q${step}`);
  let item = $state<HTMLElement | undefined>();

  // Like a watch: a new question clears the error and takes focus, but the first render does not.
  let shownStep: number | undefined;
  $effect(() => {
    const st = step;
    if (shownStep === undefined || st === shownStep) {
      shownStep = st;
      return;
    }
    shownStep = st;
    error = "";
    tick().then(() => item?.focus());
  });

  const isAnswered = (x: BlessQuestion) => {
    const v = value[x.name];
    return Array.isArray(v) ? v.length > 0 : !!v?.trim();
  };

  function set(v: string | string[] | undefined) {
    if (!q) return;
    value = { ...value, [q.name]: v };
  }

  function next() {
    if (!q) return;
    if (q.required !== false && !isAnswered(q)) {
      error = L.required;
      return;
    }
    if (last) onsubmit?.(value);
    else step += 1;
  }
  function skip() {
    if (!q) return;
    onskip?.(q);
    set(undefined);
    if (last) onsubmit?.(value);
    else step += 1;
  }
  function onKey(e: KeyboardEvent) {
    if (!q || !shortcuts || q.type === "freeform" || e.ctrlKey || e.metaKey || e.altKey) return;
    const n = Number(e.key);
    const c = q.choices?.[n - 1];
    if (!c) return;
    if (q.type === "single") set(c.value);
    else {
      const cur = (value[q.name] as string[] | undefined) ?? [];
      set(cur.includes(c.value) ? cur.filter((v) => v !== c.value) : [...cur, c.value]);
    }
  }
</script>

{#if q}
  <form
    class={["bless-questionnaire", className].filter(Boolean).join(" ")}
    novalidate
    onsubmit={(e) => {
      e.preventDefault();
      next();
    }}
    onkeydown={onKey}
    {...rest}
    {...expressionFrame()}
  >
    <BlessProgress
      value={step + 1}
      max={questions.length}
      size="sm"
      label={`${step + 1} / ${questions.length}`}
      class="bless-questionnaire__progress"
    />

    <fieldset bind:this={item} class="bless-questionnaire__item" tabindex="-1">
      <legend id={legendId} class="bless-questionnaire__title">{q.title}</legend>
      {#if q.description}<p class="bless-questionnaire__desc">{q.description}</p>{/if}

      {#if q.type === "single"}
        <BlessRadioGroup
          value={value[q.name] as string | undefined}
          name={q.name}
          invalid={!!error}
          aria-labelledby={legendId}
          onchange={(v) => set(v as string)}
        >
          {#each q.choices ?? [] as c, i (c.value)}
            <BlessRadio value={c.value} description={c.description}>
              {#if shortcuts}<kbd class="bless-questionnaire__key">{i + 1}</kbd>{/if}{c.label}
            </BlessRadio>
          {/each}
        </BlessRadioGroup>
      {:else if q.type === "multiple"}
        <div class="bless-questionnaire__choices">
          {#each q.choices ?? [] as c, i (c.value)}
            <BlessCheckbox
              checked={(value[q.name] as string[] | undefined) ?? []}
              value={c.value}
              description={c.description}
              invalid={!!error}
              onchange={(v) => set(v as string[])}
            >
              {#if shortcuts}<kbd class="bless-questionnaire__key">{i + 1}</kbd>{/if}{c.label}
            </BlessCheckbox>
          {/each}
        </div>
      {:else}
        <BlessTextarea
          value={(value[q.name] as string | undefined) ?? ""}
          placeholder={q.placeholder}
          invalid={!!error}
          aria-labelledby={legendId}
          oninput={(e: Event) => set((e.currentTarget as HTMLTextAreaElement).value)}
        />
      {/if}

      {#if error}<p class="bless-questionnaire__error" role="alert">{error}</p>{/if}
    </fieldset>

    <div class="bless-questionnaire__actions">
      <BlessButton variant="ghost" size="sm" disabled={step === 0} onclick={() => (step -= 1)}>
        {L.previous}
      </BlessButton>
      <span class="bless-questionnaire__spacer"></span>
      {#if q.skippable}<BlessButton variant="outline" size="sm" onclick={skip}>
          {L.skip}
        </BlessButton>{/if}
      <BlessButton type="submit" size="sm">{last ? L.submit : L.next}</BlessButton>
    </div>
  </form>
{/if}
