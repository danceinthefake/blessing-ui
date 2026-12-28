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
    onpointerdowncapture?: (e: PointerEvent) => void;
    onclick?: (e: MouseEvent) => void;
    prefix?: Snippet;
    children?: Snippet;
    suffix?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { createPressGuard } from "../runes/press";
  import { useLink } from "../runes/useLink.svelte";
  import Plate from "../internal/Plate.svelte";
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/spin.css";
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
    onpointerdowncapture,
    onclick,
    prefix,
    children,
    suffix,
    ...rest
  }: BlessButtonProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));
  const link = useLink();
  const tag = $derived(link(href, undefined, "button", rest.download));
  const inactive = $derived(disabled || loading);
  const skewColor = $derived(variant === "solid" ? color : "none");
  const classes = $derived(
    [
      "bless-skew",
      `bless-skew--${skewColor}`,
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

  const press = createPressGuard();
  // Svelte skips delegated events on disabled ancestors of the pressed label.
  function capturePress(e: PointerEvent) {
    press.begin(e, inactive);
    onpointerdowncapture?.call(e.currentTarget, e);
  }

  function handleClick(e: MouseEvent) {
    if (inactive || press.blocked(e)) e.preventDefault();
    else onclick?.(e);
  }
</script>

<Plate
  {...tag.attrs}
  {...rest}
  as={tag.is}
  {...expressionFrame()}
  class={classes}
  type={href ? undefined : type}
  disabled={href ? undefined : disabled}
  aria-disabled={inactive || undefined}
  aria-busy={loading || undefined}
  tabindex={href && inactive ? -1 : undefined}
  onpointerdowncapture={capturePress}
  onclick={handleClick}
>
  {#if loading}
    <span class="bless-spinner bless-spinner--sm bless-spinner--current" aria-hidden="true"></span>
  {:else if prefix}
    {@render prefix()}
  {/if}{@render children?.()}{@render suffix?.()}
</Plate>
