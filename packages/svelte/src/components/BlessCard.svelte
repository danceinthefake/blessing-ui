<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCardProps extends BlessExpressionOptions {
    as?: string;
    /** skewed header label or custom snippet */
    label?: string | Snippet;
    labelColor?: "text" | "accent" | "danger" | "surface";
    surface?: "bg" | "surface";
    bordered?: boolean;
    /** whole card is a link */
    href?: string;
    class?: string;
    media?: Snippet;
    children?: Snippet;
    footer?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import BlessSkew from "./BlessSkew.svelte";
  import "@blessing-ui/core/styles/components/BlessCard.css";

  let {
    expression,
    expressionMotion,
    as = "div",
    label,
    labelColor = "text",
    surface = "surface",
    bordered = false,
    href,
    class: className = "",
    media,
    children,
    footer,
    ...rest
  }: BlessCardProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
  const tag = $derived(link(href, undefined, as, rest.download));
  const classes = $derived(
    [
      "bless-card",
      `bless-card--${surface}`,
      bordered ? "bless-card--bordered" : "",
      href ? "bless-card--link" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

{#snippet cardContent()}
  {#if label}
    <BlessSkew color={labelColor} class="bless-card__label">
      {#if typeof label === "function"}
        {@render label()}
      {:else}
        {label}
      {/if}
    </BlessSkew>
  {/if}
  {#if media}
    <div class="bless-card__media">{@render media()}</div>
  {/if}
  <div class="bless-card__body">{@render children?.()}</div>
  {#if footer}
    <div class="bless-card__footer">{@render footer()}</div>
  {/if}
{/snippet}

{#if typeof tag.is === "string"}
  <svelte:element this={tag.is} {...tag.attrs} class={classes} {...rest} {...appearance}>
    {@render cardContent()}
  </svelte:element>
{:else}
  {@const Tag = tag.is}
  <Tag {...tag.attrs} class={classes} {...rest} {...appearance}>
    {@render cardContent()}
  </Tag>
{/if}
