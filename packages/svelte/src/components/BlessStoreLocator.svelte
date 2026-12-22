<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessStore {
    id: string;
    name: string;
    address: string;
    distance?: number;
    hours?: string;
    open?: boolean;
    phone?: string;
    directions?: string;
  }

  export interface BlessStoreLocatorProps extends BlessExpressionOptions {
    stores: BlessStore[];
    locale?: string;
    labels?: Partial<{
      title: string;
      search: string;
      open: string;
      closed: string;
      directions: string;
      call: string;
      none: string;
      away: (distance: string) => string;
    }>;
    value?: string;
    class?: string;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/sr.css";
  import "@blessing-ui/core/styles/components/BlessStoreLocator.css";

  let {
    expression,
    expressionMotion,
    stores,
    locale = "en",
    labels,
    value = $bindable<string | undefined>(),
    class: className = "",
    ...rest
  }: BlessStoreLocatorProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessStoreLocator");
  const text = $derived({
    title: "Stores",
    search: "Search by name or address",
    open: "Open now",
    closed: "Closed",
    directions: "Directions",
    call: "Call",
    none: "No store matches the search.",
    away: (d: string) => `${d} away`,
    ...(pack() as object),
    ...labels,
  });

  const id = $props.id();
  let query = $state("");

  const km = $derived(
    new Intl.NumberFormat(locale, {
      style: "unit",
      unit: "kilometer",
      maximumFractionDigits: 1,
    }),
  );

  const shown = $derived.by(() => {
    const q = query.trim().toLowerCase();
    return stores
      .filter((s) => !q || `${s.name} ${s.address}`.toLowerCase().includes(q))
      .sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));
  });
</script>

<section
  class={["bless-stores", className].filter(Boolean).join(" ")}
  aria-label={text.title}
  {...rest}
  {...expressionFrame()}
>
  <input
    bind:value={query}
    class="bless-stores__search"
    type="search"
    aria-label={text.search}
    placeholder={text.search}
  />
  <p class="bless-stores__none" role="status">{shown.length ? "" : text.none}</p>
  <ul class="bless-stores__list">
    {#each shown as s (s.id)}
      <li
        class={["bless-stores__store", value === s.id ? "is-selected" : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <label class="bless-stores__pick">
          <input bind:group={value} type="radio" name="{id}-store" value={s.id} />
          <span class="bless-stores__main">
            <strong class="bless-stores__name">{s.name}</strong>
            <span class="bless-stores__address">{s.address}</span>
            <span class="bless-stores__meta">
              {#if s.distance !== undefined}
                {text.away(km.format(s.distance))}
              {/if}
              {#if s.distance !== undefined && (s.open !== undefined || s.hours)}
                ·
              {/if}
              {#if s.open !== undefined}
                <span class={["bless-stores__state", s.open ? "is-open" : "is-closed"].join(" ")}>
                  {s.open ? text.open : text.closed}
                </span>
              {/if}
              {#if s.hours}
                {#if s.open !== undefined || s.distance !== undefined}{" · "}{/if}{s.hours}
              {/if}
            </span>
          </span>
        </label>
        {#if s.directions || s.phone}
          <span class="bless-stores__links">
            {#if s.directions}
              <a href={s.directions} target="_blank" rel="noopener">
                {text.directions}<span class="bless-sr">: {s.name}</span>
              </a>
            {/if}
            {#if s.phone}
              <a href="tel:{s.phone.replace(/[^\d+]/g, '')}">
                {text.call}<span class="bless-sr">: {s.name}</span>
              </a>
            {/if}
          </span>
        {/if}
      </li>
    {/each}
  </ul>
</section>
