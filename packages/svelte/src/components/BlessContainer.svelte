<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessContainerProps {
    as?: string;
    size?: "sm" | "md" | "lg" | "full";
    padded?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessContainer.css";

  let {
    as = "div",
    size = "lg",
    padded = true,
    class: className = "",
    children,
    ...rest
  }: BlessContainerProps = $props();

  const classes = $derived(
    [
      "bless-container",
      `bless-container--${size}`,
      padded ? "bless-container--padded" : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<svelte:element this={as} class={classes} {...rest}>
  {@render children?.()}
</svelte:element>
