<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessAspectRatioProps {
    /** `16 / 9` or `"16 / 9"` — anything `aspect-ratio` accepts */
    ratio?: number | string;
    /** how a bare img / video child fills the box (an iframe always fills it) */
    fit?: "cover" | "contain";
    class?: string;
    style?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessAspectRatio.css";

  let {
    ratio = 16 / 9,
    fit = "cover",
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessAspectRatioProps = $props();

  const mergedStyle = $derived(
    style ? `aspect-ratio:${String(ratio)};${style}` : `aspect-ratio:${String(ratio)}`,
  );
</script>

<div
  class={["bless-aspect", `bless-aspect--${fit}`, className].filter(Boolean).join(" ")}
  style={mergedStyle}
  {...rest}
>
  {@render children?.()}
</div>
