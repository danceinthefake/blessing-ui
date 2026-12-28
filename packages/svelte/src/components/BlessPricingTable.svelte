<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPricingPlan {
    id: string;
    name: string;
    description?: string;
    price: { monthly: number; yearly: number };
    features: string[];
    featured?: boolean;
    cta?: string;
  }

  export type BlessPricingPeriod = "monthly" | "yearly";

  export interface BlessPricingTableLabels {
    period: string;
    monthly: string;
    yearly: string;
    perMonth: string;
    perYear: string;
    free: string;
    featured: string;
    choose: string;
    save: (pct: number) => string;
  }

  export interface BlessPricingTableProps extends BlessExpressionOptions {
    plans: BlessPricingPlan[];
    currency?: string;
    locale?: string;
    period?: BlessPricingPeriod;
    labels?: Partial<BlessPricingTableLabels>;
    onselect?: (plan: BlessPricingPlan, period: BlessPricingPeriod) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import BlessToggle from "./BlessToggle.svelte";
  import BlessToggleGroup from "./BlessToggleGroup.svelte";
  import "@blessing-ui/core/styles/components/BlessPricingTable.css";

  let {
    expression,
    expressionMotion,
    plans,
    currency = "USD",
    locale = "en",
    period = $bindable<BlessPricingPeriod>("monthly"),
    labels,
    onselect,
    class: className = "",
    ...rest
  }: BlessPricingTableProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPricingTable");
  const text = $derived<BlessPricingTableLabels>({
    period: "Billing period",
    monthly: "Monthly",
    yearly: "Yearly",
    perMonth: "/ month",
    perYear: "/ year",
    free: "Free",
    featured: "Most popular",
    choose: "Choose plan",
    save: (pct: number) => `Save ${pct}%`,
    ...(pack() as Partial<BlessPricingTableLabels>),
    ...labels,
  });

  const money = $derived(
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }),
  );

  const save = $derived(
    Math.max(
      0,
      ...plans
        .filter((p) => p.price.monthly > 0)
        .map((p) => Math.round((1 - p.price.yearly / (p.price.monthly * 12)) * 100)),
    ),
  );
</script>

<div
  class={["bless-pricing", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-pricing__switch">
    <BlessToggleGroup bind:value={period} label={text.period}>
      <BlessToggle value="monthly">{text.monthly}</BlessToggle>
      <BlessToggle value="yearly">{text.yearly}</BlessToggle>
    </BlessToggleGroup>
    {#if save > 0}<span class="bless-pricing__save">{text.save(save)}</span>{/if}
  </div>
  <ul role="list" class="bless-stagger bless-pricing__plans">
    {#each plans as p (p.id)}
      <li
        class={["bless-pricing__plan", p.featured ? "bless-pricing__plan--featured" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {#if p.featured}<span class="bless-pricing__badge">{text.featured}</span>{/if}
        <p class="bless-pricing__name">{p.name}</p>
        {#if p.description}<p class="bless-pricing__desc">{p.description}</p>{/if}
        <p class="bless-pricing__price">
          {#if p.price[period] > 0}
            <strong>{money.format(p.price[period])}</strong>
            <span>{period === "monthly" ? text.perMonth : text.perYear}</span>
          {:else}
            <strong>{text.free}</strong>
          {/if}
        </p>
        <ul role="list" class="bless-pricing__features">
          {#each p.features as f (f)}
            <li>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" stroke-width="2" />
              </svg>
              {f}
            </li>
          {/each}
        </ul>
        <BlessButton
          block
          variant={p.featured ? "solid" : "outline"}
          color={p.featured ? "accent" : "text"}
          onclick={() => onselect?.(p, period)}
        >
          {p.cta ?? text.choose}
        </BlessButton>
      </li>
    {/each}
  </ul>
</div>
