<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessStackProps extends BlessExpressionOptions {
    as?: string;
    direction?: "row" | "column";
    /** space token key */
    gap?: 1 | 2 | 3 | 4 | 6 | 8 | 12 | 16;
    align?: "start" | "center" | "end" | "stretch" | "baseline";
    justify?: "start" | "center" | "end" | "between" | "around";
    wrap?: boolean;
    class?: string;
    style?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessStack.css";

  let {
    expression,
    expressionMotion,
    as = "div",
    direction = "column",
    gap = 3,
    align = "stretch",
    justify = "start",
    wrap = false,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessStackProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  const map = {
    start: "flex-start",
    end: "flex-end",
    center: "center",
    stretch: "stretch",
    baseline: "baseline",
    between: "space-between",
    around: "space-around",
  } as const;

  const mergedStyle = $derived(
    [
      `flex-direction:${direction}`,
      `gap:var(--bless-space-${gap})`,
      `align-items:${map[align]}`,
      `justify-content:${map[justify]}`,
      wrap ? "flex-wrap:wrap" : "",
      style,
    ]
      .filter(Boolean)
      .join(";"),
  );
</script>

<svelte:element
  this={as}
  class={["bless-stack", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
</svelte:element>
