<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessButtonGroupProps extends BlessExpressionOptions {
    orientation?: "horizontal" | "vertical";
    label?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessButtonGroup.css";

  let {
    expression,
    expressionMotion,
    orientation = "horizontal",
    label,
    class: className = "",
    children,
    ...rest
  }: BlessButtonGroupProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));
</script>

<div
  class={["bless-button-group", "bless-lean", `bless-button-group--${orientation}`, className]
    .filter(Boolean)
    .join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</div>
