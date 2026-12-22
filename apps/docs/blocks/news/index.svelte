<script lang="ts">
  import { provideExpression, type BlessExpressionOptions } from "blessing-ui";
  import {
    BlessButton,
    BlessEmpty,
    BlessList,
    BlessListItem,
    BlessSection,
    BlessSkeleton,
    BlessTabs,
  } from "blessing-ui";
  import { fmtDate, isNew } from "./domain";
  import { useNews } from "./useNews.svelte";

  let { expression, expressionMotion }: BlessExpressionOptions = $props();
  provideExpression(() => ({ expression, expressionMotion }));

  const news = useNews();
  const tabs = [
    // written as words: the tabs set them in capitals, and "ALL" typed in capitals can be spelled out
    { value: "all", label: "All" },
    { value: "news", label: "News" },
    { value: "event", label: "Event" },
    { value: "goods", label: "Goods" },
    { value: "onair", label: "On air" },
  ];
</script>

<BlessSection title="News" class="news">
  <!-- the list lives in the active tab's panel, so the tabs control what they filter --><BlessTabs
    bind:value={news.filter}
    {tabs}
    label="News category"
    class="news__tabs"
  >
    {#snippet children({ active })}
      {#if active}
        {#if news.loading}
          <BlessSkeleton lines={4} height="14px" />
        {:else if !news.visible.length}
          <BlessEmpty variant="plain" title="Nothing in this category yet" />
        {:else}
          <BlessList>
            {#each news.visible as n (n.id)}
              <BlessListItem meta={fmtDate(n.date)} badge={isNew(n.date)} href={n.href}>
                {n.title}
              </BlessListItem>
            {/each}
          </BlessList>
        {/if}
      {/if}
    {/snippet}
  </BlessTabs>
  <div class="news__more"><BlessButton href="#">More</BlessButton></div>
</BlessSection>

<style>
  :global(.news) {
    padding: var(--bless-space-8) var(--bless-space-6);
  }
  :global(.news__tabs) {
    margin-bottom: var(--bless-space-4);
  }
  .news__more {
    margin-top: var(--bless-space-6);
    text-align: end;
  }
</style>
