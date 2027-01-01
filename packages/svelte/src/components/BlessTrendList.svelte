<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTrend {
    id: string;
    /** the topic or tag, for example "#homestudio" */
    topic: string;
    /** a short line above the topic, for example "Music · Trending" */
    category?: string;
    /** how many posts talk about it */
    posts?: number;
    href?: string;
  }

  export interface BlessTrendListLabels {
    title: string;
    posts: (count: string) => string;
  }

  export interface BlessTrendListProps extends BlessExpressionOptions {
    trends: BlessTrend[];
    locale?: string;
    labels?: Partial<BlessTrendListLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessTrendList.css";

  let {
    expression,
    expressionMotion,
    trends,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessTrendListProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTrendList");
  const text = $derived<BlessTrendListLabels>({
    title: "Trending now",
    posts: (n: string) => `${n} posts`,
    ...(pack() as Partial<BlessTrendListLabels>),
    ...labels,
  });

  const short = $derived(
    new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }),
  );
</script>

<section
  class={["bless-trends", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <h3 class="bless-trends__title">{text.title}</h3>
  <ol class="bless-stagger bless-trends__list" role="list">
    {#each trends as t, i (t.id)}
      <li class="bless-trends__item" class:bless-destination={t.href}>
        <span class="bless-trends__rank" aria-hidden="true">{i + 1}</span>
        <span class="bless-trends__body">
          {#if t.category}
            <span class="bless-trends__category">{t.category}</span>
          {/if}
          {#if t.href}
            <a class="bless-trends__topic" href={t.href}>{t.topic}</a>
          {:else}
            <strong class="bless-trends__topic">{t.topic}</strong>
          {/if}
          {#if t.posts !== undefined}
            <span class="bless-trends__posts">{text.posts(short.format(t.posts))}</span>
          {/if}
        </span>
      </li>
    {/each}
  </ol>
</section>
