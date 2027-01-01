<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessGradeTask {
    id: string;
    title: string;
    /** the top score, 100 if not set */
    max?: number;
  }

  /** scores by student id, then by assignment id; a missing key is missing work */
  export type BlessScores = Record<string, Record<string, number | null | undefined>>;

  export interface BlessGradebookLabels {
    caption: string;
    student: string;
    average: string;
    classAverage: string;
    missing: string;
    low: string;
    scoreOf: (student: string, task: string) => string;
    outOf: (max: number) => string;
  }

  export interface BlessGradebookProps extends BlessExpressionOptions {
    students: { id: string; name: string }[];
    assignments: BlessGradeTask[];
    value?: BlessScores;
    /** let the teacher type scores */
    editable?: boolean;
    /** the average in percent under which a student needs help */
    pass?: number;
    locale?: string;
    labels?: Partial<BlessGradebookLabels>;
    onchange?: (scores: BlessScores) => void;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessGradebook.css";

  let {
    expression,
    expressionMotion,
    students,
    assignments,
    value = $bindable<BlessScores>({}),
    editable = false,
    pass = 60,
    locale = "en",
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessGradebookProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessGradebook");
  const text = $derived<BlessGradebookLabels>({
    caption: "Gradebook",
    student: "Student",
    average: "Average",
    classAverage: "Class average",
    missing: "Missing",
    low: "below pass",
    scoreOf: (s: string, t: string) => `${t} score for ${s}`,
    outOf: (m: number) => `out of ${m}`,
    ...(pack() as Partial<BlessGradebookLabels>),
    ...labels,
  });

  const max = (t: BlessGradeTask) => t.max ?? 100;
  const get = (s: string, t: string) => value[s]?.[t];
  const pctFmt = $derived(
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 }),
  );

  /** the mean of the shares, with missing work as zero */
  function average(cells: { v: number | null | undefined; max: number }[]) {
    return cells.length ? cells.reduce((a, c) => a + (c.v ?? 0) / c.max, 0) / cells.length : 0;
  }

  const rows = $derived(
    students.map((s) => {
      const avg = average(assignments.map((t) => ({ v: get(s.id, t.id), max: max(t) })));
      return { s, avg, low: avg * 100 < pass };
    }),
  );

  const columns = $derived(
    assignments.map((t) => {
      const got = students.map((s) => get(s.id, t.id)).filter((v): v is number => v != null);
      return got.length ? got.reduce((a, b) => a + b, 0) / got.length / max(t) : undefined;
    }),
  );

  function set(s: string, t: BlessGradeTask, raw: string) {
    const v = raw === "" ? null : Math.min(max(t), Math.max(0, Number(raw)));
    const next: BlessScores = { ...value, [s]: { ...value[s], [t.id]: v } };
    value = next;
    onchange?.(next);
  }
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
  class={["bless-grades", className].filter(Boolean).join(" ")}
  tabindex={0}
  role="group"
  aria-label={text.caption}
  {...rest}
  {...expressionFrame()}
>
  <table>
    <caption class="bless-sr">
      {text.caption}
    </caption>
    <thead>
      <tr>
        <th scope="col">{text.student}</th>
        {#each assignments as t (t.id)}
          <th scope="col" class="is-num">
            {t.title}
            <span class="bless-grades__max">{text.outOf(max(t))}</span>
          </th>
        {/each}
        <th scope="col" class="is-num">{text.average}</th>
      </tr>
    </thead>
    <tbody>
      {#each rows as r (r.s.id)}
        <tr>
          <th scope="row">{r.s.name}</th>
          {#each assignments as t (t.id)}
            {@const cell = get(r.s.id, t.id)}
            <td class={["is-num", cell == null ? "is-missing" : ""].filter(Boolean).join(" ")}>
              {#if editable}
                <input
                  type="number"
                  inputmode="decimal"
                  min={0}
                  max={max(t)}
                  value={cell ?? ""}
                  placeholder={text.missing}
                  aria-label={text.scoreOf(r.s.name, t.title)}
                  onfocus={(e) =>
                    e.currentTarget
                      .closest("td")
                      ?.scrollIntoView?.({
                        block: "nearest",
                        inline: "nearest",
                        behavior: "instant",
                      })}
                  onchange={(e) => set(r.s.id, t, (e.currentTarget as HTMLInputElement).value)}
                />
              {:else}
                {cell ?? text.missing}
              {/if}
            </td>
          {/each}
          <td
            class={["is-num", "bless-grades__avg", r.low ? "is-low" : ""].filter(Boolean).join(" ")}
          >
            {#if r.low}<span aria-hidden="true">{"▼ "}</span>{/if}{pctFmt.format(
              r.avg,
            )}{#if r.low}<span class="bless-sr">, {text.low}</span>{/if}
          </td>
        </tr>
      {/each}
    </tbody>
    <tfoot>
      <tr>
        <th scope="row">{text.classAverage}</th>
        {#each columns as c, i (i)}
          <td class="is-num">
            {c == null ? "–" : pctFmt.format(c)}
          </td>
        {/each}
        <td class="is-num">
          {pctFmt.format(rows.reduce((a, r) => a + r.avg, 0) / (rows.length || 1))}
        </td>
      </tr>
    </tfoot>
  </table>
</div>
