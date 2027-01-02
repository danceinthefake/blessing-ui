<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessReviewSummaryLabels {
    average: (score: string) => string;
    reviews: (count: number) => string;
    level: (stars: number, count: number) => string;
  }

  export interface BlessReviewSummaryProps extends BlessExpressionOptions {
    /** the number of reviews with 5, 4, 3, 2, and 1 star, in that order */
    counts: number[];
    /** the bars are buttons that set `filter` */
    filterable?: boolean;
    /** the language of the numbers, for example `id` */
    locale?: string;
    /** the star level that filters the reviews, or none */
    filter?: number | undefined;
    onchange?: (filter: number | undefined) => void;
    labels?: Partial<BlessReviewSummaryLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessReviewSummary.css";

  let {
    expression,
    expressionMotion,
    counts,
    filterable = true,
    locale = "en",
    filter = $bindable<number | undefined>(undefined),
    onchange,
    labels,
    class: className = "",
    ...rest
  }: BlessReviewSummaryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessReviewSummary");
  const text = $derived<BlessReviewSummaryLabels>({
    average: (s: string) => `Average ${s} out of 5 stars`,
    reviews: (n: number) => `${n} ${n === 1 ? "review" : "reviews"}`,
    level: (s: number, n: number) =>
      `${s} ${s === 1 ? "star" : "stars"}: ${n} ${n === 1 ? "review" : "reviews"}`,
    ...(pack() as Partial<BlessReviewSummaryLabels>),
    ...labels,
  });

  const rows = $derived(
    [5, 4, 3, 2, 1].map((stars, i) => ({ stars, count: Math.max(0, counts[i] ?? 0) })),
  );
  const total = $derived(rows.reduce((n, r) => n + r.count, 0));
  const avg = $derived(total ? rows.reduce((n, r) => n + r.stars * r.count, 0) / total : 0);
  const one = $derived(
    new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
  );
  const countFmt = $derived(new Intl.NumberFormat(locale));

  function toggle(s: number) {
    const next = filter === s ? undefined : s;
    filter = next;
    onchange?.(next);
  }
</script>

{#snippet rowInner(r: { stars: number; count: number })}
  <span class="bless-reviews__level" aria-hidden="true">{r.stars} ★</span>
  <span class="bless-reviews__bar" aria-hidden="true">
    <span style={`inline-size:${total ? (r.count / total) * 100 : 0}%`}></span>
  </span>
  <span class="bless-reviews__count" aria-hidden="true">{countFmt.format(r.count)}</span>
  <span class="bless-sr">{text.level(r.stars, r.count)}</span>
{/snippet}

<div
  class={["bless-reviews", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-reviews__score">
    <strong class="bless-reviews__avg" aria-hidden="true">{one.format(avg)}</strong>
    <span
      class="bless-reviews__stars"
      role="img"
      aria-label={text.average(one.format(avg))}
      style={`--_fill:${Math.round(avg * 2000) / 100}%`}
    >
      <span aria-hidden="true">★★★★★</span>
    </span>
    <span class="bless-reviews__total">{text.reviews(total)}</span>
  </div>
  <ul class="bless-stagger bless-reviews__bars">
    {#each rows as r (r.stars)}
      <li>
        {#if filterable}
          <button
            type="button"
            class={[
              "bless-hit",
              "bless-reviews__row",
              filter === r.stars ? "is-on" : "",
              filter !== undefined && filter !== r.stars ? "is-off" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-pressed={filter === r.stars}
            onclick={() => toggle(r.stars)}
          >
            {@render rowInner(r)}
          </button>
        {:else}
          <div
            class={[
              "bless-reviews__row",
              filter === r.stars ? "is-on" : "",
              filter !== undefined && filter !== r.stars ? "is-off" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {@render rowInner(r)}
          </div>
        {/if}
      </li>
    {/each}
  </ul>
</div>
