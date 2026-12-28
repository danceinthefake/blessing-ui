<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessVideoProps extends BlessExpressionOptions {
    /** iframe URL (YouTube / Vimeo embed, etc.) or a video file */
    src: string;
    title: string;
    ratio?: number | string;
    /** true = <video>, false = <iframe> */
    native?: boolean;
    poster?: string;
    class?: string;
    style?: string;
    /** <track kind="captions" ...> and <source> elements when native is true */
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessVideo.css";

  let {
    expression,
    expressionMotion,
    src,
    title,
    ratio = "16 / 9",
    native = false,
    poster,
    class: className = "",
    children,
    ...rest
  }: BlessVideoProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));
</script>

<div
  class={["bless-video", className].filter(Boolean).join(" ")}
  style:aspect-ratio={ratio}
  {...expressionFrame()}
>
  {#if native}
    <!-- svelte-ignore a11y_media_has_caption -->
    <video {...rest} {src} {poster} {title} class="bless-video__media" controls playsinline>
      {@render children?.()}
    </video>
  {:else}
    <iframe
      {...rest}
      {src}
      {title}
      class="bless-video__media"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;"
      allowfullscreen
      loading="lazy"
      referrerpolicy="strict-origin-when-cross-origin"
    ></iframe>
  {/if}
</div>
