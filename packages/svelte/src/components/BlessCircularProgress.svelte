<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessCircularProgressSlotProps {
    value: number;
    percent: number;
  }

  export interface BlessCircularProgressProps extends BlessExpressionOptions {
    /** omit for indeterminate */
    value?: number;
    max?: number;
    size?: number;
    thickness?: number;
    color?: "accent" | "text" | "danger" | "success" | "warning" | "info";
    label?: string;
    showValue?: boolean;
    format?: (v: number) => string;
    class?: string;
    style?: string;
    children?: Snippet<[BlessCircularProgressSlotProps]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import "@blessing-ui/core/styles/components/BlessCircularProgress.css";

  let {
    expression,
    expressionMotion,
    value,
    max = 100,
    size = 48,
    thickness = 4,
    color = "accent",
    label,
    showValue = false,
    format,
    class: className = "",
    style = "",
    children,
    ...rest
  }: BlessCircularProgressProps = $props();

  const expressionFrame = useExpressionFrame("mark", () => ({ expression, expressionMotion }));

  const r = $derived((size - thickness) / 2);
  const c = $derived(2 * Math.PI * r);
  const pct = $derived(value == null ? 0 : Math.min(1, Math.max(0, value / max)));
  const text = $derived((format ?? ((v: number) => `${Math.round((v / max) * 100)}%`))(value ?? 0));
  const mergedStyle = $derived(style ? `--_s:${size}px;${style}` : `--_s:${size}px`);
</script>

<span
  class={[
    "bless-circular",
    `bless-circular--${color}`,
    value == null ? "bless-circular--indeterminate" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  style={mergedStyle}
  role="progressbar"
  aria-label={label ?? "Progress"}
  aria-valuenow={value}
  aria-valuetext={value != null && format ? text : undefined}
  aria-valuemin={0}
  aria-valuemax={max}
  {...rest}
  {...expressionFrame()}
>
  <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
    <circle
      class="bless-circular__track"
      cx={size / 2}
      cy={size / 2}
      {r}
      stroke-width={thickness}
      fill="none"
    />
    <circle
      class="bless-circular__bar"
      cx={size / 2}
      cy={size / 2}
      {r}
      stroke-width={thickness}
      fill="none"
      stroke-dasharray={c}
      stroke-dashoffset={value == null ? c * 0.75 : c * (1 - pct)}
    />
  </svg>
  {#if showValue && value != null}
    <span class="bless-circular__value">
      {#if children}
        {@render children({ value, percent: pct * 100 })}
      {:else}
        {text}
      {/if}
    </span>
  {/if}
</span>
