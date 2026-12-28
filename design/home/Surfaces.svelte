<script lang="ts">
  import { choice, updateView } from "./view";
  import { onMount } from "svelte";
  import Coast from "./Coast.svelte";
  import { examples } from "./passages";
  const chapter = examples[0]!;
  let title: HTMLHeadingElement;
  const radii = [4, 16, 32];
  const limits = [260, 360, 560];
  let radius = $state(choice("radius", radii, 16));
  let elevation = $state(choice("shadow", ["flat", "soft", "deep"], "flat"));
  let width = $state(choice("limit", limits, 560));
  let overflow = $state(choice("overflow", ["auto", "below", "wrap", "scroll"], "auto"));
  $effect(() =>
    updateView({
      radius: radius !== 16 && radius,
      shadow: elevation !== "flat" && elevation,
      limit: width !== 560 && width,
      overflow: overflow !== "auto" && overflow,
    }),
  );
  const reason = "Handed the keys to the evening team at 18:00.";
  let viewport = $state(0);
  // Moving the note changes the observed height. Apply width changes on the next frame.
  function resize(width: number) {
    requestAnimationFrame(() => (viewport = width));
  }
  const below = $derived(overflow === "below" || (overflow === "auto" && viewport < 300));
  let content = $state(0);
  const scrollable = $derived(content > viewport);
  onMount(() => {
    document.title = "Reading and scanning · Blessing UI";
    title.focus({ preventScroll: true });
  });
</script>

<main class="playground">
  <div class="play-head">
    <div>
      <a class="guide-link" href="#playground">← Back to playground</a>
      <h1 bind:this={title} tabindex="-1">One more <em>hour.</em></h1>
      <p>
        Maya wants you to linger over a sentence. Bayu needs to spot a change in seconds. Can the
        same frame work for both?
      </p>
    </div>
    <div class="scene"><Coast /></div>
  </div>
  <div class="surface-controls">
    <label>
      Corner radius<select bind:value={radius}>
        {#each radii as r}<option value={r}>{r} px</option>{/each}
      </select>
    </label>
    <label>
      Shadow<select bind:value={elevation}>
        <option value="flat">None</option><option value="soft">Soft</option><option value="deep">
          Deep
        </option>
      </select>
    </label>
    <label>
      Panel limit<select bind:value={width}>
        {#each limits as w}<option value={w}>{w} px</option>{/each}
      </select>
    </label>
    <label>
      Table overflow<select bind:value={overflow}>
        <option value="auto">Automatic</option>
        <option value="below">Note below</option><option value="wrap">Wrap notes</option><option
          value="scroll"
        >
          Scroll across
        </option>
      </select>
    </label>
  </div>
  <div
    class="samples"
    style:--radius={radius + "px"}
    style:--limit={width + "px"}
    data-shadow={elevation}
  >
    <section>
      <h2>Why did the train wait?</h2>
      <article>
        <strong>{chapter.subtitle}</strong>
        <h3>{chapter.title}</h3>
        {#each chapter.paragraphs.slice(0, 2) as paragraph}<p>{paragraph}</p>{/each}
        <details>
          <summary>Read the ending</summary>
          {#each chapter.paragraphs.slice(2) as paragraph}<p>{paragraph}</p>{/each}
        </details>
      </article>
    </section>
    <section>
      <h2>Which shift changed?</h2>
      <article>
        <strong>Rina’s timesheet, 16–22 May</strong>
        <h3>23 hours</h3>
        <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard users need arrow scrolling when columns overflow.) -->
        <div
          class="viewport"
          bind:clientWidth={null, resize}
          role="region"
          aria-label="Shift comparison"
          tabindex={scrollable ? 0 : undefined}
        >
          <table class:below class:wide={overflow === "scroll"} bind:offsetWidth={content}>
            <thead>
              <tr>
                <th scope="col">Day</th><th scope="col">Before</th><th scope="col">
                  After
                </th>{#if !below}<th scope="col">Reason</th>{/if}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Mon</th><td>7 h</td><td>7 h</td>{#if !below}<td>—</td>{/if}
              </tr>
              <tr>
                <th scope="row">Wed</th><td>7 h</td><td>7 h</td>{#if !below}<td>—</td>{/if}
              </tr>
              <tr>
                <th scope="row">Fri</th><td>8 h</td><td><strong>9 h</strong></td>{#if !below}<td>
                    {reason}
                  </td>{/if}
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th><td>22 h</td><td>23 h</td>{#if !below}<td>+1 h</td>{/if}
              </tr>
            </tfoot>
          </table>
        </div>
        {#if below}<p class="hint"><strong>Friday +1 h</strong><br />{reason}</p>{/if}
        {#if scrollable}<p class="hint">
            Scroll or use the arrow keys inside the table to see all columns.
          </p>{/if}
        <a href="#timesheet">Review as Bayu →</a>
      </article>
    </section>
  </div>
  <a class="guide-link" href="#reconcile">Compare two corrections with an unchanged total →</a>
</main>

<style>
  .surface-controls,
  .samples {
    display: grid;
    gap: 24px;
  }
  .surface-controls {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
    border-block: 1px solid var(--line);
    padding: 20px 0;
    margin-bottom: 32px;
  }
  label {
    display: grid;
    gap: 8px;
    font-weight: 600;
  }
  select {
    border: 1px solid var(--edge-color);
    border-radius: 8px;
    padding: 8px 12px;
    min-height: 44px;
    font-weight: 400;
    text-transform: none;
  }
  .samples {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .samples + a {
    margin-top: 24px;
  }
  section {
    width: min(100%, var(--limit));
    margin: auto;
    margin-top: 0;
  }
  h2 {
    font-size: 1.25rem;
    margin-bottom: 16px;
    letter-spacing: -0.04em;
  }
  article {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    padding: 20px;
  }
  [data-shadow="soft"] article {
    box-shadow: 0 4px 12px #10102414;
  }
  [data-shadow="deep"] article {
    box-shadow: 0 12px 32px #10102438;
  }
  strong,
  summary,
  article a {
    color: var(--pink);
    font-weight: 650;
  }
  strong,
  .hint,
  table {
    font-size: 0.875rem;
  }
  h3 {
    font: normal 2rem/1.25 var(--serif);
    margin: 8px 0 16px;
  }
  article p,
  .play-head p {
    max-width: 60ch;
    line-height: 1.5;
  }
  article p + p,
  details,
  article a,
  .hint {
    margin-top: 16px;
  }
  details:not([open]) > p {
    display: none;
  }
  summary,
  article a {
    cursor: pointer;
    min-height: 44px;
    padding: 12px 0;
  }
  article a {
    display: inline-block;
  }
  .viewport {
    overflow-x: auto;
  }
  table {
    border-spacing: 0;
    width: 100%;
    font-variant-numeric: tabular-nums;
    text-align: left;
  }
  .below tr > :nth-child(n + 2) {
    text-align: right;
  }
  .wide {
    min-width: 440px;
  }
  th,
  td {
    padding: 8px 4px;
    vertical-align: top;
    border-bottom: 1px solid var(--line);
  }
  tr > :first-child {
    position: sticky;
    left: 0;
    background: var(--panel);
    padding-left: 0;
  }
  tr > :last-child {
    padding-right: 0;
  }
  tr > :nth-child(-n + 3) {
    white-space: nowrap;
    width: 1%;
  }
  tfoot {
    font-weight: 650;
  }
  @media (max-width: 800px) {
    .samples {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
