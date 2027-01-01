<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRuleOption {
    id: string;
    /** reads in a sentence, for example "motion in the hall" */
    label: string;
  }

  export interface BlessRule {
    /** the event that starts the rule */
    when: string;
    /** conditions that must all hold */
    if: string[];
    /** what happens */
    then: string[];
  }

  export interface BlessRuleBuilderLabels {
    when: string;
    if: string;
    then: string;
    pick: string;
    addIf: string;
    addThen: string;
    remove: (what: string) => string;
    save: string;
    preview: string;
    sentence: (when: string, ifs: string, thens: string) => string;
    and: string;
  }

  export interface BlessRuleBuilderProps extends BlessExpressionOptions {
    triggers: BlessRuleOption[];
    conditions?: BlessRuleOption[];
    actions: BlessRuleOption[];
    value?: BlessRule;
    onchange?: (rule: BlessRule) => void;
    onsave?: (rule: BlessRule) => void;
    labels?: Partial<BlessRuleBuilderLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { tick } from "svelte";
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessRuleBuilder.css";

  let {
    expression,
    expressionMotion,
    triggers,
    conditions,
    actions,
    value = $bindable<BlessRule>({ when: "", if: [], then: [""] }),
    onchange,
    onsave,
    labels,
    class: className = "",
    ...rest
  }: BlessRuleBuilderProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRuleBuilder");
  const text = $derived<BlessRuleBuilderLabels>({
    when: "When",
    if: "Only if",
    then: "Then",
    pick: "Pick one",
    addIf: "Add a condition",
    addThen: "Add an action",
    remove: (w: string) => `Remove: ${w}`,
    save: "Save the rule",
    preview: "The rule",
    sentence: (w: string, i: string, t: string) => `When ${w}${i ? `, if ${i}` : ""}, then ${t}.`,
    and: "and",
    ...(pack() as Partial<BlessRuleBuilderLabels>),
    ...labels,
  });

  function name(list: BlessRuleOption[] | undefined, id: string) {
    return list?.find((o) => o.id === id)?.label ?? "…";
  }

  function join(parts: string[]) {
    return parts.join(` ${text.and} `);
  }

  function set(p: Partial<BlessRule>) {
    const next: BlessRule = { ...value, ...p };
    value = next;
    onchange?.(next);
  }

  function setAt(key: "if" | "then", i: number, v: string) {
    set({ [key]: value[key].map((x, k) => (k === i ? v : x)) });
  }

  async function add(key: "if" | "then", button: HTMLButtonElement) {
    set({ [key]: [...value[key], ""] });
    await tick();
    button.previousElementSibling?.querySelector("select")?.focus();
  }

  async function drop(key: "if" | "then", i: number, button: HTMLButtonElement) {
    const group = button.closest("fieldset");
    set({ [key]: value[key].filter((_, k) => k !== i) });
    await tick();
    const next = group?.querySelectorAll("select")[i];
    (next ?? group?.querySelector<HTMLButtonElement>(".bless-rule__add"))?.focus();
  }

  const picked = $derived(value.then.filter(Boolean));
  const ok = $derived(!!value.when && picked.length > 0);
  const sentence = $derived(
    text.sentence(
      name(triggers, value.when),
      join(value.if.filter(Boolean).map((id) => name(conditions, id))),
      picked.length ? join(picked.map((id) => name(actions, id))) : "…",
    ),
  );

  function handleSave(e: SubmitEvent) {
    e.preventDefault();
    if (ok) {
      onsave?.({ when: value.when, if: value.if.filter(Boolean), then: picked });
    }
  }
</script>

<form
  class={["bless-rule", className].filter(Boolean).join(" ")}
  onsubmit={handleSave}
  {...rest}
  {...expressionFrame()}
>
  <fieldset class="bless-rule__part">
    <legend class="bless-rule__legend">{text.when}</legend>
    <select
      class="bless-rule__select"
      value={value.when}
      aria-label={text.when}
      onchange={(e) => set({ when: e.currentTarget.value })}
    >
      <option value="" disabled>{text.pick}</option>
      {#each triggers as o (o.id)}
        <option value={o.id}>{o.label}</option>
      {/each}
    </select>
  </fieldset>
  {#if conditions?.length}
    <fieldset class="bless-rule__part">
      <legend class="bless-rule__legend">{text.if}</legend>
      {#each value.if as id, i (i)}
        <div class="bless-rule__row">
          <select
            class="bless-rule__select"
            value={id}
            aria-label={`${text.if} ${i + 1}`}
            onchange={(e) => setAt("if", i, e.currentTarget.value)}
          >
            <option value="" disabled>{text.pick}</option>
            {#each conditions as o (o.id)}
              <option value={o.id}>{o.label}</option>
            {/each}
          </select>
          <button
            type="button"
            class="bless-rule__x"
            aria-label={text.remove(name(conditions, id))}
            onclick={(e) => drop("if", i, e.currentTarget)}
          >
            ✕
          </button>
        </div>
      {/each}
      <button type="button" class="bless-rule__add" onclick={(e) => add("if", e.currentTarget)}>
        + {text.addIf}
      </button>
    </fieldset>
  {/if}
  <fieldset class="bless-rule__part">
    <legend class="bless-rule__legend">{text.then}</legend>
    {#each value.then as id, i (i)}
      <div class="bless-rule__row">
        <select
          class="bless-rule__select"
          value={id}
          aria-label={`${text.then} ${i + 1}`}
          onchange={(e) => setAt("then", i, e.currentTarget.value)}
        >
          <option value="" disabled>{text.pick}</option>
          {#each actions as o (o.id)}
            <option value={o.id}>{o.label}</option>
          {/each}
        </select>
        {#if value.then.length > 1}
          <button
            type="button"
            class="bless-rule__x"
            aria-label={text.remove(name(actions, id))}
            onclick={(e) => drop("then", i, e.currentTarget)}
          >
            ✕
          </button>
        {/if}
      </div>
    {/each}
    <button type="button" class="bless-rule__add" onclick={(e) => add("then", e.currentTarget)}>
      + {text.addThen}
    </button>
  </fieldset>
  <p class="bless-rule__preview">
    <strong>{text.preview}:</strong> <span aria-live="polite">{sentence}</span>
  </p>
  <BlessButton type="submit" disabled={!ok}>{text.save}</BlessButton>
</form>
