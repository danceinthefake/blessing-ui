<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWatermarkProps extends BlessExpressionOptions {
    text: string;
    position?: "top-end" | "top-start" | "bottom-end" | "bottom-start";
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessWatermark.css";

  let {
    expression,
    expressionMotion,
    text,
    position = "top-end",
    class: className = "",
    ...rest
  }: BlessWatermarkProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));
</script>

<span
  class={["bless-watermark", `bless-watermark--${position}`, className].filter(Boolean).join(" ")}
  aria-hidden="true"
  {...rest}
  {...expressionFrame()}
>
  {text}
</span>
