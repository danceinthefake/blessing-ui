<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessArticleHeaderLabels {
    by: (name: string) => string;
    read: (minutes: number) => string;
    updated: (date: string) => string;
  }

  export interface BlessArticleHeaderProps extends BlessExpressionOptions {
    title: string;
    /** the topic above the title, for example "Gear" */
    topic?: string;
    topicHref?: string;
    /** one or two lines under the title */
    summary?: string;
    author?: { name: string; avatar?: string; href?: string };
    /** YYYY-MM-DD */
    date?: string;
    /** YYYY-MM-DD of the last change */
    updated?: string;
    /** minutes to read */
    minutes?: number;
    /** the heading level of the title */
    level?: 1 | 2 | 3;
    locale?: string;
    labels?: Partial<BlessArticleHeaderLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/reference.css";
  import "@blessing-ui/core/styles/components/BlessArticleHeader.css";

  let {
    expression,
    expressionMotion,
    title,
    topic,
    topicHref,
    summary,
    author,
    date,
    updated,
    minutes,
    level = 1,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessArticleHeaderProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessArticleHeader");
  const text = $derived<BlessArticleHeaderLabels>({
    by: (n: string) => `By ${n}`,
    read: (m: number) => `${m} min read`,
    updated: (d: string) => `Updated ${d}`,
    ...(pack() as Partial<BlessArticleHeaderLabels>),
    ...labels,
  });

  function day(iso: string) {
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${iso}T00:00:00Z`));
  }

  const heading = $derived(`h${level}`);
</script>

<header
  class={["bless-article", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if topic}
    <p class="bless-article__topic">
      {#if topicHref}
        <a class="bless-reference" href={topicHref}>{topic}</a>
      {:else}
        {topic}
      {/if}
    </p>
  {/if}
  <svelte:element this={heading} class="bless-article__title">{title}</svelte:element>
  {#if summary}
    <p class="bless-article__summary">{summary}</p>
  {/if}
  {#if author || date || minutes}
    <div class="bless-article__meta">
      {#if author}
        <BlessAvatar name={author.name} src={author.avatar} alt="" size="sm" />
      {/if}
      <span class="bless-article__lines">
        {#if author}
          <span class="bless-article__author">
            {#if author.href}
              <a class="bless-reference" href={author.href}>{text.by(author.name)}</a>
            {:else}
              {text.by(author.name)}
            {/if}
          </span>
        {/if}
        <span class="bless-article__when">
          {#if date}
            <time datetime={date}>{day(date)}</time>
          {/if}
          {#if date && minutes}
            {" "}·{" "}
          {/if}
          {#if minutes}
            {text.read(minutes)}
          {/if}
          {#if updated}
            {" "}· <time datetime={updated}>{text.updated(day(updated))}</time>
          {/if}
        </span>
      </span>
    </div>
  {/if}
</header>
