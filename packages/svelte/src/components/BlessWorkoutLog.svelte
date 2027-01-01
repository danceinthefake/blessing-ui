<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWorkoutSet {
    weight: number;
    reps: number;
    done?: boolean;
  }

  export interface BlessWorkoutLogLabels {
    set: string;
    last: string;
    weight: string;
    reps: string;
    done: string;
    add: string;
    remove: (n: number) => string;
    volume: (total: string) => string;
    field: (what: string, n: number) => string;
  }

  export interface BlessWorkoutLogProps extends BlessExpressionOptions {
    exercise: string;
    /** the sets of the last session, for each row */
    previous?: { weight: number; reps: number }[];
    /** the unit of the weight */
    unit?: string;
    locale?: string;
    labels?: Partial<BlessWorkoutLogLabels>;
    value?: BlessWorkoutSet[];
    onchange?: (value: BlessWorkoutSet[]) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/check-target.css";
  import "@blessing-ui/core/styles/components/BlessWorkoutLog.css";

  let {
    expression,
    expressionMotion,
    exercise,
    previous = [],
    unit = "kg",
    locale = "en",
    labels,
    value = $bindable<BlessWorkoutSet[]>([]),
    onchange,
    class: className = "",
    ...rest
  }: BlessWorkoutLogProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessWorkoutLog");
  const text = $derived<BlessWorkoutLogLabels>({
    set: "Set",
    last: "Last time",
    weight: "Weight",
    reps: "Reps",
    done: "Done",
    add: "Add a set",
    remove: (n: number) => `Remove set ${n}`,
    volume: (t: string) => `Volume ${t}`,
    field: (w: string, n: number) => `${w}, set ${n}`,
    ...(pack() as Partial<BlessWorkoutLogLabels>),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }));
  /** weight × reps of the done sets */
  const volume = $derived(value.filter((s) => s.done).reduce((n, s) => n + s.weight * s.reps, 0));

  function patch(i: number, p: Partial<BlessWorkoutSet>) {
    const next = value.map((s, k) => (k === i ? { ...s, ...p } : s));
    value = next;
    onchange?.(next);
  }

  // a new set copies the last one, which is what people do most of the time
  function add() {
    const last = value.at(-1) ?? previous[value.length] ?? { weight: 0, reps: 0 };
    const next = [...value, { weight: last.weight, reps: last.reps, done: false }];
    value = next;
    onchange?.(next);
  }

  function remove(i: number) {
    const next = value.filter((_, k) => k !== i);
    value = next;
    onchange?.(next);
  }

  function readNumber(e: Event): number {
    return Math.max(0, (e.currentTarget as HTMLInputElement).valueAsNumber || 0);
  }
</script>

<section
  class={["bless-workout", className].filter(Boolean).join(" ")}
  aria-label={exercise}
  {...rest}
  {...expressionFrame()}
>
  <h3 class="bless-workout__name">{exercise}</h3>
  <div class="bless-workout__scroll">
    <table class="bless-workout__table">
      <thead>
        <tr>
          <th scope="col">{text.set}</th>
          <th scope="col">{text.last}</th>
          <th scope="col">{text.weight} ({unit})</th>
          <th scope="col">{text.reps}</th>
          <th scope="col">{text.done}</th>
          <td></td>
        </tr>
      </thead>
      <tbody class="bless-stagger">
        {#each value as s, i (i)}
          {@const prev = previous[i]}
          <tr class={s.done ? "is-done" : undefined}>
            <th scope="row">{i + 1}</th>
            <td class="bless-workout__last">
              {prev ? `${num.format(prev.weight)} × ${num.format(prev.reps)}` : "–"}
            </td>
            <td>
              <input
                type="number"
                inputmode="decimal"
                min="0"
                step="0.5"
                value={s.weight}
                aria-label={text.field(text.weight, i + 1)}
                onchange={(e) => patch(i, { weight: readNumber(e) })}
              />
            </td>
            <td>
              <input
                type="number"
                inputmode="numeric"
                min="0"
                step="1"
                value={s.reps}
                aria-label={text.field(text.reps, i + 1)}
                onchange={(e) => patch(i, { reps: readNumber(e) })}
              />
            </td>
            <td>
              <label class="bless-check-target">
                <input
                  type="checkbox"
                  class="bless-workout__check"
                  checked={!!s.done}
                  aria-label={text.field(text.done, i + 1)}
                  onchange={(e) => patch(i, { done: e.currentTarget.checked })}
                />
              </label>
            </td>
            <td>
              <button
                type="button"
                class="bless-workout__remove"
                aria-label={text.remove(i + 1)}
                title={text.remove(i + 1)}
                onclick={() => remove(i)}
              >
                ✕
              </button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  <div class="bless-workout__foot">
    <button type="button" class="bless-workout__add" onclick={add}>+ {text.add}</button>
    <span class="bless-workout__volume">{text.volume(`${num.format(volume)} ${unit}`)}</span>
  </div>
</section>
