<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessLineItem {
    id: string;
    product: string;
    quantity: number;
    /** for example "pcs" or "hour" */
    unit?: string;
    /** the price of one, before discount and tax */
    price: number;
    /** the discount in percent */
    discount?: number;
    /** the tax in percent */
    tax?: number;
  }

  /** The net amount of one line: quantity × price, less the discount. */
  export const lineNet = (l: BlessLineItem) => l.quantity * l.price * (1 - (l.discount ?? 0) / 100);

  /** Totals of the lines: gross, discount, net, tax, and total. */
  export function lineTotals(lines: BlessLineItem[]) {
    const gross = lines.reduce((n, l) => n + l.quantity * l.price, 0);
    const net = lines.reduce((n, l) => n + lineNet(l), 0);
    const tax = lines.reduce((n, l) => n + (lineNet(l) * (l.tax ?? 0)) / 100, 0);
    return { gross, discount: gross - net, net, tax, total: net + tax };
  }

  export interface BlessLineItemEditorLabels {
    title: string;
    product: string;
    quantity: string;
    unit: string;
    price: string;
    discount: string;
    tax: string;
    amount: string;
    add: string;
    remove: (row: number) => string;
    field: (what: string, row: number) => string;
    subtotal: string;
    discounts: string;
    taxes: string;
    total: string;
  }

  export interface BlessLineItemEditorProps extends BlessExpressionOptions {
    value?: BlessLineItem[];
    currency?: string;
    locale?: string;
    /** units to pick from */
    units?: string[];
    labels?: Partial<BlessLineItemEditorLabels>;
    class?: string;
    onchange?: (value: BlessLineItem[]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { tick } from "svelte";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessLineItemEditor.css";

  let {
    expression,
    expressionMotion,
    value = $bindable<BlessLineItem[]>([]),
    currency = "USD",
    locale = "en",
    units = ["pcs", "hour", "box", "kg"],
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessLineItemEditorProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessLineItemEditor");
  const text = $derived<BlessLineItemEditorLabels>({
    title: "Lines",
    product: "Product",
    quantity: "Qty",
    unit: "Unit",
    price: "Price",
    discount: "Disc. %",
    tax: "Tax %",
    amount: "Amount",
    add: "Add a line",
    remove: (r: number) => `Remove line ${r}`,
    field: (w: string, r: number) => `${w}, line ${r}`,
    subtotal: "Subtotal",
    discounts: "Discounts",
    taxes: "Tax",
    total: "Total",
    ...(pack() as Partial<BlessLineItemEditorLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const totals = $derived(lineTotals(value));

  let box = $state<HTMLElement | undefined>();
  let seq = 0;

  function patch(id: string, p: Partial<BlessLineItem>) {
    const next = value.map((l) => (l.id === id ? { ...l, ...p } : l));
    value = next;
    onchange?.(next);
  }

  function num(e: Event) {
    return Math.max(0, (e.currentTarget as HTMLInputElement).valueAsNumber || 0);
  }

  async function add() {
    const id = `l${Date.now().toString(36)}${seq++}`;
    const last = value.at(-1);
    const next: BlessLineItem[] = [
      ...value,
      { id, product: "", quantity: 1, unit: last?.unit ?? units[0], price: 0, tax: last?.tax },
    ];
    value = next;
    onchange?.(next);
    await tick();
    box?.querySelector<HTMLInputElement>(`[data-line="${id}"] input`)?.focus();
  }

  function remove(id: string) {
    const next = value.filter((l) => l.id !== id);
    value = next;
    onchange?.(next);
  }
</script>

<div
  bind:this={box}
  class={["bless-lines", className].filter(Boolean).join(" ")}
  {...rest}
  {...expressionFrame()}
>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="bless-lines__scroll" role="region" aria-label={text.title} tabindex={0}>
    <table class="bless-lines__table">
      <thead>
        <tr>
          <th scope="col">{text.product}</th>
          <th scope="col">{text.quantity}</th>
          <th scope="col">{text.unit}</th>
          <th scope="col">{text.price}</th>
          <th scope="col">{text.discount}</th>
          <th scope="col">{text.tax}</th>
          <th scope="col">{text.amount}</th>
          <td></td>
        </tr>
      </thead>
      <tbody>
        {#each value as l, i (l.id)}
          <tr data-line={l.id}>
            <td>
              <input
                class="is-text"
                value={l.product}
                aria-label={text.field(text.product, i + 1)}
                onchange={(e) => patch(l.id, { product: e.currentTarget.value })}
              />
            </td>
            <td>
              <input
                type="number"
                min="0"
                step="any"
                value={l.quantity}
                aria-label={text.field(text.quantity, i + 1)}
                onchange={(e) => patch(l.id, { quantity: num(e) })}
              />
            </td>
            <td>
              <select
                value={l.unit}
                aria-label={text.field(text.unit, i + 1)}
                onchange={(e) => patch(l.id, { unit: e.currentTarget.value })}
              >
                {#each units as u (u)}
                  <option value={u}>{u}</option>
                {/each}
              </select>
            </td>
            <td>
              <input
                type="number"
                min="0"
                step="any"
                value={l.price}
                aria-label={text.field(text.price, i + 1)}
                onchange={(e) => patch(l.id, { price: num(e) })}
              />
            </td>
            <td>
              <input
                type="number"
                min="0"
                max="100"
                step="any"
                value={l.discount ?? 0}
                aria-label={text.field(text.discount, i + 1)}
                onchange={(e) => patch(l.id, { discount: Math.min(100, num(e)) })}
              />
            </td>
            <td>
              <input
                type="number"
                min="0"
                max="100"
                step="any"
                value={l.tax ?? 0}
                aria-label={text.field(text.tax, i + 1)}
                onchange={(e) => patch(l.id, { tax: Math.min(100, num(e)) })}
              />
            </td>
            <td class="bless-lines__amount">{money.format(lineNet(l))}</td>
            <td>
              <button
                type="button"
                class="bless-lines__x"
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
    </table>
  </div>
  <button type="button" class="bless-lines__add" onclick={add}>+ {text.add}</button>
  <dl class="bless-lines__totals" aria-live="polite">
    <div>
      <dt>{text.subtotal}</dt>
      <dd>{money.format(totals.gross)}</dd>
    </div>
    {#if totals.discount}
      <div>
        <dt>{text.discounts}</dt>
        <dd>−{money.format(totals.discount)}</dd>
      </div>
    {/if}
    <div>
      <dt>{text.taxes}</dt>
      <dd>{money.format(totals.tax)}</dd>
    </div>
    <div class="is-total">
      <dt>{text.total}</dt>
      <dd>{money.format(totals.total)}</dd>
    </div>
  </dl>
</div>
