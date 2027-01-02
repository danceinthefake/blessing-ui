<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessFacet } from "./BlessFacetFilter.svelte";

  export interface BlessSearchHit {
    id: string;
    title: string;
    href: string;
    snippet?: string;
    kind?: string;
    date?: string;
  }

  export interface BlessSearchResultsLabels {
    count: (shown: string, total: string, query: string) => string;
    none: (query: string) => string;
    tips: string;
    sort: string;
    didYouMean: string;
  }

  export interface BlessSearchResultsProps extends BlessExpressionOptions {
    query: string;
    /** the hits of this page only */
    results: BlessSearchHit[];
    /** the number of hits on all pages */
    total: number;
    pageSize?: number;
    facets?: BlessFacet[];
    sorts?: { value: string; label: string }[];
    /** a better spelling of the search, if your search engine has one */
    suggestion?: string;
    locale?: string;
    labels?: Partial<BlessSearchResultsLabels>;
    selected?: Record<string, string[]>;
    sort?: string;
    page?: number;
    onsuggest?: (query: string) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import { tick } from "svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessFacetFilter from "./BlessFacetFilter.svelte";
  import BlessPagination from "./BlessPagination.svelte";
  import BlessSearchResult from "./BlessSearchResult.svelte";
  import "@blessing-ui/core/styles/components/BlessSearchResults.css";

  let {
    expression,
    expressionMotion,
    query,
    results,
    total,
    pageSize = 10,
    facets = [],
    sorts = [],
    suggestion,
    locale = "en",
    labels,
    selected = $bindable<Record<string, string[]>>({}),
    sort = $bindable<string | undefined>(),
    page = $bindable(1),
    onsuggest,
    class: className = "",
    ...rest
  }: BlessSearchResultsProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSearchResults");
  const text = $derived<BlessSearchResultsLabels>({
    count: (s: string, t: string, q: string) => `${s} of ${t} results for “${q}”`,
    none: (q: string) => `No results for “${q}”.`,
    tips: "Check the spelling, use fewer words, or remove a filter.",
    sort: "Sort by",
    didYouMean: "Did you mean",
    ...(pack() as Partial<BlessSearchResultsLabels>),
    ...labels,
  });

  let count = $state<HTMLElement | undefined>();
  let list = $state<HTMLElement | undefined>();

  // a new page starts at its first result
  async function turned() {
    await tick();
    list?.focus();
  }

  function suggest(next: string) {
    // the button leaves with the old spelling, and the count reports the new search
    count?.focus();
    onsuggest?.(next);
  }

  const num = $derived(new Intl.NumberFormat(locale));
  const pages = $derived(Math.max(1, Math.ceil(total / pageSize)));
  const shown = $derived.by(() => {
    const a = (page - 1) * pageSize + 1;
    return `${num.format(a)}–${num.format(a + results.length - 1)}`;
  });
</script>

<div
  class={["bless-results", facets.length ? "has-facets" : "", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if facets.length}
    <BlessFacetFilter bind:value={selected} {facets} {locale} />
  {/if}
  <section class="bless-results__main" aria-label={query}>
    <div class="bless-results__bar">
      <p bind:this={count} class="bless-results__count" role="status" tabindex="-1">
        {total ? text.count(shown, num.format(total), query) : text.none(query)}
      </p>
      {#if sorts.length}
        <label class="bless-results__sort">
          {text.sort}
          <select bind:value={sort}>
            {#each sorts as s (s.value)}
              <option value={s.value}>{s.label}</option>
            {/each}
          </select>
        </label>
      {/if}
    </div>
    {#if suggestion}
      <p class="bless-results__suggest">
        {text.didYouMean}
        <button type="button" onclick={() => suggest(suggestion)}>{suggestion}</button>?
      </p>
    {/if}
    {#if !total}
      <p class="bless-results__tips">{text.tips}</p>
    {:else}
      <ol bind:this={list} class="bless-stagger bless-results__list" role="list" tabindex="-1">
        {#each results as r (r.id)}
          <li>
            <BlessSearchResult {...r} {query} />
          </li>
        {/each}
      </ol>
    {/if}
    {#if pages > 1}
      <BlessPagination bind:value={page} total={pages} onchange={turned} />
    {/if}
  </section>
</div>
