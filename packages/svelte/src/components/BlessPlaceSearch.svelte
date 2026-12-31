<script module lang="ts">
  import type { BlessExpressionOptions } from "../runes/useExpression.svelte";
  export interface BlessPlace {
    id: string;
    name: string;
    address?: string;
    /** from the person, in meters */
    distance?: number;
    /** for example "Cafe" or "Station" */
    kind?: string;
  }

  export interface BlessPlaceSearchLabels {
    label: string;
    placeholder: string;
    searching: string;
    results: (n: number) => string;
    none: string;
    failed: string;
  }

  export interface BlessPlaceSearchProps extends BlessExpressionOptions {
    /** your search: it gets the text and returns the places */
    search: (query: string) => Promise<BlessPlace[]>;
    value?: BlessPlace | null;
    /** the wait after the last key before a search, in milliseconds */
    delay?: number;
    minLength?: number;
    locale?: string;
    labels?: Partial<BlessPlaceSearchLabels>;
    class?: string;
    onchange?: (place: BlessPlace | null) => void;
    [key: string]: unknown;
  }
</script>

<script lang="ts">
  import { useExpressionFrame } from "../runes/useExpression.svelte";
  import "@blessing-ui/core/styles/component-expressions.css";
  import { untrack } from "svelte";
  import { isComposing } from "@blessing-ui/core/utils/ime";
  import { useLabelPack } from "../runes/useLabels.svelte";
  import "@blessing-ui/core/styles/components/BlessPlaceSearch.css";

  let {
    expression,
    expressionMotion,
    search,
    value = $bindable<BlessPlace | null>(null),
    delay = 250,
    minLength = 2,
    locale = "en",
    labels,
    class: className = "",
    onchange,
    ...rest
  }: BlessPlaceSearchProps = $props();

  const expressionFrame = useExpressionFrame("panel", () => ({ expression, expressionMotion }));

  const pack = useLabelPack("BlessPlaceSearch");
  const text = $derived<BlessPlaceSearchLabels>({
    label: "Search for a place",
    placeholder: "A name or an address",
    searching: "Searching…",
    results: (n: number) => (n === 1 ? "1 place found" : `${n} places found`),
    none: "No places found.",
    failed: "The search did not work. Try again.",
    ...(pack() as Partial<BlessPlaceSearchLabels>),
    ...labels,
  });

  const id = $props.id();
  let query = $state(untrack(() => value?.name ?? ""));
  let results = $state<BlessPlace[]>([]);
  let open = $state(false);
  let active = $state(-1);
  let statusState = $state<"idle" | "busy" | "done" | "error">("idle");
  let timer: ReturnType<typeof setTimeout> | undefined;
  let ask = 0;
  let wanted = false; // false after a choice, Escape, or blur: a late result must not open the list

  // a place from the parent, for example a saved address, shows its name
  $effect(() => {
    retireSearch();
    query = value?.name ?? "";
  });

  $effect(() => {
    return () => clearTimeout(timer);
  });

  const status = $derived(
    statusState === "busy"
      ? text.searching
      : statusState === "error"
        ? text.failed
        : statusState === "done"
          ? results.length
            ? text.results(results.length)
            : text.none
          : "",
  );

  function close() {
    wanted = false;
    open = false;
  }

  function retireSearch() {
    ask++;
    clearTimeout(timer);
    active = -1;
    results = [];
    open = false;
    statusState = "idle";
  }

  function typed(input: string) {
    retireSearch();
    const q = input.trim();
    if (q.length < minLength) return;
    wanted = true;
    const mine = ask;
    timer = setTimeout(async () => {
      statusState = "busy";
      try {
        const found = await search(q);
        // an older search that ends late must not replace a newer one
        if (mine !== ask) return;
        results = found;
        statusState = "done";
        open = wanted;
      } catch {
        if (mine === ask) statusState = "error";
      }
    }, delay);
  }

  function choose(p: BlessPlace) {
    value = p;
    onchange?.(p);
    query = p.name;
    clearTimeout(timer);
    close();
    active = -1;
  }

  function key(e: KeyboardEvent) {
    if (isComposing(e)) return;
    const n = results.length;
    if (e.key === "ArrowDown" && n) {
      e.preventDefault();
      open = true;
      active = (active + 1) % n;
    } else if (e.key === "ArrowUp" && n) {
      e.preventDefault();
      open = true;
      active = active <= 0 ? n - 1 : active - 1;
    } else if (e.key === "Enter" && open && active >= 0) {
      e.preventDefault();
      choose(results[active]!);
    } else if (e.key === "Escape") {
      close();
    }
  }

  function dist(m?: number) {
    if (m == null) return "";
    const km = m >= 1000;
    return new Intl.NumberFormat(locale, {
      style: "unit",
      unit: km ? "kilometer" : "meter",
      maximumFractionDigits: km ? 1 : 0,
    }).format(km ? m / 1000 : m);
  }
</script>

<div class={["bless-places", className].filter(Boolean).join(" ")} {...rest} {...expressionFrame()}>
  <label for="{id}-q" class="bless-places__label">{text.label}</label>
  <div class="bless-places__box">
    <svg viewBox="0 0 24 24" class="bless-places__glass" aria-hidden="true">
      <circle cx="10" cy="10" r="6" />
      <path d="M15 15l6 6" />
    </svg>
    <input
      id="{id}-q"
      bind:value={query}
      type="search"
      role="combobox"
      autocomplete="off"
      placeholder={text.placeholder}
      aria-autocomplete="list"
      aria-expanded={open && results.length > 0}
      aria-controls="{id}-list"
      aria-activedescendant={active >= 0 ? `${id}-o${active}` : undefined}
      oninput={(event) => typed(event.currentTarget.value)}
      onkeydown={key}
      onblur={close}
    />
    <ul
      id="{id}-list"
      role="listbox"
      aria-label={text.label}
      class="bless-places__list"
      style:display={open && results.length ? undefined : "none"}
    >
      {#each results as p, i (p.id)}
        <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
        <li
          id="{id}-o{i}"
          role="option"
          aria-selected={i === active}
          class="bless-places__option"
          onmousedown={(e) => {
            e.preventDefault();
            choose(p);
          }}
        >
          <span class="bless-places__main">
            <strong>{p.name}</strong>
            {#if p.address || p.kind}
              <span class="bless-places__address">
                {[p.kind, p.address].filter(Boolean).join(" · ")}
              </span>
            {/if}
          </span>
          <span class="bless-places__dist">{dist(p.distance)}</span>
        </li>
      {/each}
    </ul>
  </div>
  <p class="bless-places__status" role="status">{status}</p>
</div>
