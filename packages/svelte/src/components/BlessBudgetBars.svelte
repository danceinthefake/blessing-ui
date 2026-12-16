<script module lang="ts">
  export interface BlessBudget {
    name: string;
    spent: number;
    budget: number;
  }

  export interface BlessBudgetBarsLabels {
    title: string;
    of: (spent: string, budget: string) => string;
    left: (amount: string) => string;
    over: (amount: string) => string;
    total: string;
  }

  export interface BlessBudgetBarsProps {
    budgets: BlessBudget[];
    currency?: string;
    locale?: string;
    labels?: Partial<BlessBudgetBarsLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessBudgetBars.css";

  let {
    budgets,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessBudgetBarsProps = $props();

  const pack = useLabelPack("BlessBudgetBars");
  const text = $derived<BlessBudgetBarsLabels>({
    title: "Budget",
    of: (s: string, b: string) => `${s} of ${b}`,
    left: (a: string) => `${a} left`,
    over: (a: string) => `${a} over`,
    total: "Total",
    ...(pack() as Partial<BlessBudgetBarsLabels>),
    ...labels,
  });

  const money = $derived(
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }),
  );

  const rows = $derived.by(() => {
    const all = [
      ...budgets,
      {
        name: text.total,
        spent: budgets.reduce((n, b) => n + b.spent, 0),
        budget: budgets.reduce((n, b) => n + b.budget, 0),
      },
    ];
    return all.map((b) => {
      const restAmount = b.budget - b.spent;
      return {
        ...b,
        over: restAmount < 0,
        share: b.budget > 0 ? Math.min(1, b.spent / b.budget) : 1,
        rest:
          restAmount < 0
            ? text.over(money.format(-restAmount))
            : text.left(money.format(restAmount)),
      };
    });
  });
</script>

<section
  class={["bless-budget", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
>
  {#each rows as r, i (i)}
    <div
      class={[
        "bless-budget__row",
        r.over ? "is-over" : "",
        i === rows.length - 1 ? "is-total" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div class="bless-budget__line">
        <span class="bless-budget__name">{r.name}</span>
        <span class="bless-budget__nums"
          >{text.of(money.format(r.spent), money.format(r.budget))}</span
        >
      </div>
      <div class="bless-budget__track" aria-hidden="true">
        <div class="bless-budget__fill" style={`inline-size: ${r.share * 100}%`}></div>
      </div>
      <span class="bless-budget__rest">{r.rest}</span>
    </div>
  {/each}
</section>
