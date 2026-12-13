<script module lang="ts">
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";

  export interface BlessBadgeProps extends HTMLAttributes<HTMLSpanElement> {
    color?: "badge" | "accent" | "danger" | "warning" | "success" | "info" | "text";
    /** shrink to 0.86 next to a nav item; off by default */
    scaled?: boolean;
    /** soft: tinted wash; solid: full fill; outline: 1px quiet role tag */
    variant?: "soft" | "solid" | "outline";
    children?: Snippet;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessBadge.css";

  let {
    color = "text",
    scaled = false,
    variant = "soft",
    class: className = "",
    children,
    ...rest
  }: BlessBadgeProps = $props();
</script>

<span
  class={[
    "bless-badge",
    `bless-badge--${color}`,
    `bless-badge--${variant}`,
    scaled ? "bless-badge--scaled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
>
  <span class="bless-badge__inner">
    {#if children}
      {@render children()}
    {:else}
      NEW!
    {/if}
  </span>
</span>
