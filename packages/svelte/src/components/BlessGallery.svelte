<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessGalleryItem {
    src: string;
    thumb?: string;
    alt?: string;
    caption?: string;
  }

  export interface BlessGalleryProps extends BlessExpressionOptions {
    items: BlessGalleryItem[];
    columns?: string;
    loop?: boolean;
    labels?: Partial<{ prev: string; next: string }>;
    index?: number;
    class?: string;
    thumb?: Snippet<[{ item: BlessGalleryItem; index: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessLightbox from "./BlessLightbox.svelte";
  import "@blessing-ui/core/styles/components/BlessGallery.css";

  let {
    expression,
    expressionMotion,
    items,
    columns = "160px",
    loop = true,
    labels,
    index = $bindable(-1),
    class: className = "",
    thumb,
    ...rest
  }: BlessGalleryProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessGallery");
  const text = $derived({
    prev: "Previous",
    next: "Next",
    ...pack(),
    ...labels,
  });

  const lightboxLabels = $derived({ prev: text.prev, next: text.next });

  const nameOf = (item: BlessGalleryItem, i: number) =>
    item.alt || item.caption || `Image ${i + 1} of ${items.length}`;
</script>

<div
  class={["bless-gallery", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <ul role="list" class="bless-stagger bless-gallery__grid" style:--_col={columns}>
    {#each items as item, i (item.src)}
      <li class="bless-gallery__cell">
        <button
          type="button"
          class="bless-gallery__thumb"
          aria-label={nameOf(item, i)}
          onclick={() => (index = i)}
        >
          {#if thumb}
            {@render thumb({ item, index: i })}
          {:else}
            <img src={item.thumb ?? item.src} alt={item.alt ?? ""} loading="lazy" />
          {/if}
        </button>
      </li>
    {/each}
  </ul>
  <BlessLightbox bind:index {items} {loop} labels={lightboxLabels} />
</div>
