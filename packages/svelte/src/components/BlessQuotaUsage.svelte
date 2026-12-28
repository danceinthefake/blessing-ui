<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { Snippet } from "svelte";

  export interface BlessQuota {
    label: string;
    used: number;
    limit: number;
    /** after the numbers, for example "GB" or "seats" */
    unit?: string;
  }

  export interface BlessQuotaUsageLabels {
    of: (used: string, limit: string) => string;
    almost: string;
    full: string;
  }

  export interface BlessQuotaUsageProps extends BlessExpressionOptions {
    quotas: BlessQuota[];
    /** the share at which a bar warns */
    warn?: number;
    /** the language of the numbers */
    locale?: string;
    labels?: Partial<BlessQuotaUsageLabels>;
    footer?: Snippet;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessQuotaUsage.css";

  let {
    expression,
    expressionMotion,
    quotas,
    warn = 0.8,
    locale = "en",
    labels,
    footer,
    class: className = "",
    ...rest
  }: BlessQuotaUsageProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessQuotaUsage");
  const text = $derived<BlessQuotaUsageLabels>({
    of: (u: string, l: string) => `${u} of ${l}`,
    almost: "Almost full",
    full: "Limit reached",
    ...(pack() as Partial<BlessQuotaUsageLabels>),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }));
  const rows = $derived(
    quotas.map((q) => {
      const share = q.limit > 0 ? q.used / q.limit : 0;
      const level = share >= 1 ? "full" : share >= warn ? "almost" : "ok";
      const unit = q.unit ? ` ${q.unit}` : "";
      const of = text.of(num.format(q.used), `${num.format(q.limit)}${unit}`);
      return { ...q, share, level, of, note: level === "ok" ? "" : text[level] };
    }),
  );
</script>

<div class={["bless-quota", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  {#each rows as q (q.label)}
    <div class={["bless-quota__row", `is-${q.level}`].join(" ")}>
      <div class="bless-quota__head">
        <span class="bless-quota__label">{q.label}</span>
        <span class="bless-quota__of">{q.of}</span>
      </div>
      <div
        class="bless-quota__track"
        role="meter"
        aria-label={q.label}
        aria-valuemin={0}
        aria-valuemax={q.limit}
        aria-valuenow={Math.min(q.used, q.limit)}
        aria-valuetext={[q.of, q.note].filter(Boolean).join(", ")}
      >
        <span class="bless-quota__bar" style:inline-size={`${Math.min(100, q.share * 100)}%`}
        ></span>
      </div>
      {#if q.note}
        <span class="bless-quota__note" aria-hidden="true">{q.note}</span>
      {/if}
    </div>
  {/each}
  {#if footer}
    <div class="bless-quota__footer">{@render footer()}</div>
  {/if}
</div>
