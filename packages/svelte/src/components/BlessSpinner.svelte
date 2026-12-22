<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export interface BlessSpinnerProps
    extends HTMLAttributes<HTMLSpanElement>, BlessExpressionOptions {
    size?: "sm" | "md" | "lg";
    color?: "text" | "accent" | "current";
    /** screen-reader text (role=status); "" when a parent already announces */
    label?: string;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessSpinner.css";

  let {
    expression,
    expressionMotion,
    size = "md",
    color = "current",
    label = "Loading",
    class: className = "",
    ...rest
  }: BlessSpinnerProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));
</script>

<span
  class={["bless-spinner", `bless-spinner--${size}`, `bless-spinner--${color}`, className]
    .filter(Boolean)
    .join(" ")}
  role={label ? "status" : undefined}
  aria-label={label || undefined}
  aria-hidden={label ? undefined : "true"}
  {...rest}
  {...expressionFrame()}
></span>
