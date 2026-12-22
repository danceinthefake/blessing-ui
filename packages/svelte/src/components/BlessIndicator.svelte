<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessIndicatorProps extends BlessExpressionOptions {
    /** number -> count badge, true -> dot, falsy -> hidden */
    value?: number | boolean;
    max?: number;
    color?: "accent" | "danger" | "success" | "warning" | "info" | "text";
    position?: "top-end" | "top-start" | "bottom-end" | "bottom-start";
    /** wrapped element is inline (icon) vs block */
    inline?: boolean;
    label?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessIndicator.css";

  let {
    expression,
    expressionMotion,
    value,
    max = 99,
    color = "text",
    position = "top-end",
    inline = true,
    label,
    class: className = "",
    children,
    ...rest
  }: BlessIndicatorProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const text = $derived(typeof value === "number" ? (value > max ? `${max}+` : String(value)) : "");
  const show = $derived(value === true || (typeof value === "number" && value > 0));
</script>

<span
  class={["bless-indicator", !inline ? "bless-indicator--block" : "", className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {@render children?.()}
  {#if show}
    <span
      class={[
        "bless-indicator__badge",
        `bless-indicator__badge--${color}`,
        `bless-indicator__badge--${position}`,
        !text ? "bless-indicator__badge--dot" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <span class="bless-indicator__text">{text}</span>
    </span>
  {/if}
  <!-- the label is the text of an always-present status region, so a change is read in full
       ("4 unread", not "4") and one that appears from zero is not missed -->
  {#if label}
    <span class="bless-indicator__sr bless-sr" role="status">{show ? label : ""}</span>
  {/if}
</span>
