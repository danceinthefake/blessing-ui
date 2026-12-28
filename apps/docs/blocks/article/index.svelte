<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessArticleHeader,
    BlessFootnoteRef,
    BlessFootnotes,
    BlessPullQuote,
    BlessReadingProgress,
    BlessRelatedArticles,
    BlessShareBar,
    BlessText,
    BlessToc,
  } from "blessing-ui";
  import { mockArticleApi } from "./api";
  import { useArticle } from "./useArticle.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const URL = "https://tokosenja.example/journal/a-year-with-a-tea-garden";
  const articleApi = useArticle(mockArticleApi, "a-year-with-a-tea-garden");
</script>

<div class="art">
  <BlessReadingProgress position="fixed" minutes />
  {#if articleApi.article && articleApi.ready}
    <BlessArticleHeader
      title={articleApi.article.title}
      topic={articleApi.article.topic}
      topicHref="#"
      summary={articleApi.article.summary}
      author={{ name: articleApi.article.author }}
      date={articleApi.article.date}
      minutes={articleApi.readMinutes}
      locale="en-GB"
    /><BlessShareBar url={URL} title={articleApi.article.title} />
    <div class="art__body">
      <article class="art__text">
        {#each articleApi.ready.parts as p, i (i)}
          {#if p.type === "h2"}
            <h2 id={p.id}>{p.text}</h2>
          {:else if p.type === "h3"}
            <h3 id={p.id}>{p.text}</h3>
          {:else if p.type === "quote"}
            <BlessPullQuote text={p.text} speaker={p.speaker} />
          {:else if p.type === "p"}
            <p>
              {#each p.pieces as piece, j (j)}
                {#if typeof piece === "number"}
                  <BlessFootnoteRef n={piece} id="art-notes" />
                {:else}
                  {piece}
                {/if}
              {/each}
            </p>
          {/if}
        {/each}
        <BlessFootnotes id="art-notes" notes={articleApi.ready.notes} />
      </article>
      <aside class="art__aside">
        <BlessToc items={articleApi.ready.toc} label="In this article" />
      </aside>
    </div>
    <BlessRelatedArticles articles={articleApi.article.related} labels={{ title: "Read next" }} />
  {:else}
    <BlessText as="p" muted>Loading…</BlessText>
  {/if}
</div>

<style>
  .art {
    display: grid;
    gap: var(--bless-space-6);
    align-content: start;
    max-width: 64rem;
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  .art__body {
    display: grid;
    grid-template-columns: minmax(0, 42rem) minmax(10rem, 14rem);
    gap: var(--bless-space-8);
    align-items: start;
  }
  .art__text {
    font-family: var(--bless-font-sans);
    font-size: var(--bless-text-md);
    line-height: var(--bless-leading-normal);
    color: var(--bless-color-text);
  }
  .art__text h2,
  .art__text h3 {
    margin: var(--bless-space-8) 0 var(--bless-space-3);
    scroll-margin-top: var(--bless-space-8);
  }
  .art__text h2 {
    font-size: var(--bless-text-lg);
  }
  .art__text h3 {
    font-size: var(--bless-text-md);
    font-weight: var(--bless-font-weight-bold);
  }
  .art__text > p {
    margin: 0 0 var(--bless-space-4);
  }
  .art__aside {
    position: sticky;
    top: var(--bless-space-6);
  }
  @media (max-width: 760px) {
    .art {
      padding-inline: var(--bless-space-4);
    }
    .art__body {
      grid-template-columns: 1fr;
    }
    /* on a phone the contents come first, above the text */
    .art__aside {
      position: static;
      order: -1;
    }
  }
</style>
