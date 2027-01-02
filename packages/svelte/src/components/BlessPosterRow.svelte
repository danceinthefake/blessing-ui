<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPoster {
    id: string;
    title: string;
    image: string;
    href: string;
    meta?: string;
  }

  export interface BlessPosterRowLabels {
    previous: string;
    next: string;
  }

  export interface BlessPosterRowProps extends BlessExpressionOptions {
    title: string;
    items: BlessPoster[];
    shape?: "tall" | "wide" | "square";
    labels?: Partial<BlessPosterRowLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { scrollBehavior } from "../runes/useMedia.svelte";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPosterRow.css";

  let {
    expression,
    expressionMotion,
    title,
    items,
    shape = "tall",
    labels,
    class: className = "",
    ...rest
  }: BlessPosterRowProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPosterRow");
  const text = $derived<BlessPosterRowLabels>({
    previous: "Scroll back",
    next: "Scroll on",
    ...(pack() as Partial<BlessPosterRowLabels>),
    ...labels,
  });

  const uid = $props.id();
  let track = $state<HTMLElement | undefined>();
  let atStart = $state(false);
  let atEnd = $state(false);

  function measure() {
    const el = track;
    if (!el) return;
    const x = Math.abs(el.scrollLeft);
    atStart = x < 2;
    atEnd = x + el.clientWidth >= el.scrollWidth - 2;
  }

  function page(d: 1 | -1) {
    const el = track;
    if (!el || (d < 0 ? atStart : atEnd)) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    el.scrollBy({ left: d * rtl * el.clientWidth * 0.9, behavior: scrollBehavior() });
  }

  $effect(() => {
    measure();
    const el = track;
    if (typeof ResizeObserver !== "function" || !el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  });
</script>

<section
  class={["bless-posters", `is-${shape}`, className].filter(Boolean).join(" ")}
  aria-labelledby={`${uid}-title`}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-posters__head">
    <h3 id={`${uid}-title`} class="bless-posters__title">{title}</h3>
    <div class="bless-posters__nav">
      <button
        type="button"
        aria-label={text.previous}
        aria-disabled={atStart}
        onclick={() => page(-1)}
      >
        <span>‹</span>
      </button>
      <button type="button" aria-label={text.next} aria-disabled={atEnd} onclick={() => page(1)}>
        <span>›</span>
      </button>
    </div>
  </div>
  <ul bind:this={track} class="bless-stagger bless-posters__track" onscroll={measure}>
    {#each items as p (p.id)}
      <li class="bless-posters__item">
        <a class="bless-posters__link" href={p.href}>
          <span class="bless-posters__image"><img src={p.image} alt="" loading="lazy" /></span>
          <span class="bless-posters__name">{p.title}</span>
          {#if p.meta}<span class="bless-posters__meta">{p.meta}</span>{/if}
        </a>
      </li>
    {/each}
  </ul>
</section>
