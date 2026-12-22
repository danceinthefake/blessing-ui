<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { FormulaError, FormulaFns } from "@blessing-ui/core/utils/formula";

  export interface BlessFormulaVariable {
    name: string;
    /** what the chip says instead of the name */
    label?: string;
    value: number;
  }

  export type {
    FormulaError as BlessFormulaError,
    FormulaFns,
  } from "@blessing-ui/core/utils/formula";

  export interface BlessFormulaLabels {
    insert: string;
    result: (value: string) => string;
    error: (e: FormulaError) => string;
    use: (name: string) => string;
  }

  export interface BlessFormulaProps extends BlessExpressionOptions {
    value?: string;
    variables?: BlessFormulaVariable[];
    /** extra functions: `{ vat: (x) => x * 0.11 }` */
    functions?: FormulaFns;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    locale?: string;
    labels?: Partial<BlessFormulaLabels>;
    onresult?: (value: number | null) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { evaluate, usedNames } from "@blessing-ui/core/utils/formula";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFormula.css";

  let {
    expression,
    expressionMotion,
    value = $bindable(""),
    variables = [],
    functions,
    label = "Formula",
    placeholder = "price * qty",
    disabled = false,
    locale,
    labels,
    onresult,
    class: className = "",
    ...rest
  }: BlessFormulaProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFormula");
  const text = $derived<BlessFormulaLabels>({
    insert: "Insert a value",
    result: (v: string) => `= ${v}`,
    use: (n: string) => `Use “${n}”`,
    error: (e: FormulaError) => {
      switch (e.code) {
        case "unexpected":
          return e.name
            ? `Unexpected “${e.name}” at position ${e.pos + 1}`
            : "The formula ends too soon";
        case "unclosed":
          return "A bracket is not closed";
        case "unknown-variable":
          return `Unknown value “${e.name}”${e.suggestion ? ` — did you mean “${e.suggestion}”?` : ""}`;
        case "unknown-function":
          return `Unknown function “${e.name}”${e.suggestion ? ` — did you mean “${e.suggestion}”?` : ""}`;
        case "arity":
          return `${e.name} needs a value to work on`;
        case "divide-by-zero":
          return "Division by zero";
        default:
          return "The result is not a number";
      }
    },
    ...(pack() as Partial<BlessFormulaLabels>),
    ...labels,
  });

  const id = $props.id();
  let inputEl = $state<HTMLInputElement | undefined>(undefined);
  const vars = $derived(Object.fromEntries(variables.map((v) => [v.name, v.value])));
  const outcome = $derived(evaluate(value, vars, functions));
  const empty = $derived(!outcome.ok && outcome.error.code === "empty");
  const error = $derived(outcome.ok || empty ? null : outcome.error);
  const shown = $derived(
    outcome.ok
      ? new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(outcome.value)
      : "",
  );
  const used = $derived(new Set(usedNames(value)));

  // Emitted once the page is live, not during SSR: a parent that shows the value would otherwise
  // render it on the server but start from its old value on the client, and hydration would disagree.
  $effect(() => {
    onresult?.(outcome.ok ? outcome.value : null);
  });

  /** put a name at the caret, with a space where it would otherwise touch a word */
  async function insert(name: string) {
    const el = inputEl;
    const src = value;
    const a = el?.selectionStart ?? src.length;
    const b = el?.selectionEnd ?? src.length;
    const word = /[A-Za-z0-9_.)]/;
    const pre = a > 0 && word.test(src[a - 1]!) ? " " : "";
    const post = b < src.length && word.test(src[b]!) ? " " : "";
    value = src.slice(0, a) + pre + name + post + src.slice(b);
    const caret = a + pre.length + name.length;
    await tick();
    el?.focus();
    el?.setSelectionRange(caret, caret);
  }

  async function applySuggestion(e: FormulaError) {
    if (!e.suggestion) return;
    value = value.slice(0, e.pos) + e.suggestion + value.slice(e.pos + e.length);
    await tick();
    inputEl?.focus();
  }
</script>

<div
  class={["bless-formula", error ? "bless-formula--bad" : "", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <label class="bless-formula__label" for={`${id}-in`}>{label}</label>
  <input
    id={`${id}-in`}
    bind:this={inputEl}
    bind:value
    class="bless-formula__input"
    type="text"
    spellcheck={false}
    autocomplete="off"
    autocapitalize="off"
    {placeholder}
    {disabled}
    aria-invalid={error ? true : undefined}
    aria-describedby={`${id}-out`}
  />
  {#if variables.length}
    <div class="bless-formula__vars" role="group" aria-label={text.insert}>
      {#each variables as v (v.name)}
        <button
          type="button"
          class="bless-formula__chip"
          aria-pressed={used.has(v.name)}
          title={`${v.name} = ${v.value}`}
          {disabled}
          onclick={() => insert(v.name)}
        >
          {v.label ?? v.name}
        </button>
      {/each}
    </div>
  {/if}
  <p id={`${id}-out`} class="bless-formula__out" role="status" aria-live="polite">
    {#if error}
      <span class="bless-formula__error">{text.error(error)}</span>
      {#if error.suggestion}
        <button type="button" class="bless-formula__fix" onclick={() => applySuggestion(error)}>
          {text.use(error.suggestion)}
        </button>
      {/if}
    {:else if outcome.ok}
      <span class="bless-formula__value">{text.result(shown)}</span>
    {/if}
  </p>
</div>
