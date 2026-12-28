<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessOeeGaugeLabels {
    oee: string;
    availability: string;
    performance: string;
    quality: string;
    goal: (percent: string) => string;
    below: string;
  }

  export interface BlessOeeGaugeProps extends BlessExpressionOptions {
    availability: number;
    performance: number;
    quality: number;
    goal?: number;
    locale?: string;
    labels?: Partial<BlessOeeGaugeLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessGauge from "./BlessGauge.svelte";
  import "@blessing-ui/core/styles/components/BlessOeeGauge.css";

  let {
    expression,
    expressionMotion,
    availability,
    performance,
    quality,
    goal = 0.85,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessOeeGaugeProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOeeGauge");
  const text = $derived<BlessOeeGaugeLabels>({
    oee: "OEE",
    availability: "Availability",
    performance: "Performance",
    quality: "Quality",
    goal: (p: string) => `Goal ${p}`,
    below: "Lowest part",
    ...(pack() as Partial<BlessOeeGaugeLabels>),
    ...labels,
  });

  const clamp = (n: number) => Math.min(1, Math.max(0, n));
  const oee = $derived(clamp(availability) * clamp(performance) * clamp(quality));
  const pct = $derived(
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }),
  );
  const parts = $derived([
    { key: "availability" as const, value: clamp(availability) },
    { key: "performance" as const, value: clamp(performance) },
    { key: "quality" as const, value: clamp(quality) },
  ]);
  const weakest = $derived(parts.reduce((a, b) => (b.value < a.value ? b : a)).key);
</script>

<section
  class={["bless-oee", className].filter(Boolean).join(" ")}
  aria-label={text.oee}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-oee__dial">
    <BlessGauge
      value={oee * 100}
      label={text.oee}
      format={(v) => pct.format(v / 100)}
      zones={[
        { to: goal * 100 * 0.75, color: "danger" },
        { to: goal * 100, color: "warning" },
        { to: 100, color: "success" },
      ]}
    />
    <p class={["bless-oee__goal", oee >= goal ? "is-met" : ""].filter(Boolean).join(" ")}>
      <span aria-hidden="true">{oee >= goal ? "✓" : "↓"}</span>
      {text.goal(pct.format(goal))}
    </p>
  </div>
  <dl class="bless-oee__parts">
    {#each parts as p (p.key)}
      <div
        class={["bless-oee__part", p.key === weakest ? "is-weak" : ""].filter(Boolean).join(" ")}
      >
        <dt>
          {text[p.key]}{#if p.key === weakest}{" · "}{text.below}{/if}
        </dt>
        <dd>
          <span class="bless-oee__value">{pct.format(p.value)}</span>
          <span class="bless-oee__bar" aria-hidden="true">
            <span style:inline-size={`${p.value * 100}%`}></span>
          </span>
        </dd>
      </div>
    {/each}
  </dl>
</section>
