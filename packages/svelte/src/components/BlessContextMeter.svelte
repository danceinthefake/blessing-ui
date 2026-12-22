<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessContextPart {
    label: string;
    tokens: number;
    color?: string;
  }

  export interface BlessContextMeterLabels {
    title: string;
    free: string;
    used: (used: string, max: string, share: string) => string;
  }

  export interface BlessContextMeterProps extends BlessExpressionOptions {
    parts: BlessContextPart[];
    max: number;
    warn?: number;
    labels?: Partial<BlessContextMeterLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { chartColor } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessPopover from "./BlessPopover.svelte";
  import "@blessing-ui/core/styles/components/BlessContextMeter.css";

  let {
    expression,
    expressionMotion,
    parts,
    max,
    warn = 0.8,
    labels,
    class: className = "bless-ctx__panel",
    ...rest
  }: BlessContextMeterProps = $props();

  const pack = useLabelPack("BlessContextMeter");
  const text = $derived<BlessContextMeterLabels>({
    title: "Context window",
    free: "Free",
    used: (u: string, m: string, s: string) => `${s} of the context used: ${u} of ${m} tokens`,
    ...(pack() as Partial<BlessContextMeterLabels>),
    ...labels,
  });

  const tokens = new Intl.NumberFormat(undefined, {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const pct = new Intl.NumberFormat(undefined, { style: "percent", maximumFractionDigits: 0 });

  const used = $derived(parts.reduce((n, p) => n + Math.max(0, p.tokens), 0));
  const share = $derived(max > 0 ? Math.min(1, used / max) : 0);
  const level = $derived(share >= 0.95 ? "danger" : share >= warn ? "warning" : "ok");
  const rows = $derived(
    parts.map((p, i) => ({
      ...p,
      color: chartColor(p.color, i),
      share: max > 0 ? p.tokens / max : 0,
    })),
  );

  let open = $state(false);
  const R = 7;
  const C = 2 * Math.PI * R;
</script>

<BlessPopover
  bind:open
  placement="top"
  title={text.title}
  class={className}
  {...rest}
  {expression}
  {expressionMotion}
>
  {#snippet anchor()}
    <button
      type="button"
      class={["bless-ctx", `bless-ctx--${level}`].join(" ")}
      aria-label={text.used(tokens.format(used), tokens.format(max), pct.format(share))}
      aria-expanded={open}
    >
      <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true">
        <circle class="bless-ctx__track" cx="9" cy="9" r={R} />
        <circle
          class="bless-ctx__fill"
          cx="9"
          cy="9"
          r={R}
          stroke-dasharray={`${share * C} ${C}`}
        />
      </svg>
      <span class="bless-ctx__pct" aria-hidden="true">{pct.format(share)}</span>
    </button>
  {/snippet}
  <div class="bless-ctx__bar" aria-hidden="true">
    {#each rows as r (r.label)}
      <span style={`inline-size: ${r.share * 100}%; background: ${r.color}`}></span>
    {/each}
  </div>
  <dl class="bless-ctx__list">
    {#each rows as r (r.label)}
      <div>
        <dt><i style={`background: ${r.color}`} aria-hidden="true"></i>{r.label}</dt>
        <dd>{tokens.format(r.tokens)}</dd>
      </div>
    {/each}
    <div>
      <dt><i class="is-free" aria-hidden="true"></i>{text.free}</dt>
      <dd>{tokens.format(Math.max(0, max - used))}</dd>
    </div>
  </dl>
  <p class="bless-ctx__sum">{tokens.format(used)} / {tokens.format(max)}</p>
</BlessPopover>
