<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPageNavItem {
    label: string;
    href: string;
    kicker?: string;
    code?: string;
  }

  export interface BlessPageNavLabels {
    nav: string;
    previous: string;
    next: string;
  }

  export interface BlessPageNavProps extends BlessExpressionOptions {
    prev?: BlessPageNavItem;
    next?: BlessPageNavItem;
    labels?: Partial<BlessPageNavLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/components/BlessPageNav.css";

  let {
    expression,
    expressionMotion,
    prev,
    next,
    labels = {},
    class: className = "",
    ...rest
  }: BlessPageNavProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
  const navLabel = $derived(labels.nav ?? "Page navigation");
  const prevLabel = $derived(labels.previous ?? "Previous");
  const nextLabel = $derived(labels.next ?? "Next");
</script>

{#if prev || next}
  <nav
    class={["bless-pagenav", className].filter(Boolean).join(" ")}
    aria-label={navLabel}
    {...rest}
    {...appearance}
  >
    {#if prev}
      {@const tag = link(prev.href)}
      {#if typeof tag.is === "string"}
        <svelte:element
          this={tag.is}
          {...tag.attrs}
          class="bless-pagenav__link bless-pagenav__link--prev"
        >
          <span class="bless-pagenav__kicker">
            <span aria-hidden="true">←</span>
            <span>{prev.kicker ?? prevLabel}</span>
            {#if prev.code}<span class="bless-pagenav__code"><span>{prev.code}</span></span>{/if}
          </span>
          <span class="bless-pagenav__title">{prev.label}</span>
        </svelte:element>
      {:else}
        {@const Tag = tag.is}
        <Tag {...tag.attrs} class="bless-pagenav__link bless-pagenav__link--prev">
          <span class="bless-pagenav__kicker">
            <span aria-hidden="true">←</span>
            <span>{prev.kicker ?? prevLabel}</span>
            {#if prev.code}<span class="bless-pagenav__code"><span>{prev.code}</span></span>{/if}
          </span>
          <span class="bless-pagenav__title">{prev.label}</span>
        </Tag>
      {/if}
    {:else}
      <span class="bless-pagenav__spacer" aria-hidden="true"></span>
    {/if}

    {#if next}
      {@const tag = link(next.href)}
      {#if typeof tag.is === "string"}
        <svelte:element
          this={tag.is}
          {...tag.attrs}
          class="bless-pagenav__link bless-pagenav__link--next"
        >
          <span class="bless-pagenav__kicker">
            {#if next.code}<span class="bless-pagenav__code"><span>{next.code}</span></span>{/if}
            <span>{next.kicker ?? nextLabel}</span>
            <span aria-hidden="true">→</span>
          </span>
          <span class="bless-pagenav__title">{next.label}</span>
        </svelte:element>
      {:else}
        {@const Tag = tag.is}
        <Tag {...tag.attrs} class="bless-pagenav__link bless-pagenav__link--next">
          <span class="bless-pagenav__kicker">
            {#if next.code}<span class="bless-pagenav__code"><span>{next.code}</span></span>{/if}
            <span>{next.kicker ?? nextLabel}</span>
            <span aria-hidden="true">→</span>
          </span>
          <span class="bless-pagenav__title">{next.label}</span>
        </Tag>
      {/if}
    {/if}
  </nav>
{/if}
