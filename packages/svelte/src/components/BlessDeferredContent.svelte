<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessDeferredContentProps extends BlessExpressionOptions {
    rootMargin?: string;
    minHeight?: string;
    onload?: () => void;
    children?: Snippet;
    placeholder?: Snippet;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  let {
    expression,
    expressionMotion,
    rootMargin = "200px",
    minHeight = "1px",
    onload,
    children,
    placeholder,
    class: className = "",
    style = "",
    ...rest
  }: BlessDeferredContentProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let el = $state<HTMLElement | undefined>(undefined);
  let loaded = $state(false);

  const mergedStyle = $derived(
    [loaded ? "" : `min-height:${minHeight}`, style].filter(Boolean).join("; ") || undefined,
  );

  $effect(() => {
    if (loaded || !el) return;
    if (typeof IntersectionObserver === "undefined") {
      loaded = true;
      onload?.();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          loaded = true;
          onload?.();
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  });
</script>

<div
  bind:this={el}
  class={["bless-deferred", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  {#if loaded}
    {@render children?.()}
  {:else}
    {@render placeholder?.()}
  {/if}
</div>
