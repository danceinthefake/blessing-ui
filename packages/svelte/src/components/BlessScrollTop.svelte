<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessScrollTopProps extends BlessExpressionOptions {
    /** px scrolled before the button shows */
    threshold?: number;
    /** scroll container; default window */
    target?: HTMLElement | null;
    label?: string;
    position?: "bottom-end" | "bottom-start";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { fade } from "svelte/transition";
  import { reducedMotion, scrollBehavior } from "../runes/useMedia.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessScrollTop.css";

  let {
    expression,
    expressionMotion,
    threshold = 300,
    target = null,
    label = "Back to top",
    position = "bottom-end",
    class: className = "",
    children,
    ...rest
  }: BlessScrollTopProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  let visible = $state(false);

  function readTop() {
    if (target) return target.scrollTop;
    return typeof window !== "undefined" ? window.scrollY : 0;
  }

  function check() {
    visible = readTop() > threshold;
  }

  // the button hides once the page is back at the top, taking focus with it: move focus to the
  // top too, so Tab carries on from the start of the page (or the container)
  function go() {
    if (typeof window === "undefined") return;
    (target ?? window).scrollTo({ top: 0, behavior: scrollBehavior() });
    const start = target ?? document.body;
    if (!start.hasAttribute("tabindex")) start.setAttribute("tabindex", "-1");
    start.focus({ preventScroll: true });
  }

  $effect(() => {
    if (typeof window === "undefined") return;
    const scroller = target ?? window;
    scroller.addEventListener("scroll", check, { passive: true });
    check();
    return () => scroller.removeEventListener("scroll", check);
  });
</script>

{#if visible}
  <button
    type="button"
    class={["bless-scroll-top", `bless-scroll-top--${position}`, className]
      .filter(Boolean)
      .join(" ")}
    aria-label={label}
    onclick={go}
    transition:fade={{ duration: reducedMotion() ? 0 : 180 }}
    {...rest}
    {...expressionFrame()}
  >
    <span aria-hidden="true">
      {#if children}
        {@render children()}
      {:else}
        <BlessIcon name="arrow-up" size="sm" />
      {/if}
    </span>
  </button>
{/if}
