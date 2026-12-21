<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessTimelineItem {
    title: string;
    /** shown as written ("2015.01") */
    time?: string;
    /** machine-readable form of `time` ("2015-01"), for the <time> element */
    datetime?: string;
    description?: string;
    color?: "text" | "accent" | "danger" | "success" | "warning" | "info";
  }

  export interface BlessTimelineProps extends BlessExpressionOptions {
    items: BlessTimelineItem[];
    label?: string;
    class?: string;
    dot?: Snippet<[{ item: BlessTimelineItem; index: number }]>;
    children?: Snippet<[{ item: BlessTimelineItem; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import "@blessing-ui/core/styles/components/BlessTimeline.css";

  let {
    expression,
    expressionMotion,
    items,
    label = "Timeline",
    class: className = "",
    dot,
    children,
    ...rest
  }: BlessTimelineProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));
</script>

<ol
  role="list"
  class={["bless-stagger", "bless-timeline", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...appearance}
  data-bless-view="list"
>
  {#each items as it, i (i)}
    <li class={`bless-timeline__item bless-timeline__item--${it.color ?? "text"}`}>
      <span class="bless-timeline__dot" aria-hidden="true">
        {#if dot}
          {@render dot({ item: it, index: i })}
        {/if}
      </span>
      <div class="bless-timeline__body">
        {#if children}
          {@render children({ item: it, index: i })}
        {:else}
          {#if it.time}
            <time class="bless-timeline__time" datetime={it.datetime}>{it.time}</time>
          {/if}
          <span class="bless-timeline__title">{it.title}</span>
          {#if it.description}
            <p class="bless-timeline__desc">{it.description}</p>
          {/if}
        {/if}
      </div>
    </li>
  {/each}
</ol>
