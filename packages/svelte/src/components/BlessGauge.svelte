<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessGaugeZone {
    /** the zone runs up to this value; zones are sorted by it */
    to: number;
    /** a token name (`success`, `warning`, `danger`, `chart-1`...) or any CSS color */
    color?: string;
    /** said after the value when the needle is in this zone: "Normal", "Too hot" */
    label?: string;
  }

  export interface BlessGaugeProps extends BlessExpressionOptions {
    value: number;
    min?: number;
    max?: number;
    zones?: BlessGaugeZone[];
    variant?: "arc" | "linear";
    /** what is measured: names the meter for screen readers and shows under the number */
    label?: string;
    /** text for the value, e.g. `(v) => v + " °C"` */
    format?: (v: number) => string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import "@blessing-ui/core/styles/components/BlessGauge.css";

  // arc geometry: a half circle, left (0) over the top to right (1)
  const CX = 100;
  const CY = 100;
  const R = 80;
  const pt = (f: number, r = R) => ({
    x: +(CX - r * Math.cos(f * Math.PI)).toFixed(2),
    y: +(CY - r * Math.sin(f * Math.PI)).toFixed(2),
  });
  const arc = (a: number, b: number) => {
    const p = pt(a);
    const q = pt(b);
    return `M${p.x} ${p.y}A${R} ${R} 0 0 1 ${q.x} ${q.y}`;
  };
  const color = (c?: string) =>
    !c ? "currentColor" : /^[a-z0-9-]+$/i.test(c) ? `var(--bless-color-${c})` : c;

  let {
    expression,
    expressionMotion,
    value,
    min = 0,
    max = 100,
    zones,
    variant = "arc",
    label = "Gauge",
    format,
    class: className = "",
    ...rest
  }: BlessGaugeProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const span = $derived(max - min || 1);
  /** 0..1 along the scale */
  const frac = (v: number) => Math.min(1, Math.max(0, (v - min) / span));
  const t = $derived(frac(value));
  const text = $derived((format ?? String)(value));

  const bands = $derived.by(() => {
    const zs = [...(zones ?? [])].sort((a, b) => a.to - b.to);
    let from = 0;
    return zs.map((z) => {
      const to = frac(z.to);
      const band = { from, to, color: color(z.color) };
      from = to;
      return band;
    });
  });

  const zone = $derived.by(() => {
    const zs = [...(zones ?? [])].sort((a, b) => a.to - b.to);
    return zs.find((z) => value <= z.to) ?? zs.at(-1);
  });

  const needle = $derived({ a: pt(t, R - 22), b: pt(t, R + 10) });
</script>

<div
  class={["bless-gauge", `bless-gauge--${variant}`, className].filter(Boolean).join(" ")}
  role="meter"
  aria-label={label}
  aria-valuemin={min}
  aria-valuemax={max}
  aria-valuenow={Math.min(max, Math.max(min, value))}
  aria-valuetext={zone?.label ? `${text}, ${zone.label}` : text}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  {#if variant === "arc"}
    <svg class="bless-gauge__svg" viewBox="0 0 200 118" aria-hidden="true">
      <path class="bless-gauge__track" d={arc(0, 1)} />
      {#each bands as b, i (i)}
        <path class="bless-gauge__band" d={arc(b.from, b.to)} style:stroke={b.color} />
      {/each}
      <line
        class="bless-gauge__needle"
        x1={needle.a.x}
        y1={needle.a.y}
        x2={needle.b.x}
        y2={needle.b.y}
      />
    </svg>
  {:else}
    <div class="bless-gauge__bar" aria-hidden="true">
      {#each bands as b, i (i)}
        <span
          class="bless-gauge__seg"
          style:left={`${b.from * 100}%`}
          style:width={`${(b.to - b.from) * 100}%`}
          style:background={b.color}
        ></span>
      {/each}
      <span class="bless-gauge__mark" style:left={`${t * 100}%`}></span>
    </div>
  {/if}
  <div class="bless-gauge__read">
    <strong class="bless-gauge__value">{text}</strong>
    <span class="bless-gauge__label">{label}</span>
  </div>
</div>
