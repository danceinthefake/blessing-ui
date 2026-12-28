<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessSeparatorProps extends BlessExpressionOptions {
    orientation?: "horizontal" | "vertical";
    /** purely visual (aria-hidden) vs semantic <hr> */
    decorative?: boolean;
    color?: "border" | "rule" | "accent";
    /** optional centered label */
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessSeparator.css";

  let {
    expression,
    expressionMotion,
    orientation = "horizontal",
    decorative = false,
    color = "border",
    label,
    class: className = "",
    ...rest
  }: BlessSeparatorProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));
</script>

{#if label}
  <div
    class={["bless-separator", "bless-separator--labelled", `bless-separator--${color}`, className]
      .filter(Boolean)
      .join(" ")}
    aria-hidden={decorative || undefined}
    {...rest}
    {...expressionFrame()}
  >
    <span class="bless-separator__label">{label}</span>
  </div>
{:else}
  <svelte:element
    this={orientation === "horizontal" && !decorative ? "hr" : "div"}
    class={[
      "bless-separator",
      `bless-separator--${orientation}`,
      `bless-separator--${color}`,
      className,
    ]
      .filter(Boolean)
      .join(" ")}
    role={decorative ? "none" : orientation === "vertical" ? "separator" : undefined}
    aria-orientation={!decorative && orientation === "vertical" ? "vertical" : undefined}
    aria-hidden={decorative || undefined}
    {...rest}
    {...expressionFrame()}
  ></svelte:element>
{/if}
