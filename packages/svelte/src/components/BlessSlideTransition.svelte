<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { TransitionConfig } from "svelte/transition";

  export interface BlessSlideTransitionProps extends BlessExpressionOptions {
    /** ms; 0 or reduced motion shows and hides at once */
    duration?: number;
    appear?: boolean;
    children?: Snippet;
    class?: string;
    [key: string]: unknown;
  }

  /** Height transition; use with `in:blessSlide out:blessSlide` on conditional children inside this wrapper. */
  export function blessSlide(
    node: HTMLElement,
    params: { duration?: number } = {},
  ): TransitionConfig {
    const d = params.duration ?? 300;
    if (
      !d ||
      (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      return { duration: 0 };
    }
    let h = node.scrollHeight;
    return {
      duration: d,
      css: (t, u) => {
        h = node.scrollHeight || h;
        return `height: ${(u ? t : 1 - t) * h}px; overflow: hidden`;
      },
    };
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  let {
    expression,
    expressionMotion,
    duration: _duration = 300,
    appear: _appear = false,
    children,
    class: className = "",
    ...rest
  }: BlessSlideTransitionProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));
</script>

<div class={className} {...rest} {...expressionFrame()}>
  {@render children?.()}
</div>
