<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessBackgroundProps extends BlessExpressionOptions {
    /** tile image; omit for a built-in hairline pattern */
    src?: string;
    /** vertical tile offset (number = px) */
    offset?: number | string;
    /** fixed = viewport (use at page level); absolute = fills positioned parent */
    mode?: "fixed" | "absolute";
    opacity?: number;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessBackground.css";

  let {
    expression,
    expressionMotion,
    src,
    offset = 0,
    mode = "absolute",
    opacity = 1,
    class: className = "",
    style = "",
    ...rest
  }: BlessBackgroundProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const mergedStyle = $derived.by(() => {
    const parts: string[] = [];
    if (src) parts.push(`background-image:url(${JSON.stringify(src)})`);
    parts.push(`background-position:center ${typeof offset === "number" ? `${offset}px` : offset}`);
    parts.push(`opacity:${opacity}`);
    if (style) parts.push(style);
    return parts.join(";");
  });
</script>

<div
  class={[
    "bless-background",
    `bless-background--${mode}`,
    !src ? "bless-background--pattern" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={mergedStyle}
  aria-hidden="true"
  {...rest}
  {...expressionFrame()}
></div>
