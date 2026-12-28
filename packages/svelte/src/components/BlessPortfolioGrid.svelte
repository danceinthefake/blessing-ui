<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessWork {
    id: string;
    title: string;
    /** the kind of work, which makes the filter buttons */
    kind: string;
    image: string;
    /** describe the image; leave empty when the title says enough */
    imageAlt?: string;
    href?: string;
    year?: string | number;
  }

  export interface BlessPortfolioGridLabels {
    filter: string;
    all: string;
    count: (n: number) => string;
  }

  export interface BlessPortfolioGridProps extends BlessExpressionOptions {
    works: BlessWork[];
    /** the kind to show; an empty string shows all */
    filter?: string;
    labels?: Partial<BlessPortfolioGridLabels>;
    class?: string;
    onchange?: (filter: string) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPortfolioGrid.css";

  let {
    expression,
    expressionMotion,
    works,
    filter = $bindable(""),
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessPortfolioGridProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPortfolioGrid");
  const text = $derived<BlessPortfolioGridLabels>({
    filter: "Show",
    all: "All",
    count: (n: number) => (n === 1 ? "1 work" : `${n} works`),
    ...(pack() as Partial<BlessPortfolioGridLabels>),
    ...labels,
  });

  const kinds = $derived([...new Set(works.map((w) => w.kind))]);
  const shown = $derived(filter ? works.filter((w) => w.kind === filter) : works);

  function setFilter(next: string) {
    filter = next;
    onchange?.(next);
  }
</script>

<div class={["bless-folio", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <div class="bless-folio__bar">
    <div class="bless-folio__filters" role="group" aria-label={text.filter}>
      <button type="button" aria-pressed={!filter} onclick={() => setFilter("")}>
        {text.all}
      </button>
      {#each kinds as k (k)}
        <button type="button" aria-pressed={filter === k} onclick={() => setFilter(k)}>
          {k}
        </button>
      {/each}
    </div>
    <span class="bless-folio__count" role="status">{text.count(shown.length)}</span>
  </div>
  <ul class="bless-stagger bless-folio__grid" role="list">
    {#each shown as w (w.id)}
      <li>
        <svelte:element this={w.href ? "a" : "div"} href={w.href} class="bless-folio__card">
          <img src={w.image} alt={w.imageAlt ?? ""} class="bless-folio__image" loading="lazy" />
          <span class="bless-folio__caption">
            <span class="bless-folio__title">{w.title}</span>
            <span class="bless-folio__meta">
              {w.kind}{#if w.year}{" · "}{w.year}{/if}
            </span>
          </span>
        </svelte:element>
      </li>
    {/each}
  </ul>
</div>
