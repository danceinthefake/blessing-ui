<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import { onMount, onDestroy, tick } from "svelte";

  import {
    BlessButton,
    BlessFaqSearch,
    BlessForm,
    BlessInput,
    BlessKnowledgeArticle,
    BlessSearchResults,
    BlessText,
  } from "blessing-ui";
  import { mockHelpApi } from "./api";
  import { facets, search, toHit, type Article, type BlessFaq } from "./domain";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  let articles = $state<Article[]>([]);
  let faq = $state<BlessFaq[]>([]);
  let draft = $state("");
  let query = $state("");
  let selected = $state<Record<string, string[]>>({});
  let page = $state(1);
  const pageSize = 4;

  // each article has its own link (#help-<id>), so Back and a shared link work
  let openId = $state("");
  const readHash = () =>
    (openId = location.hash.startsWith("#help-") ? location.hash.slice(6) : "");
  onMount(async () => {
    [articles, faq] = await Promise.all([mockHelpApi.articles(), mockHelpApi.faq()]);
    readHash();
    addEventListener("hashchange", readHash);
  });
  onDestroy(() => {
    if (typeof removeEventListener === "function") removeEventListener("hashchange", readHash);
  });
  const article = $derived(articles.find((a) => a.id === openId));
  // an opened article takes focus at its title, so a screen reader starts there
  let view = $state<HTMLElement>();
  let watchingArticle = false;
  $effect(() => {
    const a = article;
    if (!watchingArticle) return void (watchingArticle = true);
    tick().then(() => {
      const h = a && view?.querySelector<HTMLElement>("h1, h2");
      if (h) (h.setAttribute("tabindex", "-1"), h.focus());
    });
  });
  const back = () => (location.hash = "");

  const found = $derived(search(articles, query));
  const hits = $derived.by(() => {
    const k = selected.kind ?? [];
    return found.filter((a) => !k.length || k.includes(a.kind)).map(toHit);
  });
  const shown = $derived(hits.slice((page - 1) * pageSize, page * pageSize));
  let watchingFilters = false;
  $effect(() => {
    void query;
    void JSON.stringify(selected);
    if (!watchingFilters) return void (watchingFilters = true);
    page = 1;
  });

  function submit() {
    query = draft.trim();
    selected = {};
    if (openId) location.hash = "";
  }
  const related = (a: Article) =>
    a.related.flatMap((id) => {
      const r = articles.find((x) => x.id === id);
      return r ? [{ title: r.title, href: `#help-${r.id}` }] : [];
    });
</script>

<div class="help">
  <header class="help__head">
    <BlessText as="h2" size="xl" weight="light">How can we help?</BlessText>
    <BlessForm class="help__search" role="search" onsubmit={submit}>
      <BlessInput
        bind:value={draft}
        type="search"
        aria-label="Search the help center"
        placeholder="For example: saves, refund, black screen"
      />
      <BlessButton type="submit">Search</BlessButton>
    </BlessForm>
  </header>
  {#if article}
    <div bind:this={view}>
      <a
        href="#top"
        class="help__back"
        onclick={(e) => {
          e.preventDefault();
          back();
        }}
      >
        ← Back
      </a>
      <BlessKnowledgeArticle
        title={article.title}
        updated={article.updated}
        sections={article.sections}
        related={related(article)}
      />
    </div>
  {:else if query}
    <BlessSearchResults
      bind:selected
      bind:page
      {query}
      results={shown}
      total={hits.length}
      {pageSize}
      facets={facets(found)}
    />
  {:else}
    <section aria-labelledby="help-faq">
      <BlessText id="help-faq" as="h3" size="md" weight="bold">Common questions</BlessText>
      <BlessFaqSearch items={faq} labels={{ search: "Filter these questions" }} />
    </section>
  {/if}
</div>

<style>
  .help {
    display: grid;
    gap: var(--bless-space-6);
    padding: var(--bless-space-6);
    max-width: 1040px;
  }
  .help__head {
    display: grid;
    gap: var(--bless-space-3);
  }
  .help__head :global(h2.bless-text),
  .help :global(h3.bless-text) {
    margin: 0 0 var(--bless-space-2);
  }
  :global(.help__search) {
    display: flex;
    gap: var(--bless-space-2);
    align-items: end;
    max-width: 640px;
  }
  :global(.help__search) > :global(:first-child) {
    flex: 1;
  }
  .help__back {
    display: inline-block;
    margin-bottom: var(--bless-space-3);
    color: var(--bless-color-accent-text);
    font-size: var(--bless-text-sm);
  }
  @media (max-width: 700px) {
    .help {
      padding: var(--bless-space-4);
    }
  }
</style>
