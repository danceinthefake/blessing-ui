<script lang="ts">
  import { sampleContrast, type Sample } from "./contrast";
  let { panels, structure }: { panels: HTMLElement | undefined; structure: boolean } = $props();
  let open = $state(false);
  let rows = $state<Sample[]>([]);
  const failed = $derived(rows.filter((row) => row.ratio < row.minimum).length);
  $effect(() => {
    if (!open || structure || !panels) return;
    const root = panels;
    let frame = 0;
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        rows = sampleContrast(root);
      });
    }
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-palette"],
    });
    observer.observe(root, {
      subtree: true,
      attributes: true,
      childList: true,
      characterData: true,
    });
    const events = ["focusin", "focusout", "transitionend", "pointerover", "pointerout"];
    for (const event of events) root.addEventListener(event, update);
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const event of events) root.removeEventListener(event, update);
    };
  });
</script>

<details bind:open class="contrast">
  <summary>
    Inspect contrast
    {#if open && !structure && rows.length}<span>
        {failed ? failed + " below target" : rows.length + " checks passed"}
      </span>{/if}
  </summary>
  {#if structure}
    <p>Turn off Structure only to measure the original colors.</p>
  {:else}
    <p>
      Selected text and controls, ordered by margin above target. Tab into the example to measure
      keyboard focus.
    </p>
    <ul>
      {#each rows as row (row.label)}
        <li>
          <span
            class="pair"
            style:background={row.surface}
            style:color={row.ink}
            aria-hidden="true"
          >
            {row.minimum === 3 ? "■" : "Aa"}
          </span>
          <div><strong>{row.label}</strong><code>{row.ink} on {row.surface}</code></div>
          <div class="ratio">
            <strong>{row.ratio.toFixed(2)}:1</strong><small>
              {row.ratio < row.minimum ? "Below" : "Meets"}
              {row.minimum}:1
            </small>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</details>

<style>
  .contrast {
    margin: -12px 0 24px;
    padding: 4px 16px;
    background: var(--panel);
    border-radius: 12px;
    font-size: 0.875rem;
  }
  .contrast:not([open]) > :not(summary) {
    display: none;
  }
  summary {
    cursor: pointer;
    font-weight: 650;
    padding: 12px 0;
    min-height: 44px;
  }
  summary span {
    display: inline-block;
    margin-inline-start: 12px;
    color: var(--pink);
  }
  p {
    max-width: 72ch;
    line-height: 1.5;
    margin: 8px 0 16px;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
    gap: 12px;
    list-style: none;
    padding: 0;
  }
  li {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 12px;
    background: var(--canvas);
    border-radius: 8px;
    font-variant-numeric: tabular-nums;
  }
  .pair {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    font-size: 1rem;
    font-weight: 700;
    border: 1px solid var(--line);
    border-radius: 8px;
  }
  .ratio {
    text-align: right;
    margin-left: auto;
  }
  small,
  code {
    display: block;
    font-size: 0.75rem;
    color: var(--secondary);
  }
</style>
