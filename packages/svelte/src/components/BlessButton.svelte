<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessButtonProps extends BlessExpressionOptions {
    variant?: "solid" | "outline" | "ghost";
    color?: "text" | "accent" | "danger";
    size?: "sm" | "md" | "lg";
    /** renders <a> when set */
    href?: string;
    disabled?: boolean;
    loading?: boolean;
    type?: "button" | "submit" | "reset";
    /** full width of its container */
    block?: boolean;
    /** icon-only: equal padding all round */
    icon?: boolean;
    class?: string;
    onclick?: (e: MouseEvent) => void;
    prefix?: Snippet;
    children?: Snippet;
    suffix?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import { useLink } from "../runes/useLink.svelte";
  import BlessSkew from "./BlessSkew.svelte";
  import BlessSpinner from "./BlessSpinner.svelte";
  import "@blessing-ui/core/styles/components/BlessButton.css";

  let {
    expression,
    expressionMotion,
    variant = "solid",
    color = "text",
    size = "md",
    href,
    disabled = false,
    loading = false,
    type = "button",
    block = false,
    icon = false,
    class: className = "",
    onclick,
    prefix,
    children,
    suffix,
    ...rest
  }: BlessButtonProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const link = useLink();
  const tag = $derived(link(href, undefined, "button", rest.download));
  const inactive = $derived(disabled || loading);
  const skewColor = $derived(variant === "solid" ? color : "none");
  const classes = $derived(
    [
      "bless-button",
      `bless-button--${variant}`,
      `bless-button--${color}`,
      `bless-button--${size}`,
      loading ? "bless-button--loading" : "",
      block ? "bless-button--block" : "",
      icon ? "bless-button--icon" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );

  function handleClick(e: MouseEvent) {
    if (inactive) e.preventDefault();
    else onclick?.(e);
  }
</script>

<BlessSkew
  as={tag.is}
  {...tag.attrs}
  {...rest}
  {...appearance}
  color={skewColor}
  class={classes}
  type={href ? undefined : type}
  disabled={href ? undefined : disabled}
  aria-disabled={inactive || undefined}
  aria-busy={loading || undefined}
  tabindex={href && inactive ? -1 : undefined}
  onclick={handleClick}
>
  {#if loading}
    <BlessSpinner size="sm" label="" />
  {:else if prefix}
    {@render prefix()}
  {/if}{@render children?.()}{@render suffix?.()}
</BlessSkew>
