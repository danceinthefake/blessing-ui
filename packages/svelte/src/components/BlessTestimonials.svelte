<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessTestimonial {
    quote: string;
    name: string;
    role?: string;
    avatar?: string;
    rating?: number;
  }

  export interface BlessTestimonialsProps extends BlessExpressionOptions {
    items: BlessTestimonial[];
    layout?: "grid" | "single";
    labels?: Partial<{
      title: string;
      prev: string;
      next: string;
      position: (n: number, total: number) => string;
      rating: (stars: number) => string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessAvatar from "./BlessAvatar.svelte";
  import "@blessing-ui/core/styles/components/BlessTestimonials.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    items,
    layout = "grid",
    labels,
    class: className = "",
    ...rest
  }: BlessTestimonialsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessTestimonials");
  const text = $derived({
    title: "What people say",
    prev: "Previous quote",
    next: "Next quote",
    position: (n: number, t: number) => `${n} of ${t}`,
    rating: (s: number) => `${s} out of 5 stars`,
    ...(pack() as Partial<Record<string, unknown>>),
    ...labels,
  });

  let at = $state(0);
  const shown = $derived(layout === "single" ? items.slice(at, at + 1) : items);

  function step(d: number) {
    at = (at + d + items.length) % items.length;
  }
</script>

<section
  class={["bless-quotes", `bless-quotes--${layout}`, className].filter(Boolean).join(" ")}
  aria-label={text.title}
  aria-roledescription={layout === "single" ? "carousel" : undefined}
  {...rest}
  {...expressionFrame()}
>
  {#each shown as t, i (t.name + i)}
    <figure
      class="bless-quotes__item"
      aria-roledescription={layout === "single" ? "slide" : undefined}
      aria-label={layout === "single" ? text.position(at + 1, items.length) : undefined}
    >
      {#if t.rating}
        <p class="bless-quotes__stars">
          <span aria-hidden="true">
            {"★".repeat(Math.round(t.rating))}{"☆".repeat(5 - Math.round(t.rating))}
          </span>
          <span class="bless-sr">{text.rating(t.rating)}</span>
        </p>
      {/if}
      <blockquote class="bless-quotes__quote">{t.quote}</blockquote>
      <figcaption class="bless-quotes__who">
        <BlessAvatar src={t.avatar} name={t.name} alt="" size="sm" />
        <span>
          <strong>{t.name}</strong>
          {#if t.role}
            <span class="bless-quotes__role">{t.role}</span>
          {/if}
        </span>
      </figcaption>
    </figure>
  {/each}
  {#if layout === "single" && items.length > 1}
    <div class="bless-quotes__nav">
      <button
        type="button"
        class="bless-quotes__btn"
        aria-label={text.prev}
        onclick={() => step(-1)}
      >
        ‹
      </button>
      <span class="bless-quotes__pos" aria-live="polite">
        {text.position(at + 1, items.length)}
      </span>
      <button
        type="button"
        class="bless-quotes__btn"
        aria-label={text.next}
        onclick={() => step(1)}
      >
        ›
      </button>
    </div>
  {/if}
</section>
