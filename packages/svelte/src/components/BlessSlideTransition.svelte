<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { TransitionConfig } from "svelte/transition";

  export interface BlessSlideTransitionProps {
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
    if (!d || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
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
  let {
    duration: _duration = 300,
    appear: _appear = false,
    children,
    class: className = "",
    ...rest
  }: BlessSlideTransitionProps = $props();
</script>

<div class={className} {...rest}>
  {@render children?.()}
</div>