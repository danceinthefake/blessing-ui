<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMarkerProps extends BlessExpressionOptions {
    /** status = centered pill, note = muted line, separator = labelled rule, border = bordered row */
    variant?: "status" | "note" | "separator" | "border";
    color?: "text" | "accent" | "danger" | "success" | "warning" | "info";
    /** shimmer (pending / streaming) */
    shimmer?: boolean;
    class?: string;
    icon?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessMarker.css";

  let {
    expression,
    expressionMotion,
    variant = "status",
    color = "text",
    shimmer = false,
    class: className = "",
    icon,
    children,
    ...rest
  }: BlessMarkerProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const classes = $derived(
    [
      "bless-marker",
      `bless-marker--${variant}`,
      `bless-marker--${color}`,
      shimmer ? "bless-marker--shimmer" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<div class={classes} role="note" {...rest} {...expressionFrame()}>
  <span class="bless-marker__content">
    {#if icon}
      <span class="bless-marker__icon" aria-hidden="true">{@render icon()}</span>
    {/if}
    {@render children?.()}
  </span>
</div>
