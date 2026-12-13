<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessDeferredContentProps {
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
  let {
    rootMargin = "200px",
    minHeight = "1px",
    onload,
    children,
    placeholder,
    class: className = "",
    style = "",
    ...rest
  }: BlessDeferredContentProps = $props();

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
>
  {#if loaded}
    {@render children?.()}
  {:else}
    {@render placeholder?.()}
  {/if}
</div>
