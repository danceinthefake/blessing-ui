<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessRelatedArticle {
    id: string;
    title: string;
    href: string;
    image?: string;
    topic?: string;
    minutes?: number;
  }

  export interface BlessRelatedArticlesLabels {
    title: string;
    read: (minutes: number) => string;
  }

  export interface BlessRelatedArticlesProps extends BlessExpressionOptions {
    articles: BlessRelatedArticle[];
    level?: 2 | 3 | 4;
    labels?: Partial<BlessRelatedArticlesLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessRelatedArticles.css";

  let {
    expression,
    expressionMotion,
    articles,
    level = 2,
    labels,
    class: className = "",
    ...rest
  }: BlessRelatedArticlesProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessRelatedArticles");
  const text = $derived<BlessRelatedArticlesLabels>({
    title: "Read next",
    read: (m: number) => `${m} min read`,
    ...(pack() as Partial<BlessRelatedArticlesLabels>),
    ...labels,
  });

  const uid = $props.id();
  const tag = $derived(`h${level}`);
</script>

<section
  class={["bless-related", className].filter(Boolean).join(" ")}
  aria-labelledby={`${uid}-title`}
  {...rest}
  {...expressionFrame()}
>
  <svelte:element this={tag} id={`${uid}-title`} class="bless-related__title">
    {text.title}
  </svelte:element>
  <ul class="bless-stagger bless-related__list">
    {#each articles as a (a.id)}
      <li class="bless-related__item">
        <article class="bless-related__card">
          <div class="bless-related__media">
            {#if a.image}<img src={a.image} alt="" loading="lazy" />{/if}
          </div>
          <div class="bless-related__body">
            {#if a.topic}<span class="bless-related__topic">{a.topic}</span>{/if}
            <a class="bless-related__link" href={a.href}>{a.title}</a>
            {#if a.minutes}<span class="bless-related__time">{text.read(a.minutes)}</span>{/if}
          </div>
        </article>
      </li>
    {/each}
  </ul>
</section>
