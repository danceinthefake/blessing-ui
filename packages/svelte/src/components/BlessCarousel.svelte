<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCarouselLabels {
    prev: string;
    next: string;
    pause: string;
    dots: string;
  }

  export interface BlessCarouselProps extends BlessExpressionOptions {
    /** current slide index */
    value?: number;
    /** slides per view; fractional ok (1.2 = peek) */
    perView?: number;
    gap?: string;
    loop?: boolean;
    /** ms; 0 = off */
    autoplay?: number;
    dots?: boolean;
    arrows?: boolean;
    label?: string;
    labels?: Partial<BlessCarouselLabels>;
    class?: string;
    onchange?: (index: number) => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { logicalKey } from "@blessing-ui/core/utils/rtl";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { reducedMotion, scrollBehavior } from "../runes/useMedia.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessCarousel.css";

  let {
    expression,
    expressionMotion,
    value = $bindable(0),
    perView = 1,
    gap = "var(--bless-space-3)",
    loop = false,
    autoplay = 0,
    dots = true,
    arrows = true,
    label = "Carousel",
    labels,
    class: className = "",
    onchange,
    children,
    ...rest
  }: BlessCarouselProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessCarousel");
  const text = $derived<BlessCarouselLabels>({
    prev: "Previous slide",
    next: "Next slide",
    pause: "Pause slides",
    dots: "Slides",
    ...(pack() as Partial<BlessCarouselLabels>),
    ...labels,
  });

  let track: HTMLElement | undefined = $state();
  let count = $state(0);
  let counted = $state(false);
  // moving content needs a way to stop it (WCAG 2.2.2): hover, focus, and the pause button stop it
  let paused = $state(false);
  let timer: ReturnType<typeof setInterval> | undefined;
  let syncTimer: ReturnType<typeof setTimeout> | undefined;
  let syncing = false;

  const pages = $derived(Math.max(1, Math.ceil(count - perView + 1)));
  const canPrev = $derived(loop || value > 0);
  const canNext = $derived(loop || value < pages - 1);

  export function go(i: number, smooth = true) {
    const n = pages;
    const nextIndex = loop ? ((i % n) + n) % n : Math.max(0, Math.min(n - 1, i));
    const prevIndex = value;
    value = nextIndex;
    if (nextIndex !== prevIndex) onchange?.(nextIndex);
    syncing = true;
    clearTimeout(syncTimer);
    track?.scrollTo({
      left: readDir() * nextIndex * slideWidth(),
      behavior: smooth ? scrollBehavior() : "auto",
    });
    syncTimer = setTimeout(() => {
      syncing = false;
    }, 400);
  }

  export function next() {
    go(value + 1);
  }

  export function prev() {
    go(value - 1);
  }

  function slideWidth(): number {
    if (!track) return 0;
    const first = track.firstElementChild as HTMLElement | null;
    return first
      ? first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0")
      : track.clientWidth;
  }

  // in RTL the scroll origin is the inline start (right edge) and scrollLeft runs negative
  function readDir(): number {
    return track && getComputedStyle(track).direction === "rtl" ? -1 : 1;
  }

  function onScroll() {
    if (syncing || !track) return;
    const i = Math.round(Math.abs(track.scrollLeft) / (slideWidth() || 1));
    if (i !== value) {
      value = i;
      onchange?.(i);
    }
  }

  function updateCount() {
    count = track?.children.length ?? 0;
    counted = true;
  }

  function onKey(e: KeyboardEvent) {
    if (logicalKey(e) === "ArrowLeft") {
      e.preventDefault();
      go(value - 1);
      return;
    }
    if (logicalKey(e) === "ArrowRight") {
      e.preventDefault();
      go(value + 1);
    }
  }

  function stop() {
    clearInterval(timer);
    timer = undefined;
  }

  function play() {
    stop();
    if (autoplay > 0 && !paused && !reducedMotion()) {
      timer = setInterval(() => go(value + 1), autoplay);
    }
  }

  function togglePause() {
    paused = !paused;
    if (paused) stop();
    else play();
  }

  $effect(() => {
    const el = track;
    if (!el) return;
    updateCount();
    const ro = new ResizeObserver(() => go(value, false));
    ro.observe(el);
    const mo = new MutationObserver(updateCount);
    mo.observe(el, { childList: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
      clearTimeout(syncTimer);
    };
  });

  $effect(() => {
    void autoplay;
    play();
    return () => stop();
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  class={["bless-carousel", className].filter(Boolean).join(" ")}
  role="region"
  aria-label={label}
  aria-roledescription="carousel"
  onkeydown={onKey}
  onmouseenter={stop}
  onmouseleave={play}
  onfocusin={stop}
  onfocusout={play}
  {...rest}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    bind:this={track}
    class="bless-carousel__track"
    tabindex="0"
    style={`--_pv:${perView};--_gap:${gap}`}
    onscroll={onScroll}
  >
    {@render children?.()}
  </div>
  {#if arrows && count > perView}
    <button
      type="button"
      class="bless-carousel__arrow bless-carousel__arrow--prev"
      aria-label={text.prev}
      aria-disabled={!canPrev || undefined}
      onclick={() => canPrev && go(value - 1)}
    >
      <BlessIcon name="chevron-left" size="md" />
    </button>
    <button
      type="button"
      class="bless-carousel__arrow bless-carousel__arrow--next"
      aria-label={text.next}
      aria-disabled={!canNext || undefined}
      onclick={() => canNext && go(value + 1)}
    >
      <BlessIcon name="chevron-right" size="md" />
    </button>
  {/if}
  {#if dots && !counted}
    <!-- an unseen dot holds the place of the row until the carousel counts the slides -->
    <div class="bless-carousel__dots" style="visibility:hidden" aria-hidden="true">
      <span class="bless-carousel__dot"></span>
    </div>
  {:else if dots && pages > 1}
    <div class="bless-carousel__dots" role="group" aria-label={text.dots}>
      {#each Array.from({ length: pages }, (_, i) => i + 1) as p (p)}
        <button
          type="button"
          class={["bless-carousel__dot", p - 1 === value ? "bless-carousel__dot--active" : ""]
            .filter(Boolean)
            .join(" ")}
          aria-current={p - 1 === value || undefined}
          aria-label={`Slide ${p}`}
          onclick={() => go(p - 1)}
        ></button>
      {/each}
    </div>
  {/if}
  {#if autoplay > 0}
    <button
      type="button"
      class="bless-carousel__pause"
      aria-label={text.pause}
      aria-pressed={paused}
      onclick={togglePause}
    >
      <BlessIcon name={paused ? "play" : "pause"} size="xs" />
    </button>
  {/if}
  <!-- which slide is showing, read after a step; quiet while it turns by itself -->
  <span class="bless-carousel__sr bless-sr" aria-live={autoplay > 0 && !paused ? "off" : "polite"}>
    {label}: {value + 1} / {pages}
  </span>
</div>
