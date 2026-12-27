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
    onpointerdown?: (e: PointerEvent) => void;
    onclick?: (e: MouseEvent) => void;
    prefix?: Snippet;
    children?: Snippet;
    suffix?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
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
    onpointerdown,
    onclick,
    prefix,
    children,
    suffix,
    ...rest
  }: BlessButtonProps = $props();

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

  // A busy button can become a different action before the pointer lifts.
  // Each new press supersedes a cancelled press from the same input device.
  let blocked: Map<string, number> | undefined;
  let lastPressInactive = false;
  function handlePointerDown(e: PointerEvent) {
    lastPressInactive = inactive;
    if (inactive) (blocked ??= new Map()).set(e.pointerType, e.pointerId);
    else blocked?.delete(e.pointerType);
    onpointerdown?.call(e.currentTarget, e);
  }

  function handleClick(e: MouseEvent) {
    // Some browsers still dispatch clicks as MouseEvents. Keyboard clicks have zero detail.
    const held =
      e.detail > 0 &&
      (e instanceof PointerEvent && e.pointerType
        ? blocked?.get(e.pointerType) === e.pointerId
        : lastPressInactive);
    if (inactive || held) e.preventDefault();
    else onclick?.(e);
  }
</script>

<BlessSkew
  as={tag.is}
  {...tag.attrs}
  {...rest}
  {expression}
  {expressionMotion}
  color={skewColor}
  class={classes}
  type={href ? undefined : type}
  disabled={href ? undefined : disabled}
  aria-disabled={inactive || undefined}
  aria-busy={loading || undefined}
  tabindex={href && inactive ? -1 : undefined}
  onpointerdown={handlePointerDown}
  onclick={handleClick}
>
  {#if loading}
    <BlessSpinner size="sm" label="" />
  {:else if prefix}
    {@render prefix()}
  {/if}{@render children?.()}{@render suffix?.()}
</BlessSkew>
