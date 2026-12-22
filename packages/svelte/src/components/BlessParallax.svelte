<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessParallaxProps extends BlessExpressionOptions {
    src?: string;
    height?: string;
    /** 0 = fixed, 1 = scrolls with page */
    speed?: number;
    alt?: string;
    media?: Snippet;
    children?: Snippet;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessParallax.css";

  let {
    expression,
    expressionMotion,
    src,
    height = "320px",
    speed = 0.5,
    alt = "",
    media,
    children,
    class: className = "",
    style = "",
    ...rest
  }: BlessParallaxProps = $props();

  const expressionFrame = useExpressionFrame("layout", () => ({ expression, expressionMotion }));

  let root = $state<HTMLElement | undefined>();
  let y = $state(0);

  const mergedStyle = $derived(
    style ? `height:${height};--_y:${y}px;${style}` : `height:${height};--_y:${y}px`,
  );

  $effect(() => {
    if (typeof window === "undefined") return;
    let raf = 0;
    const currentSpeed = speed;

    function update() {
      const r = root?.getBoundingClientRect();
      if (!r) return;
      // offset relative to the viewport centre, scaled
      y = (r.top + r.height / 2 - window.innerHeight / 2) * (currentSpeed - 1) * -1;
    }

    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  });
</script>

<div
  bind:this={root}
  class={["bless-parallax", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-parallax__media">
    {#if media}
      {@render media()}
    {:else if src}
      <img {src} {alt} />
    {/if}
  </div>
  <div class="bless-parallax__content">
    {@render children?.()}
  </div>
</div>
