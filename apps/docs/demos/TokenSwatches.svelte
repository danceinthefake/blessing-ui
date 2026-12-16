<script lang="ts">
  import { onMount, onDestroy } from "svelte";

  // every colour token, grouped; the swatch paints var(--bless-color-*) so it follows theme and palette
  const groups: [string, string[]][] = [
    ["Greys", ["text", "text-muted", "bg", "surface", "surface-2", "watermark", "border", "rule"]],
    ["Accent family", ["accent", "accent-text", "accent-soft", "accent-2", "badge"]],
    ["Status", ["danger", "danger-text", "warning", "success", "info", "info-text"]],
    ["On a fill", ["on-accent", "on-text", "on-light"]],
    ["Chart", ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"]],
    ["Overlay", ["backdrop", "media-bg"]],
  ];

  // resolved values, re-read when the theme or palette attribute on <html> changes
  let values = $state<Record<string, string>>({});
  function read() {
    const cs = getComputedStyle(document.documentElement);
    values = Object.fromEntries(
      groups.flatMap(([, names]) =>
        names.map((n) => [n, cs.getPropertyValue(`--bless-color-${n}`).trim()]),
      ),
    );
  }
  let mo: MutationObserver | undefined;
  let mql: MediaQueryList | undefined;
  onMount(() => {
    read();
    mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true });
    mql = matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", read);
  });
  onDestroy(() => {
    mo?.disconnect();
    mql?.removeEventListener("change", read);
  });
</script>

<div class="swatches">
  {#each groups as [title, names] (title)}
    <section>
      <h4 class="swatches__title">{title}</h4>
      <ul class="swatches__grid">
        {#each names as n (n)}
          <li class="swatches__item">
            <span class="swatches__chip" style:background={`var(--bless-color-${n})`}></span>
            <code>{n}</code>
            <small>{values[n]}</small>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>

<style>
  .swatches {
    display: grid;
    gap: var(--bless-space-4);
    width: 100%;
  }
  .swatches__title {
    margin: 0 0 var(--bless-space-2);
    font-size: var(--bless-text-xs);
    font-weight: var(--bless-font-weight-bold);
    letter-spacing: var(--bless-tracking-wide);
    text-transform: uppercase;
  }
  .swatches__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: var(--bless-space-3);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .swatches__item {
    display: grid;
    gap: 2px;
    margin: 0;
    font-size: var(--bless-text-xs);
  }
  .swatches__chip {
    height: 36px;
    border: var(--bless-border-width) solid var(--bless-color-border);
  }
  .swatches__item small {
    color: var(--bless-color-text-muted);
    font-variant-numeric: tabular-nums;
  }
</style>
