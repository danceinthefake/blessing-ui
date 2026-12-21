<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessListItemProps extends BlessExpressionOptions {
    /** leading meta, e.g. date */
    meta?: string | Snippet;
    /** badge text; true = NEW! */
    badge?: boolean | string;
    /** badge color token */
    badgeColor?: "badge" | "accent" | "danger" | "warning" | "success" | "info" | "text";
    href?: string;
    class?: string;
    children?: Snippet;
    suffix?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import BlessBadge from "./BlessBadge.svelte";
  import BlessDash from "./BlessDash.svelte";
  import "@blessing-ui/core/styles/components/BlessListItem.css";

  let {
    expression,
    expressionMotion,
    meta,
    badge,
    badgeColor = "text",
    href,
    class: className = "",
    children,
    suffix,
    ...rest
  }: BlessListItemProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
  const tag = $derived(link(href, undefined, "div"));
  const rowClasses = $derived(
    ["bless-list-item__row", href ? "bless-list-item__row--link" : ""].filter(Boolean).join(" "),
  );
</script>

{#snippet rowContent()}
  {#if meta || badge}
    <span class="bless-list-item__meta">
      {#if typeof meta === "function"}
        {@render meta()}
      {:else if meta}
        {meta}
      {/if}<BlessDash />{#if badge}
        <BlessBadge color={badgeColor} scaled>{badge === true ? "NEW!" : badge}</BlessBadge>
      {/if}
    </span>
  {/if}
  <span class="bless-list-item__title">{@render children?.()}</span>
  {#if suffix}
    <span class="bless-list-item__suffix">{@render suffix()}</span>
  {/if}
{/snippet}

<li
  class={["bless-list-item", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="list"
>
  {#if typeof tag.is === "string"}
    <svelte:element this={tag.is} {...tag.attrs} class={rowClasses}>
      {@render rowContent()}
    </svelte:element>
  {:else}
    {@const Tag = tag.is}
    <Tag {...tag.attrs} class={rowClasses}>
      {@render rowContent()}
    </Tag>
  {/if}
</li>
