<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export interface BlessBadgeProps extends HTMLAttributes<HTMLSpanElement>, BlessExpressionOptions {
    color?: "badge" | "accent" | "danger" | "warning" | "success" | "info" | "text";
    /** shrink to 0.86 next to a nav item; off by default */
    scaled?: boolean;
    /** soft: tinted wash; solid: full fill; outline: 1px quiet role tag */
    variant?: "soft" | "solid" | "outline";
    children?: Snippet;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessBadge.css";

  let {
    expression,
    expressionMotion,
    color = "text",
    scaled = false,
    variant = "soft",
    class: className = "",
    children,
    ...rest
  }: BlessBadgeProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<span
  class={[
    "bless-badge",
    `bless-badge--${color}`,
    `bless-badge--${variant}`,
    scaled ? "bless-badge--scaled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <span class="bless-badge__inner">
    {#if children}
      {@render children()}
    {:else}
      NEW!
    {/if}
  </span>
</span>
