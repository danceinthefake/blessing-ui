<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessAnswer {
    key: string;
    label: string;
    /** a list shows one item on each line */
    value: string | string[];
    /** the page to change the answer; without it, the change button calls `onchange` */
    href?: string;
  }

  export interface BlessAnswerGroup {
    title: string;
    rows: BlessAnswer[];
  }

  export interface BlessCheckAnswersLabels {
    change: string;
    empty: string;
    agree: string;
    send: string;
    mustAgree: string;
  }

  export interface BlessCheckAnswersProps extends BlessExpressionOptions {
    groups: BlessAnswerGroup[];
    /** what the person agrees to before they send, for example that the answers are true */
    declaration?: string;
    labels?: Partial<BlessCheckAnswersLabels>;
    class?: string;
    onchange?: (key: string) => void;
    onsubmit?: () => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessCheckAnswers.css";

  let {
    expression,
    expressionMotion,
    groups,
    declaration,
    labels,
    class: className = "",
    onchange,
    onsubmit,
    ...rest
  }: BlessCheckAnswersProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCheckAnswers");
  const text = $derived<BlessCheckAnswersLabels>({
    change: "Change",
    empty: "Not given",
    agree: "I agree",
    send: "Accept and send",
    mustAgree: "To send, you must agree to the statement.",
    ...(pack() as Partial<BlessCheckAnswersLabels>),
    ...labels,
  });

  const errorId = $props.id();
  let agreed = $state(false);
  let error = $state(false);

  function send(e: SubmitEvent) {
    e.preventDefault();
    if (declaration && !agreed) {
      error = true;
      return;
    }
    onsubmit?.();
  }

  function lines(v: string | string[]): string[] {
    return (Array.isArray(v) ? v : [v]).filter(Boolean);
  }
</script>

<form
  class={["bless-answers", className].filter(Boolean).join(" ")}
  novalidate
  onsubmit={send}
  {...rest}
  {...expressionFrame()}
>
  {#each groups as g (g.title)}
    <section class="bless-answers__group">
      <h3 class="bless-answers__title">{g.title}</h3>
      <dl class="bless-answers__list">
        {#each g.rows as r (r.key)}
          {@const items = lines(r.value)}
          <div class="bless-answers__row">
            <dt>{r.label}</dt>
            <dd class="bless-answers__value">
              {#if items.length}
                {#each items as l, i (i)}
                  <div>{l}</div>
                {/each}
              {:else}
                <span class="bless-answers__empty">{text.empty}</span>
              {/if}
            </dd>
            <dd class="bless-answers__action">
              {#if r.href}
                <a href={r.href}>{text.change}<span class="bless-sr">{` ${r.label}`}</span></a>
              {:else}
                <button type="button" onclick={() => onchange?.(r.key)}>
                  {text.change}<span class="bless-sr">{` ${r.label}`}</span>
                </button>
              {/if}
            </dd>
          </div>
        {/each}
      </dl>
    </section>
  {/each}
  {#if declaration}
    <div class={["bless-answers__declare", error ? "is-error" : ""].filter(Boolean).join(" ")}>
      <p class="bless-answers__statement">{declaration}</p>
      {#if error}
        <p id={errorId} class="bless-answers__error">
          {text.mustAgree}
        </p>
      {/if}
      <label class="bless-answers__agree">
        <input
          bind:checked={agreed}
          type="checkbox"
          aria-invalid={error || undefined}
          aria-describedby={error ? errorId : undefined}
          onchange={() => {
            error = false;
          }}
        />
        {text.agree}
      </label>
    </div>
  {/if}
  <div>
    <button type="submit" class="bless-answers__send">{text.send}</button>
  </div>
</form>
