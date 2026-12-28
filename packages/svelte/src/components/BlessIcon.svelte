<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";
  import type { HTMLAttributes } from "svelte/elements";
  import type { BlessIconName } from "@blessing-ui/core/helpers/icons";

  export interface BlessIconProps extends HTMLAttributes<HTMLSpanElement>, BlessExpressionOptions {
    /** a built-in icon; without it, children holds your own SVG */
    name?: BlessIconName;
    /** token key (2xs..xl) or any CSS length */
    size?: "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | (string & {});
    /** accessible name; omit for decorative */
    label?: string;
    children?: Snippet;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { blessIcons, type BlessIconShape } from "@blessing-ui/core/helpers/icons";
  import "@blessing-ui/core/styles/components/BlessIcon.css";

  const TOKENS = ["2xs", "xs", "sm", "md", "lg", "xl"];

  let {
    expression,
    expressionMotion,
    name,
    size = "md",
    label,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessIconProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const shape = $derived<BlessIconShape | undefined>(name ? blessIcons[name] : undefined);
  const sizeVar = $derived(TOKENS.includes(size) ? `var(--bless-text-${size})` : size);
  const mergedStyle = $derived(style ? `--_s:${sizeVar};${style}` : `--_s:${sizeVar}`);
</script>

<span
  class={["bless-icon", className].filter(Boolean).join(" ")}
  style={mergedStyle}
  role={label ? "img" : undefined}
  aria-label={label}
  aria-hidden={label ? undefined : "true"}
  {...rest}
  {...expressionFrame()}
>
  {#if shape}
    <svg
      viewBox="0 0 24 24"
      fill={shape.fill ? "currentColor" : "none"}
      stroke={shape.fill ? "none" : "currentColor"}
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      {#each shape.paths as d (d)}
        <path {d} />
      {/each}
    </svg>
  {:else}
    {@render children?.()}
  {/if}
</span>
