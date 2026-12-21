<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessComparePlan {
    key: string;
    label: string;
    /** a line under the name, for example the price */
    note?: string;
    /** stands out, for example the plan that most people take */
    highlight?: boolean;
  }

  export interface BlessCompareRow {
    label: string;
    /** a heading row that starts a group */
    group?: boolean;
    /** by plan key: `true` (yes), `false` (no), or a text such as "10 GB" */
    values?: Partial<Record<string, boolean | string>>;
  }

  export interface BlessComparisonTableLabels {
    feature: string;
    yes: string;
    no: string;
    title: string;
  }

  export interface BlessComparisonTableProps extends BlessExpressionOptions {
    plans: BlessComparePlan[];
    rows: BlessCompareRow[];
    /** names the table */
    label?: string;
    labels?: Partial<BlessComparisonTableLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessComparisonTable.css";

  let {
    expression,
    expressionMotion,
    plans,
    rows,
    label,
    labels,
    class: className = "",
    ...rest
  }: BlessComparisonTableProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessComparisonTable");
  const text = $derived<BlessComparisonTableLabels>({
    title: "Compare plans",
    feature: "Feature",
    yes: "Included",
    no: "Not included",
    ...(pack() as Partial<BlessComparisonTableLabels>),
    ...labels,
  });
</script>

<div
  class={["bless-cmptable", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="table"
>
  <table class="bless-cmptable__table">
    <caption class="bless-sr">{label ?? text.title}</caption>
    <thead>
      <tr>
        <th scope="col" class="bless-cmptable__feature">{text.feature}</th>
        {#each plans as p (p.key)}
          <th
            scope="col"
            class={["bless-cmptable__plan", p.highlight ? "is-highlight" : ""]
              .filter(Boolean)
              .join(" ")}
          >
            <span class="bless-cmptable__name">{p.label}</span>
            {#if p.note}
              <span class="bless-cmptable__note">{p.note}</span>
            {/if}
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each rows as r, i (i)}
        {#if r.group}
          <tr class="bless-cmptable__group">
            <th scope="colgroup" colspan={plans.length + 1}>{r.label}</th>
          </tr>
        {:else}
          <tr>
            <th scope="row" class="bless-cmptable__feature">{r.label}</th>
            {#each plans as p (p.key)}
              <td
                class={["bless-cmptable__cell", p.highlight ? "is-highlight" : ""]
                  .filter(Boolean)
                  .join(" ")}
              >
                {#if r.values?.[p.key] === true}
                  <svg
                    class="bless-cmptable__yes"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    aria-hidden="true"
                  >
                    <path d="M3 8.5 6.5 12 13 4.5" />
                  </svg>
                  <span class="bless-sr">{text.yes}</span>
                {:else if r.values?.[p.key] === false || r.values?.[p.key] === undefined}
                  <span class="bless-cmptable__no" aria-hidden="true">–</span>
                  <span class="bless-sr">{text.no}</span>
                {:else}
                  {r.values[p.key]}
                {/if}
              </td>
            {/each}
          </tr>
        {/if}
      {/each}
    </tbody>
  </table>
</div>
