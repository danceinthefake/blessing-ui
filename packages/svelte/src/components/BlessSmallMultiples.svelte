<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessMultiple {
    label: string;
    values: number[];
    color?: string;
  }

  export interface BlessSmallMultiplesLabels {
    item: string;
    scale: (lo: string, hi: string) => string;
  }

  export interface BlessSmallMultiplesProps extends BlessExpressionOptions {
    series: BlessMultiple[];
    steps?: string[];
    height?: number;
    format?: (v: number) => string;
    label?: string;
    labels?: Partial<BlessSmallMultiplesLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { niceTicks, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessSparkline from "./BlessSparkline.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessSmallMultiples.css";

  let {
    expression,
    expressionMotion,
    series,
    steps,
    height = 56,
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessSmallMultiplesProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessSmallMultiples");
  const text = $derived<BlessSmallMultiplesLabels>({
    item: "Item",
    scale: (lo: string, hi: string) => `All charts share one scale: ${lo} to ${hi}`,
    ...(pack() as Partial<BlessSmallMultiplesLabels>),
    ...labels,
  });
  const fmt = $derived(format ?? numberText);

  const ticks = $derived.by(() => {
    const vs = series.flatMap((s) => s.values).filter(Number.isFinite);
    return vs.length ? niceTicks(Math.min(0, ...vs), Math.max(...vs), 2) : [0, 1];
  });
  const lo = $derived(ticks[0]!);
  const hi = $derived(ticks.at(-1)!);
  const cols = $derived(Math.max(0, ...series.map((s) => s.values.length)));
</script>

<figure
  class={["bless-multiples", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <p class="bless-multiples__scale">{text.scale(fmt(lo), fmt(hi))}</p>
  <ul class="bless-stagger bless-multiples__grid" aria-hidden="true">
    {#each series as s, i (s.label)}
      <li class="bless-multiples__cell">
        <span class="bless-multiples__head">
          <span class="bless-multiples__name">{s.label}</span>
          <strong class="bless-multiples__last">
            {s.values.length ? fmt(s.values.at(-1)!) : "–"}
          </strong>
        </span>
        <BlessSparkline
          data={s.values}
          min={lo}
          max={hi}
          {height}
          width={200}
          color={s.color ?? `chart-${(i % 5) + 1}`}
          fill
          dot
          class="bless-multiples__spark"
        />
      </li>
    {/each}
  </ul>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.item}</th>
          {#each Array.from({ length: cols }, (_, k) => k + 1) as k (k)}
            <th scope="col">{steps?.[k - 1] ?? k}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each series as s (s.label)}
          <tr>
            <th scope="row">{s.label}</th>
            {#each Array.from({ length: cols }, (_, k) => k + 1) as k (k)}
              <td>{s.values[k - 1] === undefined ? "–" : fmt(s.values[k - 1]!)}</td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
