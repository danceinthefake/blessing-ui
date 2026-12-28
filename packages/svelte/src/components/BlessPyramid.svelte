<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPyramidRow {
    /** the name of the row, in the middle, for example "25–34" */
    label: string;
    left: number;
    right: number;
  }

  export interface BlessPyramidLabels {
    left: string;
    right: string;
    row: string;
  }

  export interface BlessPyramidProps extends BlessExpressionOptions {
    data: BlessPyramidRow[];
    /** the colors of the left and the right bars */
    colors?: [string, string];
    /** text for one value, for example `(v) => v + "%"` */
    format?: (v: number) => string;
    /** names the chart and its table for screen readers */
    label?: string;
    labels?: Partial<BlessPyramidLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessPyramid.css";

  let {
    expression,
    expressionMotion,
    data,
    colors = ["chart-1", "chart-2"],
    format,
    label = "Chart",
    labels,
    class: className = "",
    ...rest
  }: BlessPyramidProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const pack = useLabelPack("BlessPyramid");
  const text = $derived<BlessPyramidLabels>({
    left: "Left",
    right: "Right",
    row: "Group",
    ...(pack() as Partial<BlessPyramidLabels>),
    ...labels,
  });

  const fmt = $derived(format ?? numberText);
  // both sides share one scale, so equal values have equal bars
  const max = $derived(Math.max(1, ...data.flatMap((r) => [r.left, r.right])));

  function share(v: number): number {
    return Math.max(0, v) / max;
  }
</script>

<figure
  class={["bless-pyramid", className].filter(Boolean).join(" ")}
  style:--_l={chartColor(colors[0], 0)}
  style:--_r={chartColor(colors[1], 1)}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div class="bless-pyramid__legend" aria-hidden="true">
    <span><i class="is-left"></i>{text.left}</span>
    <span><i class="is-right"></i>{text.right}</span>
  </div>
  <div class="bless-pyramid__rows" aria-hidden="true">
    {#each data as r (r.label)}
      <div class="bless-pyramid__row">
        <div class="bless-pyramid__side is-left">
          <span class="bless-pyramid__value">{fmt(r.left)}</span>
          <span class="bless-pyramid__bar" style:--_w={share(r.left)}></span>
        </div>
        <span class="bless-pyramid__label">{r.label}</span>
        <div class="bless-pyramid__side is-right">
          <span class="bless-pyramid__bar" style:--_w={share(r.right)}></span>
          <span class="bless-pyramid__value">{fmt(r.right)}</span>
        </div>
      </div>
    {/each}
  </div>
  <div class="bless-sr">
    <table>
      <caption>{label}</caption>
      <thead>
        <tr>
          <th scope="col">{text.row}</th>
          <th scope="col">{text.left}</th>
          <th scope="col">{text.right}</th>
        </tr>
      </thead>
      <tbody>
        {#each data as r (r.label)}
          <tr>
            <th scope="row">{r.label}</th>
            <td>{fmt(r.left)}</td>
            <td>{fmt(r.right)}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</figure>
