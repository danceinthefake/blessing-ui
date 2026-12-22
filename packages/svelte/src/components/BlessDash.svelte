<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export interface BlessDashProps extends HTMLAttributes<HTMLSpanElement>, BlessExpressionOptions {
    color?: "text" | "muted" | "accent";
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessDash.css";

  let {
    expression,
    expressionMotion,
    color = "text",
    class: className = "",
    ...rest
  }: BlessDashProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));
</script>

<span
  class={["bless-dash", `bless-dash--${color}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {" "}
</span>
