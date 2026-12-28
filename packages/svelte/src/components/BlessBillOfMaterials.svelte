<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessBomPart {
    id: string;
    name: string;
    sku?: string;
    /** how many go into one of the parent */
    quantity: number;
    unit?: string;
    /** the cost of one, for a part with no children */
    cost?: number;
    children?: BlessBomPart[];
  }

  export interface BlessBillOfMaterialsLabels {
    title: string;
    build: string;
    per: (q: string) => string;
    total: (q: string) => string;
    cost: (amount: string) => string;
    open: (name: string) => string;
  }

  export interface BlessBillOfMaterialsProps extends BlessExpressionOptions {
    /** the product at the top */
    product: string;
    parts: BlessBomPart[];
    currency?: string;
    locale?: string;
    /** how many of the product to build */
    count?: number;
    labels?: Partial<BlessBillOfMaterialsLabels>;
    onchange?: (count: number) => void;
    class?: string;
    [key: string]: unknown;
  }

  /** The raw parts (leaves) needed for `count` of the top item, with their total quantity and cost. */
  export function bomNeeds(parts: BlessBomPart[], count = 1) {
    const need = new Map<string, { part: BlessBomPart; quantity: number }>();
    const walk = (list: BlessBomPart[], times: number) => {
      for (const p of list) {
        const q = times * p.quantity;
        if (p.children?.length) walk(p.children, q);
        else {
          const key = p.sku ?? p.id;
          need.set(key, { part: p, quantity: (need.get(key)?.quantity ?? 0) + q });
        }
      }
    };
    walk(parts, count);
    const list = [...need.values()];
    return { list, cost: list.reduce((n, x) => n + x.quantity * (x.part.cost ?? 0), 0) };
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { moneyFormat } from "@blessing-ui/core/utils/money";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessBillOfMaterials.css";

  interface Row {
    part: BlessBomPart;
    depth: number;
    total: number;
  }

  let {
    expression,
    expressionMotion,
    product,
    parts,
    currency = "USD",
    locale = "en",
    count = $bindable(1),
    labels,
    onchange,
    class: className = "",
    ...rest
  }: BlessBillOfMaterialsProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessBillOfMaterials");
  const text = $derived<BlessBillOfMaterialsLabels>({
    title: "Bill of materials",
    build: "Units to build",
    per: (q: string) => `${q} each`,
    total: (q: string) => `${q} in all`,
    cost: (a: string) => `Parts cost ${a}`,
    open: (n: string) => `Parts of ${n}`,
    ...(pack() as Partial<BlessBillOfMaterialsLabels>),
    ...labels,
  });

  const money = $derived(moneyFormat(locale, currency));
  const num = $derived(new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }));
  const needs = $derived(bomNeeds(parts, count));

  // All groups start open.
  let closed = $state<Set<string>>(new Set());

  function flip(id: string) {
    const next = new Set(closed);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    closed = next;
  }

  function handleCountChange(e: Event) {
    const next = Math.max(1, Math.round((e.currentTarget as HTMLInputElement).valueAsNumber) || 1);
    count = next;
    onchange?.(next);
  }

  // A flat list of the open rows, with the depth and total for the units to build.
  const rows = $derived.by(() => {
    const out: Row[] = [];
    const walk = (list: BlessBomPart[], depth: number, times: number) => {
      for (const p of list) {
        const total = times * p.quantity;
        out.push({ part: p, depth, total });
        if (p.children?.length && !closed.has(p.id)) walk(p.children, depth + 1, total);
      }
    };
    walk(parts, 0, count);
    return out;
  });

  const qty = (n: number, unit?: string) => (unit ? `${num.format(n)} ${unit}` : num.format(n));
</script>

<section
  class={["bless-bom", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-bom__head">
    <strong class="bless-bom__product">{product}</strong>
    <label class="bless-bom__count">
      <span>{text.build}</span>
      <input type="number" min="1" step="1" value={count} onchange={handleCountChange} />
    </label>
  </div>
  <ul class="bless-stagger bless-bom__list" role="list">
    {#each rows as r (`${r.part.id}-${r.depth}`)}
      <li class="bless-bom__row" style={`--_depth:${r.depth}`}>
        {#if r.part.children?.length}
          <button
            type="button"
            class="bless-bom__toggle"
            aria-expanded={!closed.has(r.part.id)}
            aria-label={text.open(r.part.name)}
            onclick={() => flip(r.part.id)}
          >
            {closed.has(r.part.id) ? "▸" : "▾"}
          </button>
        {:else}
          <span class="bless-bom__leaf" aria-hidden="true">·</span>
        {/if}
        <span class="bless-bom__name">
          {r.part.name}{#if r.part.sku}{" "}<span class="bless-bom__sku">{r.part.sku}</span>{/if}
        </span>
        <span class="bless-bom__per">{text.per(qty(r.part.quantity, r.part.unit))}</span>
        <span class="bless-bom__total">{text.total(qty(r.total, r.part.unit))}</span>
      </li>
    {/each}
  </ul>
  <p class="bless-bom__cost" role="status">{text.cost(money.format(needs.cost))}</p>
</section>
