<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCrumb {
    label: string;
    href?: string;
  }

  export interface BlessBreadcrumbProps extends BlessExpressionOptions {
    items: BlessCrumb[];
    label?: string;
    separator?: string;
    class?: string;
    item?: Snippet<[{ item: BlessCrumb; last: boolean }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessBreadcrumb.css";

  let {
    expression,
    expressionMotion,
    items,
    label = "Breadcrumb",
    separator = "/",
    class: className = "",
    item: itemSlot,
    ...rest
  }: BlessBreadcrumbProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
</script>

<nav
  class={["bless-breadcrumb", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...appearance}
>
  <ol role="list" class="bless-breadcrumb__list">
    {#each items as crumb, i (i)}
      {@const last = i === items.length - 1}
      <li class="bless-breadcrumb__item">
        {#if itemSlot}
          {@render itemSlot({ item: crumb, last })}
        {:else if crumb.href && !last}
          {@const tag = link(crumb.href)}
          {#if typeof tag.is === "string"}
            <svelte:element this={tag.is} {...tag.attrs} class="bless-breadcrumb__link">
              {crumb.label}
            </svelte:element>
          {:else}
            {@const Tag = tag.is}
            <Tag {...tag.attrs} class="bless-breadcrumb__link">{crumb.label}</Tag>
          {/if}
        {:else}
          <span class="bless-breadcrumb__current" aria-current={last ? "page" : undefined}>
            {crumb.label}
          </span>
        {/if}
        {#if !last}
          <span class="bless-breadcrumb__sep" aria-hidden="true">{separator}</span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
