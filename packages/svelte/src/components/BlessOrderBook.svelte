<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessBookLevel {
    price: number;
    size: number;
  }

  export function bookSides(bids: BlessBookLevel[], asks: BlessBookLevel[], depth: number) {
    const run = (ls: BlessBookLevel[]) => {
      let sum = 0;
      return ls.slice(0, depth).map((l) => ({ ...l, total: (sum += l.size) }));
    };
    const b = run([...bids].sort((x, y) => y.price - x.price));
    const a = run([...asks].sort((x, y) => x.price - y.price));
    const spread = a[0] && b[0] ? a[0].price - b[0].price : undefined;
    return {
      bids: b,
      asks: a,
      spread,
      mid: a[0] && b[0] ? (a[0].price + b[0].price) / 2 : undefined,
    };
  }

  export interface BlessOrderBookLabels {
    title: string;
    price: string;
    size: string;
    total: string;
    ask: string;
    bid: string;
    spread: (value: string, percent: string) => string;
  }

  export interface BlessOrderBookProps extends BlessExpressionOptions {
    bids: BlessBookLevel[];
    asks: BlessBookLevel[];
    depth?: number;
    precision?: number;
    locale?: string;
    labels?: Partial<BlessOrderBookLabels>;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessOrderBook.css";

  let {
    expression,
    expressionMotion,
    bids,
    asks,
    depth = 8,
    precision = 2,
    locale = "en",
    labels,
    class: className = "",
    ...rest
  }: BlessOrderBookProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessOrderBook");
  const text = $derived<BlessOrderBookLabels>({
    title: "Order book",
    price: "Price",
    size: "Size",
    total: "Total",
    ask: "Ask",
    bid: "Bid",
    spread: (v: string, p: string) => `Spread ${v} (${p})`,
    ...(pack() as Partial<BlessOrderBookLabels>),
    ...labels,
  });

  const book = $derived(bookSides(bids, asks, depth));
  const max = $derived(Math.max(book.bids.at(-1)?.total ?? 0, book.asks.at(-1)?.total ?? 0, 1));
  const num = $derived(
    new Intl.NumberFormat(locale, {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    }),
  );
  const qty = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 4 }));
  const pct = $derived(
    new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 3 }),
  );
  const askRows = $derived([...book.asks].reverse());
  const bar = (total: number) => `${(total / max) * 100}%`;
</script>

<table
  class={["bless-book", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <thead>
    <tr>
      <th scope="col"><span class="bless-sr">{text.ask} / {text.bid}</span></th>
      <th scope="col">{text.price}</th>
      <th scope="col">{text.size}</th>
      <th scope="col">{text.total}</th>
    </tr>
  </thead>
  <tbody>
    {#each askRows as r (`a${r.price}`)}
      <tr class="bless-book__row is-ask" style={`--_depth: ${bar(r.total)}`}>
        <th scope="row" class="bless-book__side">{text.ask}</th>
        <td class="bless-book__price">{num.format(r.price)}</td>
        <td>{qty.format(r.size)}</td>
        <td>{qty.format(r.total)}</td>
      </tr>
    {/each}
    {#if book.spread !== undefined && book.mid}
      <tr class="bless-book__spread">
        <td colspan="4">
          {text.spread(num.format(book.spread), pct.format(book.spread / book.mid))}
        </td>
      </tr>
    {/if}
    {#each book.bids as r (`b${r.price}`)}
      <tr class="bless-book__row is-bid" style={`--_depth: ${bar(r.total)}`}>
        <th scope="row" class="bless-book__side">{text.bid}</th>
        <td class="bless-book__price">{num.format(r.price)}</td>
        <td>{qty.format(r.size)}</td>
        <td>{qty.format(r.total)}</td>
      </tr>
    {/each}
  </tbody>
</table>
