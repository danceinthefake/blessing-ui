<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessContainerProps extends BlessExpressionOptions {
    as?: string;
    size?: "sm" | "md" | "lg" | "full";
    padded?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessContainer.css";

  let {
    expression,
    expressionMotion,
    as = "div",
    size = "lg",
    padded = true,
    class: className = "",
    children,
    ...rest
  }: BlessContainerProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const classes = $derived(
    [
      "bless-container",
      `bless-container--${size}`,
      padded ? "bless-container--padded" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<svelte:element this={as} class={classes} {...rest} {...expressionFrame()}>
  {@render children?.()}
</svelte:element>
