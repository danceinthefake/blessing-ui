<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessImgProps extends BlessExpressionOptions {
    src: string;
    alt: string;
    ratio?: number | string;
    fit?: "cover" | "contain" | "fill" | "none";
    loading?: "lazy" | "eager";
    placeholder?: string;
    srcset?: string;
    sizes?: string;
    class?: string;
    children?: Snippet;
    error?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { onMount } from "svelte";
  import BlessSkeleton from "./BlessSkeleton.svelte";
  import "@blessing-ui/core/styles/components/BlessImg.css";

  let {
    expression,
    expressionMotion,
    src,
    alt,
    ratio,
    fit = "cover",
    loading = "lazy",
    placeholder,
    srcset,
    sizes,
    class: className = "",
    children,
    error: errorSlot,
    ...rest
  }: BlessImgProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  let loaded = $state(false);
  let failed = $state(false);
  let img = $state<HTMLImageElement | undefined>();

  $effect(() => {
    src;
    loaded = false;
    failed = false;
  });

  onMount(() => {
    const el = img;
    if (el?.complete) {
      if (el.naturalWidth) loaded = true;
      else if (el.src) failed = true;
    }
  });
</script>

<span
  class={[
    "bless-img",
    loaded ? "bless-img--loaded" : "",
    failed ? "bless-img--failed" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style:aspect-ratio={ratio ?? undefined}
  style:--_fit={fit}
  {...rest}
  {...expressionFrame()}
>
  {#if placeholder && !loaded}
    <img src={placeholder} alt="" class="bless-img__placeholder" aria-hidden="true" />
  {:else if !loaded && !failed}
    <BlessSkeleton class="bless-img__skeleton" width="100%" height="100%" />
  {/if}
  <img
    bind:this={img}
    {src}
    {srcset}
    {sizes}
    {alt}
    {loading}
    decoding="async"
    class="bless-img__img"
    aria-hidden={failed || undefined}
    onload={() => (loaded = true)}
    onerror={() => (failed = true)}
  />
  {#if failed}
    <span class="bless-img__error" role="img" aria-label={alt}>
      {#if errorSlot}
        {@render errorSlot()}
      {:else}
        ⚠
      {/if}
    </span>
  {/if}
  {#if children}
    <span class="bless-img__overlay">{@render children()}</span>
  {/if}
</span>
