<script module lang="ts">
  import type { Snippet } from "svelte";

  export interface BlessTextProps {
    as?: string;
    size?: "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "headline" | "display";
    weight?: "thin" | "light" | "normal" | "bold";
    tracking?: "tight" | "normal" | "wide" | "wider";
    leading?: "none" | "tight" | "normal";
    /** shortcut for color="muted" */
    muted?: boolean;
    /** accent renders --bless-color-accent-text */
    color?: "text" | "muted" | "accent" | "danger";
    uppercase?: boolean;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessText.css";

  let {
    as = "span",
    size = "md",
    weight = "normal",
    tracking = "normal",
    leading = "normal",
    muted = false,
    color,
    uppercase = false,
    class: className = "",
    children,
    ...rest
  }: BlessTextProps = $props();

  let root = $state<HTMLElement>();

  export function focus() {
    root?.focus();
  }

  const classes = $derived(
    [
      "bless-text",
      `bless-text--${size}`,
      `bless-text--w-${weight}`,
      `bless-text--t-${tracking}`,
      `bless-text--l-${leading}`,
      muted || color === "muted" ? "bless-text--muted" : "",
      uppercase ? "bless-text--upper" : "",
      color && color !== "muted" ? `bless-text--c-${color}` : "",
      className,
    ]
      .filter(Boolean)
      .join(" "),
  );
</script>

<svelte:element this={as} bind:this={root} class={classes} {...rest}>
  {@render children?.()}
</svelte:element>
