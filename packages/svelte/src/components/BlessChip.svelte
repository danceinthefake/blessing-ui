<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessChipLabels {
    remove: string;
  }

  export interface BlessChipProps extends BlessExpressionOptions {
    label?: string;
    icon?: string;
    image?: string;
    removable?: boolean;
    color?: "surface" | "accent" | "text";
    /** filled (default) or outline (Fine-style quiet role chip) */
    variant?: "filled" | "outline";
    size?: "sm" | "md";
    labels?: Partial<BlessChipLabels>;
    class?: string;
    onremove?: () => void;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessIcon from "./BlessIcon.svelte";
  import "@blessing-ui/core/styles/components/BlessChip.css";

  let {
    expression,
    expressionMotion,
    label,
    icon,
    image,
    removable = false,
    color = "surface",
    variant = "filled",
    size = "md",
    labels,
    class: className = "",
    onremove,
    children,
    ...rest
  }: BlessChipProps = $props();

  const expressionFrame = useExpressionFrame("control", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessChip");
  const text = $derived<BlessChipLabels>({
    remove: "Remove",
    ...(pack() as Partial<BlessChipLabels>),
    ...labels,
  });
</script>

<span
  class={[
    "bless-chip",
    `bless-chip--${color}`,
    `bless-chip--${size}`,
    `bless-chip--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...expressionFrame()}
>
  {#if image}
    <img src={image} alt="" class="bless-chip__img" />
  {:else if icon}
    <span class="bless-chip__icon" aria-hidden="true">{icon}</span>
  {/if}
  <span class="bless-chip__label">
    {#if children}
      {@render children()}
    {:else}
      {label}
    {/if}
  </span>
  {#if removable}
    <button
      type="button"
      class="bless-chip__remove"
      aria-label={`${text.remove} ${label ?? ""}`}
      onclick={() => onremove?.()}
    >
      <BlessIcon name="close" size="xs" />
    </button>
  {/if}
</span>
