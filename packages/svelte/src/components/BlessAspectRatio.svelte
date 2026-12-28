<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessAspectRatioProps extends BlessExpressionOptions {
    /** `16 / 9` or `"16 / 9"` — anything `aspect-ratio` accepts */
    ratio?: number | string;
    /** how a bare img / video child fills the box (an iframe always fills it) */
    fit?: "cover" | "contain";
    class?: string;
    style?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessAspectRatio.css";

  let {
    expression,
    expressionMotion,
    ratio = 16 / 9,
    fit = "cover",
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessAspectRatioProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const mergedStyle = $derived(
    style ? `aspect-ratio:${String(ratio)};${style}` : `aspect-ratio:${String(ratio)}`,
  );
</script>

<div
  class={["bless-aspect", `bless-aspect--${fit}`, className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</div>
