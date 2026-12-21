<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessBottomTab {
    label: string;
    value: string;
    icon?: string;
    href?: string;
    badge?: number | boolean;
    disabled?: boolean;
  }

  export interface BlessBottomTabsProps extends BlessExpressionOptions {
    items: BlessBottomTab[];
    value?: string;
    /** bar = full-width fixed bottom nav; dock = floating icon strip */
    variant?: "bar" | "dock";
    /** render in place instead of fixed to the viewport (docs / previews) */
    inline?: boolean;
    label?: string;
    labels?: Partial<{ badge: string }>;
    class?: string;
    onselect?: (item: BlessBottomTab, e: MouseEvent) => void;
    icon?: Snippet<[{ item: BlessBottomTab }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/navigation-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessBottomTabs.css";

  let {
    expression,
    expressionMotion,
    items,
    value = $bindable<string | undefined>(undefined),
    variant = "bar",
    inline = false,
    label = "Primary",
    labels,
    class: className = "",
    onselect,
    icon,
    ...rest
  }: BlessBottomTabsProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
  const pack = useLabelPack("BlessBottomTabs");

  const text = $derived({
    badge: "new",
    ...(pack() as Partial<{ badge: string }>),
    ...labels,
  });

  const navClasses = $derived(
    [
      "bless-bottom-tabs",
      `bless-bottom-tabs--${variant}`,
      inline ? "bless-bottom-tabs--inline" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );

  function badgeText(it: BlessBottomTab) {
    if (!it.badge) return "";
    return it.badge === true ? text.badge : `${it.badge} ${text.badge}`;
  }

  function handleClick(it: BlessBottomTab, e: MouseEvent) {
    if (it.disabled) {
      e.preventDefault();
      return;
    }
    value = it.value;
    onselect?.(it, e);
  }
</script>

{#snippet tabContent(it: BlessBottomTab)}
  <span class="bless-bottom-tabs__icon" aria-hidden="true">
    {#if icon}
      {@render icon({ item: it })}
    {:else}
      {it.icon}
    {/if}
  </span>
  {#if variant === "bar"}
    <span class="bless-bottom-tabs__label">{it.label}</span>
  {/if}
  {#if it.badge}
    <span class="bless-bottom-tabs__badge" aria-hidden="true">
      {it.badge === true ? "" : it.badge}
    </span>
  {/if}
  {#if it.badge && variant === "bar"}
    <span class="bless-bottom-tabs__sr bless-sr">{badgeText(it)}</span>
  {/if}
{/snippet}

<nav class={navClasses} aria-label={label} {...rest} {...appearance}>
  {#each items as it (it.value)}
    {@const tag = link(it.href, undefined, "button")}
    {@const itemClass = [
      "bless-bottom-tabs__item",
      value === it.value ? "bless-bottom-tabs__item--active" : "",
    ]
      .filter(Boolean)
      .join(" ")}
    {@const ariaLabel =
      variant === "dock" ? [it.label, badgeText(it)].filter(Boolean).join(", ") : undefined}
    {#if typeof tag.is !== "string"}
      {@const Tag = tag.is}
      <Tag
        {...tag.attrs}
        class={itemClass}
        aria-current={value === it.value ? "page" : undefined}
        aria-label={ariaLabel}
        title={variant === "dock" ? it.label : undefined}
        aria-disabled={it.disabled || undefined}
        onclick={(e: MouseEvent) => handleClick(it, e)}
      >
        {@render tabContent(it)}
      </Tag>
    {:else if tag.is === "a"}
      <a
        {...tag.attrs}
        class={itemClass}
        aria-current={value === it.value ? "page" : undefined}
        aria-label={ariaLabel}
        title={variant === "dock" ? it.label : undefined}
        aria-disabled={it.disabled || undefined}
        onclick={(e: MouseEvent) => handleClick(it, e)}
      >
        {@render tabContent(it)}
      </a>
    {:else}
      <button
        {...tag.attrs}
        type="button"
        class={itemClass}
        aria-current={value === it.value ? "page" : undefined}
        aria-label={ariaLabel}
        title={variant === "dock" ? it.label : undefined}
        disabled={it.disabled}
        aria-disabled={it.disabled || undefined}
        onclick={(e: MouseEvent) => handleClick(it, e)}
      >
        {@render tabContent(it)}
      </button>
    {/if}
  {/each}
</nav>
