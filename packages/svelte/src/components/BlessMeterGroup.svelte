<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessMeterSegment {
    label: string;
    value: number;
    /** token colour name or any CSS colour */
    color?: string;
  }

  export interface BlessMeterGroupProps extends BlessExpressionOptions {
    segments: BlessMeterSegment[];
    max?: number;
    label?: string;
    legend?: boolean;
    format?: (v: number) => string;
    orientation?: "horizontal" | "vertical";
    class?: string;
    legendSlot?: Snippet<[{ segment: BlessMeterSegment; percent: number }]>;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import "@blessing-ui/core/styles/components/BlessMeterGroup.css";

  let {
    expression,
    expressionMotion,
    segments,
    max,
    label = "Usage",
    legend = true,
    format,
    orientation = "horizontal",
    class: className = "",
    legendSlot,
    ...rest
  }: BlessMeterGroupProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const palette = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"];
  const total = $derived(max ?? segments.reduce((a, s) => a + s.value, 0));
  const sum = $derived(segments.reduce((a, s) => a + s.value, 0));
  const fmt = (v: number) => (format ?? String)(v);
  const col = (s: BlessMeterSegment, i: number) => {
    const c = s.color ?? palette[i % palette.length];
    return /^[a-z0-9-]+$/i.test(c!) ? `var(--bless-color-${c})` : c!;
  };
  const pct = (s: BlessMeterSegment) => (total ? (s.value / total) * 100 : 0);
  const valuetext = $derived(max == null ? fmt(sum) : `${fmt(sum)} of ${fmt(max)}`);
</script>

<div
  class={["bless-metergroup", `bless-metergroup--${orientation}`, className]
    .filter(Boolean)
    .join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div
    class="bless-metergroup__bar"
    role="meter"
    aria-label={label}
    aria-valuenow={sum}
    aria-valuetext={valuetext}
    aria-valuemin={0}
    aria-valuemax={total}
  >
    {#each segments as s, i (s.label)}
      <span
        class="bless-metergroup__seg"
        style={`--_p: ${pct(s)}%; background: ${col(s, i)}`}
        title={`${s.label}: ${fmt(s.value)}`}
        aria-hidden="true"
      ></span>
    {/each}
  </div>
  {#if legend}
    <ul role="list" class="bless-metergroup__legend">
      {#each segments as s, i (s.label)}
        <li style={`--_c: ${col(s, i)}`}>
          {#if legendSlot}
            {@render legendSlot({ segment: s, percent: pct(s) })}
          {:else}
            <span class="bless-metergroup__name">{s.label}</span>
            <span class="bless-metergroup__val">{fmt(s.value)} · {pct(s).toFixed(0)}%</span>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>
