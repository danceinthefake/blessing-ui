<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessVital {
    id: string;
    label: string;
    /** a number, or text such as "120/80" for blood pressure */
    value: number | string;
    unit?: string;
    /** the normal range of a number value, [low, high] */
    normal?: [number, number];
    /** when it was taken, as text */
    time?: string;
  }

  export interface BlessVitalsPanelLabels {
    title: string;
    low: string;
    high: string;
    normal: string;
    range: (low: string, high: string) => string;
  }

  export interface BlessVitalsPanelProps extends BlessExpressionOptions {
    vitals: BlessVital[];
    locale?: string;
    labels?: Partial<BlessVitalsPanelLabels>;
    class?: string;
    [key: string]: unknown;
  }

  /** Where a number sits against its normal range. */
  export function vitalState(v: BlessVital): "low" | "high" | "normal" | undefined {
    if (typeof v.value !== "number" || !v.normal) return undefined;
    return v.value < v.normal[0] ? "low" : v.value > v.normal[1] ? "high" : "normal";
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessVitalsPanel.css";

  const MARK = { low: "▼", high: "▲", normal: "✓" } as const;

  let {
    expression,
    expressionMotion,
    vitals,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessVitalsPanelProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessVitalsPanel");
  const text = $derived<BlessVitalsPanelLabels>({
    title: "Vital signs",
    low: "Low",
    high: "High",
    normal: "Normal",
    range: (l: string, h: string) => `normal ${l}–${h}`,
    ...(pack() as Partial<BlessVitalsPanelLabels>),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }));

  function show(v: number | string): string {
    return typeof v === "number" ? num.format(v) : v;
  }

  // the bar spans the normal range with a quarter of its width on each side
  function place(v: BlessVital) {
    if (typeof v.value !== "number" || !v.normal) return undefined;
    const [lo, hi] = v.normal;
    const pad = (hi - lo) / 2;
    const min = lo - pad;
    const max = hi + pad;
    const at = (n: number) => Math.min(100, Math.max(0, ((n - min) / (max - min)) * 100));
    return { from: at(lo), to: at(hi), value: at(v.value) };
  }
</script>

<section
  class={["bless-vitals", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <ul class="bless-vitals__grid">
    {#each vitals as v (v.id)}
      {@const state = vitalState(v)}
      {@const pos = place(v)}
      <li class={["bless-vitals__card", state ? `is-${state}` : ""].filter(Boolean).join(" ")}>
        <span class="bless-vitals__label">{v.label}</span>
        <span class="bless-vitals__value">
          {show(v.value)}{#if v.unit}{" "}<span class="bless-vitals__unit">{v.unit}</span>{/if}
        </span>
        {#if state}
          <span class="bless-vitals__state">
            <span aria-hidden="true">{MARK[state]}</span>{" "}{text[state]}
          </span>
        {/if}
        {#if pos}
          <span class="bless-vitals__bar" aria-hidden="true">
            <span
              class="bless-vitals__band"
              style={`inset-inline-start:${pos.from}%;inline-size:${pos.to - pos.from}%`}
            ></span>
            <span class="bless-vitals__dot" style={`inset-inline-start:${pos.value}%`}></span>
          </span>
        {/if}
        <span class="bless-vitals__meta">
          {#if v.normal}{text.range(
              num.format(v.normal[0]),
              num.format(v.normal[1]),
            )}{/if}{#if v.normal && v.time}{" · "}{/if}{v.time ?? ""}
        </span>
      </li>
    {/each}
  </ul>
</section>
