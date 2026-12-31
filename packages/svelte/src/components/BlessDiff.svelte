<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  import type { BlessLabelsFull } from "@blessing-ui/core/locales/types";

  export interface BlessDiffProps extends BlessExpressionOptions {
    /** the old text */
    a: string;
    /** the new text */
    b: string;
    mode?: "inline" | "split";
    /** unchanged lines kept around each change; the rest fold away. Leave out to show everything */
    context?: number;
    lineNumbers?: boolean;
    labelA?: string;
    labelB?: string;
    label?: string;
    labels?: Partial<BlessLabelsFull["BlessDiff"]>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useLabelPack } from "../runes/useLabels.svelte";
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { diffLines, type DiffRow } from "@blessing-ui/core/utils/diffLines";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessDiff.css";

  let {
    expression,
    expressionMotion,
    a,
    b,
    mode = "inline",
    context,
    lineNumbers = true,
    labelA,
    labelB,
    label,
    labels,
    class: className = "",
    ...rest
  }: BlessDiffProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  type Item =
    | { kind: "row"; row: DiffRow }
    | { kind: "pair"; left?: DiffRow; right?: DiffRow }
    | { kind: "fold"; id: number; count: number };

  const sign = { same: "", add: "+", del: "−" } as const;
  const pack = useLabelPack("BlessDiff");
  const text = $derived<BlessLabelsFull["BlessDiff"]>({
    changes: "Changes",
    before: "Before",
    after: "After",
    added: "added",
    removed: "removed",
    summary: (added, removed) =>
      `${added} ${added === 1 ? "line" : "lines"} added, ${removed} removed`,
    expand: (count) => `Show ${count} unchanged ${count === 1 ? "line" : "lines"}`,
    ...pack(),
    ...labels,
  });
  const word = $derived({ same: "", add: text.added, del: text.removed });

  const rows = $derived(diffLines(a, b));
  const added = $derived(rows.filter((r) => r.type === "add").length);
  const removed = $derived(rows.filter((r) => r.type === "del").length);

  /** rows after folding long unchanged runs; `open` holds the folds the reader expanded */
  let open = $state.raw(new Set<number>());

  const flat = $derived.by(() => {
    const out = rows.map((row) => ({ row, hide: false, id: -1 }));
    if (context == null) return out;
    let i = 0;
    let id = 0;
    while (i < out.length) {
      if (out[i]!.row.type !== "same") {
        i++;
        continue;
      }
      let j = i;
      while (j < out.length && out[j]!.row.type === "same") j++;
      const from = i === 0 ? i : i + context;
      const to = j === out.length ? j : j - context;
      if (to - from > 1 && !open.has(id)) {
        for (let k = from; k < to; k++) {
          out[k]!.hide = true;
          out[k]!.id = id;
        }
      }
      id++;
      i = j;
    }
    return out;
  });

  const items = $derived.by<Item[]>(() => {
    const out: Item[] = [];
    const seen = new Set<number>();
    const pending = { del: [] as DiffRow[], add: [] as DiffRow[] };
    const flush = () => {
      if (mode === "inline") {
        for (const r of [...pending.del, ...pending.add]) out.push({ kind: "row", row: r });
      } else {
        const n = Math.max(pending.del.length, pending.add.length);
        for (let k = 0; k < n; k++) {
          out.push({ kind: "pair", left: pending.del[k], right: pending.add[k] });
        }
      }
      pending.del = [];
      pending.add = [];
    };

    for (const { row, hide, id } of flat) {
      if (hide) {
        flush();
        if (!seen.has(id)) {
          seen.add(id);
          out.push({
            kind: "fold",
            id,
            count: flat.filter((f) => f.id === id && f.hide).length,
          });
        }
      } else if (row.type === "del") {
        pending.del.push(row);
      } else if (row.type === "add") {
        pending.add.push(row);
      } else {
        flush();
        out.push(
          mode === "inline" ? { kind: "row", row } : { kind: "pair", left: row, right: row },
        );
      }
    }
    flush();
    return out;
  });

  const cols = $derived(lineNumbers ? 4 : 2);

  function expand(id: number, button: HTMLButtonElement) {
    // Keep keyboard focus in the comparison when the fold button disappears.
    button.closest<HTMLElement>(".bless-diff__scroll")?.focus({ preventScroll: true });
    open = new Set(open).add(id);
  }
</script>

<figure
  class={["bless-diff", `bless-diff--${mode}`, className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <figcaption class="bless-diff__head">
    <span class="bless-diff__title">{label ?? text.changes}</span>
    <span class="bless-diff__count">
      <span class="bless-diff__plus" aria-hidden="true">+{added}</span>
      <span class="bless-diff__minus" aria-hidden="true">−{removed}</span>
      <span class="bless-diff__sr bless-sr">{text.summary(added, removed)}</span>
    </span>
  </figcaption>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="bless-diff__scroll" tabindex="0" role="region" aria-label={label ?? text.changes}>
    <table class="bless-diff__table">
      {#if mode === "split"}
        <thead class="bless-diff__cols">
          <tr>
            {#if lineNumbers}
              <th aria-hidden="true"></th>
            {/if}
            <th scope="col">{labelA ?? text.before}</th>
            {#if lineNumbers}
              <th aria-hidden="true"></th>
            {/if}
            <th scope="col">{labelB ?? text.after}</th>
          </tr>
        </thead>
      {/if}
      <tbody>
        {#each items as it, n (n)}
          {#if it.kind === "fold"}
            <tr class="bless-diff__fold">
              <td colspan={cols}>
                <button type="button" onclick={(event) => expand(it.id, event.currentTarget)}>
                  {text.expand(it.count)}
                </button>
              </td>
            </tr>
          {:else if it.kind === "row"}
            <tr class={`bless-diff__row bless-diff__row--${it.row.type}`}>
              {#if lineNumbers}
                <td class="bless-diff__no" aria-hidden="true">{it.row.a}</td>
                <td class="bless-diff__no" aria-hidden="true">{it.row.b}</td>
              {/if}
              <td class="bless-diff__sign" aria-label={word[it.row.type] || undefined}>
                {sign[it.row.type]}
              </td>
              <td class="bless-diff__text">{it.row.text}</td>
            </tr>
          {:else}
            <tr class="bless-diff__row">
              {#each [it.left, it.right] as side, k (k)}
                {#if lineNumbers}
                  <td class="bless-diff__no" aria-hidden="true">
                    {k ? side?.b : side?.a}
                  </td>
                {/if}
                <td
                  class={[
                    "bless-diff__text",
                    side && side.type !== "same"
                      ? `bless-diff__cell--${side.type}`
                      : !side
                        ? "bless-diff__cell--empty"
                        : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-label={side && side.type !== "same"
                    ? `${word[side.type]}: ${side.text}`
                    : undefined}
                >
                  {side?.text}
                </td>
              {/each}
            </tr>
          {/if}
        {/each}
      </tbody>
    </table>
  </div>
</figure>
