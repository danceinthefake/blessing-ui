<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessMarkerProps {
    /** status = centered pill, note = muted line, separator = labelled rule, border = bordered row */
    variant?: "status" | "note" | "separator" | "border";
    color?: "text" | "accent" | "danger" | "success" | "warning" | "info";
    /** shimmer (pending / streaming) */
    shimmer?: boolean;
    class?: string;
    icon?: Snippet;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessMarker.css";

  let {
    variant = "status",
    color = "text",
    shimmer = false,
    class: className = "",
    icon,
    children,
    ...rest
  }: BlessMarkerProps = $props();

  const classes = $derived(
    [
      "bless-marker",
      `bless-marker--${variant}`,
      `bless-marker--${color}`,
      shimmer ? "bless-marker--shimmer" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<div class={classes} role="note" {...rest}>
  <span class="bless-marker__content">
    {#if icon}
      <span class="bless-marker__icon" aria-hidden="true">{@render icon()}</span>
    {/if}
    {@render children?.()}
  </span>
</div>
