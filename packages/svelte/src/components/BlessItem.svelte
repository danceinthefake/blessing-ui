<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessItemProps extends BlessExpressionOptions {
    title?: string;
    description?: string;
    href?: string;
    button?: boolean;
    variant?: "plain" | "outline" | "surface";
    size?: "sm" | "md";
    class?: string;
    media?: Snippet;
    titleSlot?: Snippet;
    descriptionSlot?: Snippet;
    children?: Snippet;
    actions?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessItem.css";

  let {
    expression,
    expressionMotion,
    title,
    description,
    href,
    button = false,
    variant = "plain",
    size = "md",
    class: className = "",
    media,
    titleSlot,
    descriptionSlot,
    children,
    actions,
    ...rest
  }: BlessItemProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const link = useLink();
  const tag = $derived(link(href, undefined, button ? "button" : "div"));
  const classes = $derived(
    [
      "bless-item",
      `bless-item--${variant}`,
      `bless-item--${size}`,
      href || button ? "bless-item--link" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

{#if typeof tag.is === "string"}
  <svelte:element this={tag.is} {...tag.attrs} {...rest} class={classes} {...expressionFrame()}>
    {#if media}
      <span class="bless-item__media">{@render media()}</span>
    {/if}
    <span class="bless-item__body">
      <span class="bless-item__title">
        {#if titleSlot}
          {@render titleSlot()}
        {:else}
          {title}
        {/if}
      </span>
      {#if description || descriptionSlot}
        <span class="bless-item__desc">
          {#if descriptionSlot}
            {@render descriptionSlot()}
          {:else}
            {description}
          {/if}
        </span>
      {/if}
      {#if children}
        <span class="bless-item__content">{@render children()}</span>
      {/if}
    </span>
    {#if actions}
      <span class="bless-item__actions">{@render actions()}</span>
    {/if}
  </svelte:element>
{:else}
  {@const Tag = tag.is}
  <Tag {...tag.attrs} {...rest} class={classes} {...expressionFrame()}>
    {#if media}
      <span class="bless-item__media">{@render media()}</span>
    {/if}
    <span class="bless-item__body">
      <span class="bless-item__title">
        {#if titleSlot}
          {@render titleSlot()}
        {:else}
          {title}
        {/if}
      </span>
      {#if description || descriptionSlot}
        <span class="bless-item__desc">
          {#if descriptionSlot}
            {@render descriptionSlot()}
          {:else}
            {description}
          {/if}
        </span>
      {/if}
      {#if children}
        <span class="bless-item__content">{@render children()}</span>
      {/if}
    </span>
    {#if actions}
      <span class="bless-item__actions">{@render actions()}</span>
    {/if}
  </Tag>
{/if}
