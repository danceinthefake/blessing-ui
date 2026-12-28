<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessAvatarProps extends BlessExpressionOptions {
    src?: string;
    alt?: string;
    /** used for initials fallback */
    name?: string;
    size?: "xs" | "sm" | "md" | "lg" | "xl";
    /** lean on attention like a plate: its own, or the link or button it sits in */
    lean?: boolean;
    color?: "surface" | "accent" | "text";
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessAvatar.css";

  let {
    expression,
    expressionMotion,
    src,
    alt,
    name,
    size = "md",
    lean = false,
    color = "surface",
    class: className = "",
    children,
    ...rest
  }: BlessAvatarProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  let failedSrc = $state<string | undefined>(undefined);
  let img = $state<HTMLImageElement | undefined>();

  const failed = $derived(!!src && failedSrc === src);
  const showImg = $derived(!!src && !failed);
  const initials = $derived(
    (name ?? "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => Array.from(w)[0]!.toUpperCase())
      .join(""),
  );

  // Server-rendered: the image can fail before the error listener exists. Read its state after mount.
  $effect(() => {
    const currentSrc = src;
    const el = img;
    if (currentSrc && el?.complete && !el.naturalWidth) {
      failedSrc = currentSrc;
    }
  });
</script>

<span
  class={[
    "bless-avatar",
    `bless-avatar--${size}`,
    `bless-avatar--${color}`,
    lean ? "bless-avatar--lean bless-lean" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  role={showImg || !(alt ?? name) ? undefined : "img"}
  aria-label={showImg ? undefined : (alt ?? name)}
  {...rest}
  {...expressionFrame()}
>
  {#if showImg}
    <img
      bind:this={img}
      {src}
      alt={alt ?? name ?? ""}
      class="bless-avatar__img"
      onerror={() => (failedSrc = src)}
    />
  {:else}
    <span class="bless-avatar__fallback" aria-hidden="true">
      {#if children}
        {@render children()}
      {:else}
        {initials}
      {/if}
    </span>
  {/if}
</span>
