<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessJournalLine {
    id: string;
    account: string;
    debit?: number;
    credit?: number;
    memo?: string;
  }

  export function journalTotals(lines: BlessJournalLine[]) {
    const cents = (n: number) => Math.round(n * 100);
    const debit = lines.reduce((n, l) => n + cents(l.debit ?? 0), 0);
    const credit = lines.reduce((n, l) => n + cents(l.credit ?? 0), 0);
    return {
      debit: debit / 100,
      credit: credit / 100,
      difference: (debit - credit) / 100,
      balanced: debit === credit && debit > 0,
    };
  }

  export interface BlessJournalEntryProps extends BlessExpressionOptions {
    accounts: { code: string; name: string }[];
    lines?: BlessJournalLine[];
    currency?: string;
    locale?: string;
    onpost?: (lines: BlessJournalLine[]) => void;
    labels?: Partial<{
      title: string;
      account: string;
      debit: string;
      credit: string;
      memo: string;
      pick: string;
      add: string;
      remove: (row: number) => string;
      field: (what: string, row: number) => string;
      total: string;
      balanced: string;
      off: (amount: string, side: string) => string;
      post: string;
    }>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import BlessButton from "./BlessButton.svelte";
  import "@blessing-ui/core/styles/components/BlessJournalEntry.css";

  let {
    expression,
    expressionMotion,
    accounts,
    lines = $bindable<BlessJournalLine[]>([]),
    currency = "USD",
    locale = "en",
    onpost,
    labels,
    class: className = "",
    ...rest
  }: BlessJournalEntryProps = $props();

  const expressionFrame = useExpressionFrame("text", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessJournalEntry");
  const text = $derived({
    title: "Journal entry",
    account: "Account",
    debit: "Debit",
    credit: "Credit",
    memo: "Memo",
    pick: "Pick an account",
    add: "Add a line",
    remove: (r: number) => `Remove line ${r}`,
    field: (w: string, r: number) => `${w}, line ${r}`,
    total: "Total",
    balanced: "Balanced",
    off: (a: string, side: string) => `Not balanced: ${a} more on the ${side} side`,
    post: "Post the entry",
    ...pack(),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const totals = $derived(journalTotals(lines));
  const ready = $derived(totals.balanced && lines.filter((l) => l.account).length >= 2);
  const status = $derived(
    totals.balanced
      ? text.balanced
      : text.off(
          money.format(Math.abs(totals.difference)),
          (totals.difference > 0 ? text.debit : text.credit).toLowerCase(),
        ),
  );

  let seq = 0;

  function patch(id: string, p: Partial<BlessJournalLine>) {
    lines = lines.map((l) => (l.id === id ? { ...l, ...p } : l));
  }

  function amount(id: string, side: "debit" | "credit", e: Event) {
    const v = Math.max(0, (e.currentTarget as HTMLInputElement).valueAsNumber || 0) || undefined;
    const other = side === "debit" ? "credit" : "debit";
    patch(id, v ? { [side]: v, [other]: undefined } : { [side]: undefined });
  }

  function add() {
    lines = [...lines, { id: `j${Date.now().toString(36)}${seq++}`, account: "" }];
  }

  function remove(id: string) {
    lines = lines.filter((l) => l.id !== id);
  }
</script>

<div
  class={["bless-journal", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
  <div class="bless-journal__scroll" role="region" aria-label={text.title} tabindex="0">
    <table class="bless-journal__table">
      <thead>
        <tr>
          <th scope="col">{text.account}</th>
          <th scope="col">{text.debit}</th>
          <th scope="col">{text.credit}</th>
          <th scope="col">{text.memo}</th>
          <td></td>
        </tr>
      </thead>
      <tbody>
        {#each lines as l, i (l.id)}
          <tr>
            <td>
              <select
                value={l.account}
                aria-label={text.field(text.account, i + 1)}
                onchange={(e) =>
                  patch(l.id, { account: (e.currentTarget as HTMLSelectElement).value })}
              >
                <option value="" disabled>{text.pick}</option>
                {#each accounts as a (a.code)}
                  <option value={a.code}>{a.code} · {a.name}</option>
                {/each}
              </select>
            </td>
            <td>
              <input
                type="number"
                min="0"
                step="any"
                value={l.debit ?? ""}
                aria-label={text.field(text.debit, i + 1)}
                onchange={(e) => amount(l.id, "debit", e)}
              />
            </td>
            <td>
              <input
                type="number"
                min="0"
                step="any"
                value={l.credit ?? ""}
                aria-label={text.field(text.credit, i + 1)}
                onchange={(e) => amount(l.id, "credit", e)}
              />
            </td>
            <td>
              <input
                class="is-text"
                value={l.memo ?? ""}
                aria-label={text.field(text.memo, i + 1)}
                onchange={(e) => patch(l.id, { memo: (e.currentTarget as HTMLInputElement).value })}
              />
            </td>
            <td>
              <button
                type="button"
                class="bless-journal__x"
                aria-label={text.remove(i + 1)}
                title={text.remove(i + 1)}
                onclick={() => remove(l.id)}
              >
                ✕
              </button>
            </td>
          </tr>
        {/each}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">{text.total}</th>
          <td>{money.format(totals.debit)}</td>
          <td>{money.format(totals.credit)}</td>
          <td colspan="2"></td>
        </tr>
      </tfoot>
    </table>
  </div>
  <div class="bless-journal__foot">
    <button type="button" class="bless-journal__add" onclick={add}>+ {text.add}</button>
    <p
      class={["bless-journal__status", totals.balanced ? "is-ok" : ""].filter(Boolean).join(" ")}
      role="status"
    >
      <span aria-hidden="true">{totals.balanced ? "✓" : "≠"}</span>
      {status}
    </p>
    <BlessButton disabled={!ready} onclick={() => onpost?.(lines)}>{text.post}</BlessButton>
  </div>
</div>
