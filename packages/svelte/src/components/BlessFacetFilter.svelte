<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessFacet {
    id: string;
    label: string;
    options: { value: string; label: string; count?: number }[];
  }

  export interface BlessFacetFilterLabels {
    title: string;
    price: string;
    min: string;
    max: string;
    clear: string;
    clearAll: (count: number) => string;
  }

  export interface BlessFacetFilterProps extends BlessExpressionOptions {
    facets: BlessFacet[];
    /** the chosen values of each facet, by facet id */
    value?: Record<string, string[]>;
    /** [lowest, highest]; an empty end is undefined */
    price?: [number | undefined, number | undefined];
    /** show a price range with two fields */
    priceRange?: boolean;
    currency?: string;
    locale?: string;
    labels?: Partial<BlessFacetFilterLabels>;
    class?: string;
    onchange?: (value: Record<string, string[]>) => void;
    onpricechange?: (price: [number | undefined, number | undefined]) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessFacetFilter.css";

  let {
    expression,
    expressionMotion,
    facets,
    value = $bindable<Record<string, string[]>>({}),
    price = $bindable<[number | undefined, number | undefined]>([undefined, undefined]),
    priceRange = false,
    currency = "USD",
    locale = "en",
    labels,
    class: className = "",
    onchange,
    onpricechange,
    ...rest
  }: BlessFacetFilterProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessFacetFilter");
  const text = $derived<BlessFacetFilterLabels>({
    title: "Filters",
    price: "Price",
    min: "Lowest",
    max: "Highest",
    clear: "Clear",
    clearAll: (n: number) => `Clear all (${n})`,
    ...(pack() as Partial<BlessFacetFilterLabels>),
    ...labels,
  });

  const symbol = $derived(
    new Intl.NumberFormat(locale, { style: "currency", currency })
      .formatToParts(0)
      .find((p) => p.type === "currency")?.value ?? currency,
  );

  const active = $derived(
    Object.values(value).reduce((n, v) => n + v.length, 0) +
      (price[0] !== undefined || price[1] !== undefined ? 1 : 0),
  );

  function has(f: string, v: string): boolean {
    return value[f]?.includes(v) ?? false;
  }

  function flip(f: string, v: string, on: boolean) {
    const now = value[f] ?? [];
    const next = { ...value, [f]: on ? [...now, v] : now.filter((x) => x !== v) };
    value = next;
    onchange?.(next);
  }

  function clear(f: string) {
    const next = { ...value, [f]: [] };
    value = next;
    onchange?.(next);
  }

  function clearAll() {
    const nextValue: Record<string, string[]> = {};
    const nextPrice: [number | undefined, number | undefined] = [undefined, undefined];
    value = nextValue;
    price = nextPrice;
    onchange?.(nextValue);
    onpricechange?.(nextPrice);
  }

  function setPrice(i: 0 | 1, raw: string) {
    const n = raw === "" ? undefined : Number(raw);
    const next: [number | undefined, number | undefined] = [...price];
    next[i] = n !== undefined && Number.isFinite(n) ? n : undefined;
    price = next;
    onpricechange?.(next);
  }
</script>

<div
  class={["bless-facets", className].filter(Boolean).join(" ")}
  role="group"
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <div class="bless-facets__top">
    <strong>{text.title}</strong>
    {#if active}
      <button type="button" class="bless-facets__clear" onclick={clearAll}>
        {text.clearAll(active)}
      </button>
    {/if}
  </div>
  {#each facets as f (f.id)}
    <fieldset class="bless-facets__set">
      <legend class="bless-facets__legend">{f.label}</legend>
      {#if value[f.id]?.length}
        <button
          type="button"
          class="bless-facets__clear bless-facets__one"
          aria-label={`${text.clear}: ${f.label}`}
          onclick={() => clear(f.id)}
        >
          {text.clear}
        </button>
      {/if}
      {#each f.options as o (o.value)}
        {@const checked = has(f.id, o.value)}
        {@const empty = o.count === 0 && !checked}
        <label class={["bless-facets__option", empty ? "is-empty" : ""].filter(Boolean).join(" ")}>
          <input
            type="checkbox"
            {checked}
            disabled={empty}
            onchange={(e) => flip(f.id, o.value, e.currentTarget.checked)}
          />
          <span class="bless-facets__name">{o.label}</span>
          {#if o.count !== undefined}
            <span class="bless-facets__count">{o.count}</span>
          {/if}
        </label>
      {/each}
    </fieldset>
  {/each}
  {#if priceRange}
    <fieldset class="bless-facets__set">
      <legend class="bless-facets__legend">{text.price}</legend>
      <div class="bless-facets__range">
        <label class="bless-facets__end">
          <span>{text.min}</span>
          <span class="bless-facets__money">
            <span aria-hidden="true">{symbol}</span>
            <input
              type="number"
              inputmode="decimal"
              min="0"
              value={price[0] ?? ""}
              onchange={(e) => setPrice(0, e.currentTarget.value)}
            />
          </span>
        </label>
        <span aria-hidden="true">–</span>
        <label class="bless-facets__end">
          <span>{text.max}</span>
          <span class="bless-facets__money">
            <span aria-hidden="true">{symbol}</span>
            <input
              type="number"
              inputmode="decimal"
              min="0"
              value={price[1] ?? ""}
              onchange={(e) => setPrice(1, e.currentTarget.value)}
            />
          </span>
        </label>
      </div>
    </fieldset>
  {/if}
</div>
