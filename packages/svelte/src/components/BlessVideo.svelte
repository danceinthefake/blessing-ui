<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessVideoProps {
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
  import "@blessing-ui/core/styles/components/BlessVideo.css";

  let {
    src,
    title,
    ratio = "16 / 9",
    native = false,
    poster,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessVideoProps = $props();

  const mergedStyle = $derived(
    style ? `aspect-ratio:${String(ratio)};${style}` : `aspect-ratio:${String(ratio)}`,
  );
</script>

<div class={["bless-video", className].filter(Boolean).join(" ")} style={mergedStyle}>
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
