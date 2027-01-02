<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMarqueeLabels {
    play: string;
    pause: string;
  }

  export interface BlessMarqueeProps extends BlessExpressionOptions {
    /** px per second */
    speed?: number;
    /** run the other way (toward the start of the line) */
    reverse?: boolean;
    /** stop while the pointer is over it or focus is inside */
    pauseOnHover?: boolean;
    /** show the Pause button (needed when it moves for more than five seconds, WCAG 2.2.2) */
    controls?: boolean;
    label?: string;
    labels?: Partial<BlessMarqueeLabels>;
    /** true while paused by the button */
    paused?: boolean;
    onpausedchange?: (paused: boolean) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { reducedMotion } from "../runes/useMedia.svelte";
  import "@blessing-ui/core/styles/reveal.css";
  import "@blessing-ui/core/styles/components/BlessMarquee.css";

  let {
    expression,
    expressionMotion,
    speed = 40,
    reverse = false,
    pauseOnHover = true,
    controls = true,
    label = "Scrolling items",
    labels,
    paused = $bindable(false),
    onpausedchange,
    class: className = "",
    children,
    ...rest
  }: BlessMarqueeProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessMarquee");
  const text = $derived<BlessMarqueeLabels>({
    play: "Play",
    pause: "Pause",
    ...(pack() as Partial<BlessMarqueeLabels>),
    ...labels,
  });

  let root = $state<HTMLElement>();
  let run = $state<HTMLElement | undefined>();
  let seconds = $state(20);

  $effect(() => {
    const el = run;
    const spd = speed;
    const measure = () => {
      const w = el?.scrollWidth ?? 0;
      seconds = w && spd > 0 ? w / spd : 20;
    };
    measure();
    if (typeof ResizeObserver === "undefined" || !el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  });

  const classes = $derived(
    [
      "bless-marquee",
      paused ? "bless-marquee--paused" : "",
      pauseOnHover ? "bless-marquee--hover" : "",
      reverse ? "bless-marquee--reverse" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );

  // A browser does not scroll to a link that is partly in view. Show all of it.
  // A pointer press must not move the link, so only keyboard focus scrolls.
  function reveal(e: FocusEvent) {
    const item = e.target as HTMLElement;
    if (item.matches(":focus-visible"))
      item.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }

  // A focused link can scroll the clipped viewport. Put it back when focus leaves.
  function rewind(e: FocusEvent) {
    const viewport = e.currentTarget as HTMLElement;
    if (!viewport.contains(e.relatedTarget as Node | null)) viewport.scrollLeft = 0;
  }

  // Reduced motion hides the button, and the browser takes its focus away.
  // Give the focus to the group, so the reader keeps their place.
  function keepPlace() {
    if (!reducedMotion() || !root) return;
    root.tabIndex = -1;
    root.focus();
  }

  function togglePause() {
    paused = !paused;
    onpausedchange?.(paused);
  }
</script>

<div
  bind:this={root}
  class={classes}
  role="group"
  aria-roledescription="marquee"
  aria-label={label}
  style={`--bless-marquee-time: ${seconds}s`}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-marquee__viewport" onfocusin={reveal} onfocusout={rewind}>
    <div class="bless-marquee__track">
      <div bind:this={run} class="bless-marquee__run">{@render children?.()}</div>
      <div class="bless-marquee__run" aria-hidden="true" inert>{@render children?.()}</div>
    </div>
  </div>
  {#if controls}
    <button
      type="button"
      class="bless-hit bless-marquee__btn"
      onclick={togglePause}
      onblur={keepPlace}
    >
      {paused ? text.play : text.pause}
    </button>
  {/if}
</div>
