<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessScrollAreaProps extends BlessExpressionOptions {
    axis?: "y" | "x" | "both";
    /** fade edges to hint overflow */
    fade?: boolean;
    height?: string;
    width?: string;
    /** names the area; it is focusable so the keyboard can scroll it, and a stop needs a name */
    label?: string;
    class?: string;
    style?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessScrollArea.css";

  let {
    expression,
    expressionMotion,
    axis = "y",
    fade = true,
    height,
    width,
    label,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessScrollAreaProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const classes = $derived(
    ["bless-scroll", `bless-scroll--${axis}`, fade ? "bless-scroll--fade" : "", className]
      .filter(Boolean)
      .join(" "),
  );

  const mergedStyle = $derived(
    [height ? `height:${height}` : "", width ? `width:${width}` : "", style]
      .filter(Boolean)
      .join(";") || undefined,
  );
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  class={classes}
  style={mergedStyle}
  tabindex="0"
  role={label ? "region" : undefined}
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</div>
