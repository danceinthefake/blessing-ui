<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessPictogramItem {
    label: string;
    value: number;
    color?: string;
  }

  export interface BlessPictogramLabels {
    key: (unit: string, noun: string) => string;
  }

  export interface BlessPictogramProps extends BlessExpressionOptions {
    data: BlessPictogramItem[];
    /** what one icon stands for */
    unit: number;
    /** the name of what you count, for example "listeners" */
    noun?: string;
    format?: (v: number) => string;
    /** names the chart for screen readers */
    label?: string;
    labels?: Partial<BlessPictogramLabels>;
    class?: string;
    icon?: Snippet;
    [key: string]: unknown;
  }

  /** The fill of each icon for a value: whole icons are 1, the last one is the rest (0 to 1). */
  export function iconFills(value: number, unit: number): number[] {
    const n = Math.max(0, value) / (unit || 1);
    const whole = Math.floor(n + 1e-9);
    const rest = +(n - whole).toFixed(4);
    return [...Array(whole).fill(1), ...(rest > 0 ? [rest] : [])];
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPictogram.css";

  let {
    expression,
    expressionMotion,
    data,
    unit,
    noun = "",
    format,
    label = "Chart",
    labels,
    class: className = "",
    icon,
    ...rest
  }: BlessPictogramProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPictogram");
  const text = $derived<BlessPictogramLabels>({
    key: (u: string, n: string) => `One icon = ${u}${n ? ` ${n}` : ""}`,
    ...(pack() as Partial<BlessPictogramLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  const rows = $derived(
    data.map((d, i) => ({
      ...d,
      fills: iconFills(d.value, unit),
      color: chartColor(d.color, i),
    })),
  );
</script>

{#snippet defaultIcon()}
  <svg viewBox="0 0 16 16">
    <circle cx="8" cy="4.5" r="3" />
    <path d="M2.5 15.5c0-3.6 2.5-6 5.5-6s5.5 2.4 5.5 6Z" />
  </svg>
{/snippet}

<figure
  class={["bless-picto", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-picto__key">
    <span class="bless-picto__icon" aria-hidden="true">
      {#if icon}
        {@render icon()}
      {:else}
        {@render defaultIcon()}
      {/if}
    </span>
    {text.key(fmt(unit), noun)}
  </p>
  <ul class="bless-stagger bless-picto__rows">
    {#each rows as r (r.label)}
      <li class="bless-picto__row" style="--_c: {r.color}">
        <span class="bless-picto__label">{r.label}</span>
        <span class="bless-picto__icons" aria-hidden="true">
          {#each r.fills as f, i (i)}
            <span
              class={["bless-picto__icon", "is-filled", f < 1 ? "is-part" : ""]
                .filter(Boolean)
                .join(" ")}
              style={f < 1 ? `--_f: ${f * 100}%` : undefined}
            >
              {#if icon}
                {@render icon()}
              {:else}
                {@render defaultIcon()}
              {/if}
            </span>
          {/each}
        </span>
        <span class="bless-picto__value">{fmt(r.value)}</span>
      </li>
    {/each}
  </ul>
</figure>
