<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessBalanceCardLabels {
    show: string;
    hide: string;
    hidden: string;
    up: string;
    down: string;
  }

  export interface BlessBalanceCardProps extends BlessExpressionOptions {
    /** the name of the account, for example "Main account" */
    label: string;
    amount: number;
    /** ISO 4217 code, for example `IDR` or `USD` */
    currency?: string;
    locale?: string;
    /** the change over `period`, in the same currency */
    change?: number;
    /** the period of the change, for example "this month" */
    period?: string;
    /** hide the amounts, for a screen that other people can see */
    masked?: boolean;
    labels?: Partial<BlessBalanceCardLabels>;
    onchange?: (masked: boolean) => void;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessBalanceCard.css";
  import "@blessing-ui/core/styles/sr.css";

  let {
    expression,
    expressionMotion,
    label,
    amount,
    currency = "USD",
    locale = "en",
    change,
    period,
    masked = $bindable(false),
    labels,
    onchange,
    class: className = "",
    children,
    ...rest
  }: BlessBalanceCardProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessBalanceCard");
  const text = $derived<BlessBalanceCardLabels>({
    show: "Show the balance",
    hide: "Hide the balance",
    hidden: "Hidden",
    up: "up",
    down: "down",
    ...(pack() as Partial<BlessBalanceCardLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const changeText = $derived.by(() => {
    if (change === undefined) return "";
    const word = change < 0 ? text.down : text.up;
    return `${change < 0 ? "−" : "+"}${money.format(Math.abs(change))} ${word}`;
  });

  function toggleMasked() {
    const next = !masked;
    masked = next;
    onchange?.(next);
  }
</script>

<section
  class={["bless-balance", className].filter(Boolean).join(" ")}
  aria-label={label}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-balance__top">
    <span class="bless-balance__label">{label}</span>
    <button
      type="button"
      class="bless-balance__eye"
      aria-pressed={masked}
      aria-label={masked ? text.show : text.hide}
      title={masked ? text.show : text.hide}
      onclick={toggleMasked}
    >
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        aria-hidden="true"
      >
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
        {#if masked}
          <path d="M3 3l18 18" />
        {/if}
      </svg>
    </button>
  </div>
  <p class="bless-balance__amount">
    {#if masked}
      <span aria-hidden="true">••••••</span><span class="bless-sr">{text.hidden}</span>
    {:else}
      {money.format(amount)}
    {/if}
  </p>
  {#if change !== undefined && !masked}
    <p class={["bless-balance__change", change < 0 ? "is-down" : "is-up"].join(" ")}>
      {changeText}{#if period}{" · "}{period}{/if}
    </p>
  {/if}
  {#if children}
    <div class="bless-balance__actions">{@render children()}</div>
  {/if}
</section>
