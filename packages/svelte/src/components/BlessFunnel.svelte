<script module lang="ts">
  import type { BlessFunnelStage } from "@blessing-ui/core/helpers/funnel";

  export type { BlessFunnelStage } from "@blessing-ui/core/helpers/funnel";

  export interface BlessFunnelLabels {
    ofPrev: (n: string) => string;
    ofFirst: (n: string) => string;
  }

  export interface BlessFunnelProps {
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
  import { funnelRows } from "@blessing-ui/core/helpers/funnel";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFunnel.css";

  let {
    stages,
    format,
    color = "chart-1",
    label = "Funnel",
    labels,
    class: className = "",
    style = "",
    ...rest
  }: BlessFunnelProps = $props();

  const pack = useLabelPack("BlessFunnel");
  const fmt = (v: number) => (format ?? String)(v);
  const text = $derived<BlessFunnelLabels>({
    ofPrev: (n: string) => `${n}% of the step before`,
    ofFirst: (n: string) => `${n}% of the start`,
    ...(pack() as Partial<BlessFunnelLabels>),
    ...labels,
  });
  const rows = $derived(funnelRows(stages));
  const colour = $derived(
    /^[a-z0-9-]+$/i.test(color) ? `var(--bless-color-${color})` : color,
  );
  const mergedStyle = $derived(style ? `--_c:${colour};${style}` : `--_c:${colour}`);
</script>

<ol
  class={["bless-funnel", className].filter(Boolean).join(" ")}
  aria-label={label}
  style={mergedStyle}
  {...rest}
>
  {#each rows as r, i (i)}
    <li class="bless-funnel__row">
      <span class="bless-funnel__label">{r.label}</span>
      <span class="bless-funnel__track" aria-hidden="true"
        ><span class="bless-funnel__bar" style:inline-size={`${r.width}%`}></span></span
      >
      <span class="bless-funnel__value">{fmt(r.value)}</span>
      <span class="bless-funnel__rate">
        {r.ofPrev === null ? text.ofFirst("100") : text.ofPrev(String(r.ofPrev))}
      </span>
    </li>
  {/each}
</ol>
