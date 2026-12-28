<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessHeatmapProps extends BlessExpressionOptions {
    /** the names of the rows, down the start edge */
    rows: string[];
    /** the names of the columns, along the top */
    columns: string[];
    /** `values[row][column]`; `null` is a cell with no data */
    values: (number | null | undefined)[][];
    /** a token name or any CSS color for the highest value */
    color?: string;
    /** text for one value, for example `(v) => v + " plays"` */
    format?: (v: number) => string;
    /** names the table */
    label?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpression, expressionAttributes } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/data-expressions.css";
  import { chartColor, numberText } from "@blessing-ui/core/helpers/chart";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessHeatmap.css";

  let {
    expression,
    expressionMotion,
    rows,
    columns,
    values,
    color = "chart-1",
    format,
    label = "Heatmap",
    class: className = "",
    ...rest
  }: BlessHeatmapProps = $props();

  const readExpression = useExpression(() => ({ expression, expressionMotion }));
  const appearance = $derived(expressionAttributes(readExpression()));

  const fmt = $derived(format ?? numberText);
  const all = $derived(
    values.flat().filter((v): v is number => typeof v === "number" && Number.isFinite(v)),
  );
  const lo = $derived(all.length ? Math.min(...all) : 0);
  const hi = $derived(all.length ? Math.max(...all) : 0);
  // the share of the color: 12% for the lowest value, so it still differs from a cell with no data
  const mix = (v: number) => Math.round(12 + 88 * (hi === lo ? 1 : (v - lo) / (hi - lo)));
  const cell = (r: number, c: number) => {
    const v = values[r]?.[c];
    return typeof v === "number" && Number.isFinite(v) ? v : undefined;
  };
  const base = $derived(chartColor(color, 0));
</script>

<figure
  class={["bless-heatmap", className].filter(Boolean).join(" ")}
  {...rest}
  {...appearance}
  data-bless-view="chart"
>
  <div class="bless-heatmap__scroll">
    <table class="bless-heatmap__table" style={`--_c:${base}`}>
      <caption class="bless-sr">
        {label}
      </caption>
      <thead>
        <tr>
          <td></td>
          {#each columns as col, c (c)}
            <th scope="col">{col}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each rows as row, r (r)}
          <tr>
            <th scope="row">{row}</th>
            {#each columns as col, c (c)}
              {@const v = cell(r, c)}
              <td
                class={["bless-heatmap__cell", v === undefined ? "bless-heatmap__cell--empty" : ""]
                  .filter(Boolean)
                  .join(" ")}
                style={v === undefined ? undefined : `--_m:${mix(v)}%`}
                title={`${row} · ${col}: ${v === undefined ? "–" : fmt(v)}`}
              >
                <span class="bless-sr">{v === undefined ? "–" : fmt(v)}</span>
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
  {#if all.length}
    <figcaption class="bless-heatmap__legend" aria-hidden="true">
      <span>{fmt(lo)}</span>
      <span class="bless-heatmap__ramp" style={`--_c:${base}`}></span>
      <span>{fmt(hi)}</span>
    </figcaption>
  {/if}
</figure>
