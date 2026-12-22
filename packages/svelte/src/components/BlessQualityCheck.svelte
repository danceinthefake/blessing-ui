<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessQualityItem {
    id: string;
    label: string;
    /** a measured value with limits; without it, the check is pass or fail */
    min?: number;
    max?: number;
    unit?: string;
  }

  export type BlessQualityResult = Record<string, { pass?: boolean; value?: number }>;

  export interface BlessQualityCheckLabels {
    title: string;
    pass: string;
    fail: string;
    inLimits: string;
    outLimits: string;
    limits: (low: string, high: string) => string;
    summary: (passed: number, done: number, total: number) => string;
    ok: string;
    notOk: string;
    submit: string;
  }

  export interface BlessQualityCheckProps extends BlessExpressionOptions {
    items: BlessQualityItem[];
    value?: BlessQualityResult;
    locale?: string;
    labels?: Partial<BlessQualityCheckLabels>;
    onchange?: (results: BlessQualityResult) => void;
    onsubmit?: (results: BlessQualityResult, passed: boolean) => void;
    class?: string;
    [key: string]: unknown;
  }

  /** Whether a check passes: a measure inside its limits, or a pass mark. Undefined until done. */
  export function checkPasses(
    item: BlessQualityItem,
    r?: { pass?: boolean; value?: number },
  ): boolean | undefined {
    if (item.min !== undefined || item.max !== undefined) {
      if (r?.value === undefined || Number.isNaN(r.value)) return undefined;
      return (
        (item.min === undefined || r.value >= item.min) &&
        (item.max === undefined || r.value <= item.max)
      );
    }
    return r?.pass;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessQualityCheck.css";

  let {
    expression,
    expressionMotion,
    items,
    value = $bindable<BlessQualityResult>({}),
    locale = "en",
    labels,
    onchange,
    onsubmit,
    class: className = "",
    ...rest
  }: BlessQualityCheckProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessQualityCheck");
  const text = $derived<BlessQualityCheckLabels>({
    title: "Quality check",
    pass: "Pass",
    fail: "Fail",
    inLimits: "In limits",
    outLimits: "Out of limits",
    limits: (l: string, h: string) => `${l} – ${h}`,
    summary: (p: number, d: number, t: number) => `${p} passed, ${d - p} failed, ${t - d} to do`,
    ok: "The unit passes.",
    notOk: "The unit fails.",
    submit: "Save the check",
    ...(pack() as Partial<BlessQualityCheckLabels>),
    ...labels,
  });

  const uid = $props.id();
  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }));
  const done = $derived(items.filter((i) => state(i) !== undefined).length);
  const passed = $derived(items.filter((i) => state(i) === true).length);
  const complete = $derived(done === items.length);

  function state(i: BlessQualityItem): boolean | undefined {
    return checkPasses(i, value[i.id]);
  }

  function set(id: string, r: { pass?: boolean; value?: number }) {
    const next = { ...value, [id]: r };
    value = next;
    onchange?.(next);
  }

  function measured(i: BlessQualityItem): boolean {
    return i.min !== undefined || i.max !== undefined;
  }

  function range(i: BlessQualityItem): string {
    const low = i.min !== undefined ? num.format(i.min) : "…";
    const high = i.max !== undefined ? num.format(i.max) : "…";
    return `${text.limits(low, high)}${i.unit ? ` ${i.unit}` : ""}`;
  }

  function handleNumberChange(id: string, e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    set(id, { value: input.value === "" ? undefined : input.valueAsNumber });
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    onsubmit?.(value, passed === items.length);
  }
</script>

<form
  class={["bless-quality", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  onsubmit={handleSubmit}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-quality__summary" role="status">
    {text.summary(passed, done, items.length)}{#if complete}
      {" · "}<strong>{passed === items.length ? text.ok : text.notOk}</strong>{/if}
  </p>
  <ol class="bless-stagger bless-quality__list" role="list">
    {#each items as i (i.id)}
      {@const itemState = state(i)}
      <li
        class={[
          "bless-quality__item",
          itemState === true ? "is-pass" : itemState === false ? "is-fail" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div class="bless-quality__box">
          <span id={`${uid}-${i.id}`} class="bless-quality__label">{i.label}</span>
          {#if measured(i)}
            <span class="bless-quality__limits">{range(i)}</span>
            <input
              type="number"
              step="any"
              inputmode="decimal"
              value={value[i.id]?.value ?? ""}
              aria-labelledby={`${uid}-${i.id}`}
              aria-invalid={itemState === false || undefined}
              onchange={(e) => handleNumberChange(i.id, e)}
            />
            {#if itemState !== undefined}
              <span class="bless-quality__verdict">
                <span aria-hidden="true">{itemState ? "✓" : "✕"}</span>
                {itemState ? text.inLimits : text.outLimits}
              </span>
            {/if}
          {:else}
            <div class="bless-quality__toggle" role="radiogroup" aria-labelledby={`${uid}-${i.id}`}>
              <label class="is-pass">
                <input
                  type="radio"
                  name={`${uid}-${i.id}-r`}
                  checked={value[i.id]?.pass === true}
                  onchange={() => set(i.id, { pass: true })}
                /><span aria-hidden="true">✓</span>
                {text.pass}
              </label>
              <label class="is-fail">
                <input
                  type="radio"
                  name={`${uid}-${i.id}-r`}
                  checked={value[i.id]?.pass === false}
                  onchange={() => set(i.id, { pass: false })}
                /><span aria-hidden="true">✕</span>
                {text.fail}
              </label>
            </div>
          {/if}
        </div>
      </li>
    {/each}
  </ol>
  <BlessButton type="submit" disabled={!complete}>{text.submit}</BlessButton>
</form>
