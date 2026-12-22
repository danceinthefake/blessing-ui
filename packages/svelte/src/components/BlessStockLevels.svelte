<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessStockItem {
    sku: string;
    name: string;
    location?: string;
    onHand: number;
    reserved?: number;
    reorderAt: number;
    unit?: string;
  }

  export type BlessStockState = "ok" | "low" | "out";

  export function stockState(i: BlessStockItem): { available: number; state: BlessStockState } {
    const available = Math.max(0, i.onHand - (i.reserved ?? 0));
    return { available, state: available === 0 ? "out" : available <= i.reorderAt ? "low" : "ok" };
  }

  export interface BlessStockLevelsProps extends BlessExpressionOptions {
    items: BlessStockItem[];
    locale?: string;
    labels?: Partial<
      Record<BlessStockState, string> & {
        title: string;
        sku: string;
        item: string;
        location: string;
        onHand: string;
        reserved: string;
        available: string;
        reorder: string;
        state: string;
        onlyLow: string;
        count: (low: number, total: number) => string;
      }
    >;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessStockLevels.css";

  const ORDER: Record<BlessStockState, number> = { out: 0, low: 1, ok: 2 };
  const MARK: Record<BlessStockState, string> = { ok: "✓", low: "!", out: "✕" };

  let {
    expression,
    expressionMotion,
    items,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessStockLevelsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessStockLevels");
  const text = $derived({
    title: "Stock levels",
    sku: "SKU",
    item: "Item",
    location: "Location",
    onHand: "On hand",
    reserved: "Reserved",
    available: "Available",
    reorder: "Reorder at",
    state: "State",
    ok: "In stock",
    low: "Low",
    out: "Out of stock",
    onlyLow: "Show only items to reorder",
    count: (l: number, t: number) => `${l} of ${t} items need a reorder`,
    ...(pack() as object),
    ...labels,
  });

  const num = $derived(new Intl.NumberFormat(locale));
  let onlyLow = $state(false);

  const rows = $derived(
    items
      .map((i) => ({ ...i, ...stockState(i) }))
      .filter((r) => !onlyLow || r.state !== "ok")
      .sort((a, b) => ORDER[a.state] - ORDER[b.state]),
  );

  const lowCount = $derived(items.filter((i) => stockState(i).state !== "ok").length);
</script>

<div class={["bless-stock", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-stock__bar">
    <p class="bless-stock__count" role="status">{text.count(lowCount, items.length)}</p>
    <label class="bless-stock__filter">
      <input bind:checked={onlyLow} type="checkbox" />
      {text.onlyLow}
    </label>
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scroll box takes focus, so that a keyboard can scroll it) -->
  <div class="bless-stock__scroll" role="region" aria-label={text.title} tabindex="0">
    <table class="bless-stock__table">
      <thead>
        <tr>
          <th scope="col">{text.sku}</th>
          <th scope="col">{text.item}</th>
          <th scope="col">{text.location}</th>
          <th scope="col">{text.onHand}</th>
          <th scope="col">{text.reserved}</th>
          <th scope="col">{text.available}</th>
          <th scope="col">{text.reorder}</th>
          <th scope="col">{text.state}</th>
        </tr>
      </thead>
      <tbody class="bless-stagger">
        {#each rows as r (r.sku)}
          <tr class="is-{r.state}">
            <td class="bless-stock__sku">{r.sku}</td>
            <th scope="row">{r.name}</th>
            <td>{r.location ?? "—"}</td>
            <td>{num.format(r.onHand)}</td>
            <td>{num.format(r.reserved ?? 0)}</td>
            <td class="bless-stock__free">
              {r.unit ? `${num.format(r.available)} ${r.unit}` : num.format(r.available)}
            </td>
            <td>{num.format(r.reorderAt)}</td>
            <td class="bless-stock__state">
              <span aria-hidden="true">{MARK[r.state]}</span>
              {text[r.state]}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>
