<script module lang="ts">
  export interface BlessProgressProps {
    value?: number;
    max?: number;
    label?: string;
    showValue?: boolean;
    color?: "accent" | "text" | "danger" | "success" | "warning";
    size?: "sm" | "md" | "lg";
    format?: (value: number, max: number) => string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import "@blessing-ui/core/styles/components/BlessProgress.css";

  let {
    value,
    max = 100,
    label,
    showValue = false,
    color = "accent",
    size = "md",
    format,
    class: className = "",
    ...rest
  }: BlessProgressProps = $props();

  const pct = $derived(
    value === undefined ? undefined : Math.min(100, Math.max(0, (value / max) * 100)),
  );
</script>

<div
  class={[
    "bless-progress",
    `bless-progress--${color}`,
    `bless-progress--${size}`,
    pct === undefined ? "bless-progress--indeterminate" : "",
    pct !== undefined && pct >= 100 ? "bless-progress--done" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")}
  {...rest}
>
  {#if label || showValue}
    <div class="bless-progress__head">
      {#if label}
        <span class="bless-progress__label">{label}</span>
      {/if}
      {#if showValue && pct !== undefined}
        <span class="bless-progress__value">
          {format && value !== undefined ? format(value, max) : `${Math.round(pct)}%`}
        </span>
      {/if}
    </div>
  {/if}
  <div
    class="bless-progress__track"
    role="progressbar"
    aria-label={label ?? "Progress"}
    aria-valuemin={0}
    aria-valuemax={max}
    aria-valuenow={value}
    aria-valuetext={format && value !== undefined ? format(value, max) : undefined}
  >
    <div
      class="bless-progress__fill"
      style={pct !== undefined ? `width: ${pct}%` : undefined}
    ></div>
  </div>
</div>