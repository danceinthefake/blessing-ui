<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessFunnelStage } from "@blessing-ui/core/helpers/funnel";

  export type { BlessFunnelStage } from "@blessing-ui/core/helpers/funnel";

  export interface BlessFunnelLabels {
    ofPrev: (n: string) => string;
    ofFirst: (n: string) => string;
  }

  export interface BlessFunnelProps extends BlessExpressionOptions {
    /** the stages from widest to narrowest, for example visits, sign-ups, purchases */
    stages: BlessFunnelStage[];
    /** text for one value, for example `(v) => v.toLocaleString()` */
    format?: (v: number) => string;
    /** a token name (`chart-2`, `success`...) or any CSS color */
    color?: string;
    /** names the funnel for screen readers */
    label?: string;
    /** words for the rates: `ofPrev(n)` and `ofFirst(n)` */
    labels?: Partial<BlessFunnelLabels>;
    class?: string;
    style?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { funnelRows } from "@blessing-ui/core/helpers/funnel";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFunnel.css";

  let {
    expression,
    expressionMotion,
    stages,
    format,
    color = "chart-1",
    label = "Funnel",
    labels,
    class: className = "",
    style = "",
    ...rest
  }: BlessFunnelProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessFunnel");
  const fmt = (v: number) => (format ?? String)(v);
  const text = $derived<BlessFunnelLabels>({
    ofPrev: (n: string) => `${n}% of the step before`,
    ofFirst: (n: string) => `${n}% of the start`,
    ...(pack() as Partial<BlessFunnelLabels>),
    ...labels,
  });
  const rows = $derived(funnelRows(stages));
  const colour = $derived(/^[a-z0-9-]+$/i.test(color) ? `var(--bless-color-${color})` : color);
  const mergedStyle = $derived(style ? `--_c:${colour};${style}` : `--_c:${colour}`);
</script>

<ol
  class={["bless-funnel", className].filter(Boolean).join(" ")}
  aria-label={label}
  style={mergedStyle}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  {#each rows as r, i (i)}
    <li class="bless-funnel__row">
      <span class="bless-funnel__label">{r.label}</span>
      <span class="bless-funnel__track" aria-hidden="true">
        <span class="bless-funnel__bar" style:inline-size={`${r.width}%`}></span>
      </span>
      <span class="bless-funnel__value">{fmt(r.value)}</span>
      <span class="bless-funnel__rate">
        {r.ofPrev === null ? text.ofFirst("100") : text.ofPrev(String(r.ofPrev))}
      </span>
    </li>
  {/each}
</ol>
