<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessButton,
    BlessInput,
    BlessSearchResults,
    BlessSuggestions,
    BlessText,
  } from "blessing-ui";
  import { mockSearchApi } from "./api";
  import { useSearch } from "./useSearch.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const search = useSearch(mockSearchApi);
  const date = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
  const hits = $derived(
    search.result.results.map((d) => ({
      ...d,
      date: date.format(new Date(`${d.date}T00:00:00Z`)),
    })),
  );
</script>

<div class="search">
  <form
    class="search__form"
    role="search"
    onsubmit={(e) => {
      e.preventDefault();
      search.run();
    }}
  >
    <BlessText as="h1" size="lg" weight="light">Search help</BlessText>
    <div class="search__box">
      <BlessInput
        bind:value={search.draft}
        type="search"
        aria-label="Search the help center"
        placeholder="For example: invite"
        class="search__input"
      />
      <BlessButton type="submit">Search</BlessButton>
    </div>
  </form>
  {#if !search.query}
    <section class="search__popular" aria-labelledby="search-popular">
      <BlessText id="search-popular" as="h2" size="sm" weight="bold">Popular searches</BlessText>
      <BlessSuggestions items={search.popular} onselect={(q: string) => search.run(q)} />
    </section>
  {:else}
    <BlessSearchResults
      bind:selected={search.selected}
      bind:sort={search.sort}
      bind:page={search.page}
      query={search.query}
      results={hits}
      total={search.result.total}
      pageSize={search.pageSize}
      facets={search.result.facets}
      sorts={[
        { value: "relevance", label: "Best match" },
        { value: "newest", label: "Newest" },
      ]}
      suggestion={search.result.suggestion}
      class={search.loading ? "is-loading" : undefined}
      aria-busy={search.loading}
      locale="en-US"
      onsuggest={search.run}
    />
  {/if}
</div>

<style>
  .search {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .search__form,
  .search__popular {
    display: grid;
    gap: var(--bless-space-3);
  }
  .search__box {
    display: flex;
    gap: var(--bless-space-2);
    max-width: 36rem;
  }
  .search :global(.is-loading) {
    opacity: 0.6;
  }
  @media (max-width: 760px) {
    .search {
      padding-inline: var(--bless-space-4);
    }
  }
</style>
