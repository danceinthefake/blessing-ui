<script lang="ts">
  import logo from "../../apps/docs/public/logo.svg";
  import Coast from "./Coast.svelte";
  import { choice, updateView } from "./view";
  import { expressions } from "./settings";
  import { weeks, weekLabel } from "./weeks";

  const limits = [260, 360, 560];
  let lang = $state(choice("lang", ["en", "id"], "en"));
  let expression = $state(choice("expression", expressions, "continuity"));
  let limit = $state(choice("limit", limits, 360));
  let first = $state(choice("first", ["a", "b"], "b"));
  let week = $state(choice("week", weeks, 16));
  const pair = $derived([
    { layout: first, start: week },
    { layout: first === "a" ? "b" : "a", start: week === 16 ? 23 : 16 },
  ] as const);
  $effect(() => updateView({ lang, expression, limit, first, week }));
</script>

<main>
  <header>
    <div class="brand"><img src={logo} width="32" height="32" alt="" /> Blessing UI</div>
    <span>Moderator only</span>
  </header>
  <div class="opening-task">
    <div>
      <h1>Session <em>setup</em></h1>
      <p>
        Each task opens in a new tab. Share only that tab and let the person act before you ask what
        happened.
      </p>
    </div>
    <div class="coastline"><Coast /></div>
  </div>
  <div class="options">
    <label>
      Task language<select bind:value={lang}>
        <option value="en">English</option><option value="id">Bahasa Indonesia</option>
      </select>
    </label>
    <label>
      Delivery Expression<select bind:value={expression}>
        {#each expressions as name}<option value={name}>
            {name[0].toUpperCase() + name.slice(1)}
          </option>{/each}
      </select>
    </label>
    <label>
      Table limit<select bind:value={limit}>
        {#each limits as size}<option value={size}>{size} px</option>{/each}
      </select>
    </label>
    <label>
      First table<select bind:value={first}>
        <option value="b">B (under shift)</option><option value="a">A (automatic)</option>
      </select>
    </label>
    <label>
      First week<select bind:value={week}>
        {#each weeks as start}<option value={start}>{weekLabel(start)}</option>{/each}
      </select>
    </label>
  </div>
  <section>
    <h2>A missing receipt</h2>
    <p>
      After the first check, ask “What would the next button do?” The writer gets a late receipt.
      Payroll needs a retry.
    </p>
    <div class="links">
      <a href="?task=writer&lang={lang}&expression={expression}" target="_blank" rel="noreferrer">
        Open writer task
      </a>
      <a href="?task=payroll&lang={lang}&expression={expression}" target="_blank" rel="noreferrer">
        Open payroll task
      </a>
    </div>
  </section>
  <section>
    <h2>Rina’s hours</h2>
    <p>
      Ask what changed and who decides next. Record the answer before opening the other week. Vary
      the first table and week between people.
    </p>
    <div class="links">
      {#each pair as { layout, start }, i}
        <a
          href="?task=review&lang={lang}&layout={layout}&limit={limit}&week={start}"
          target="_blank"
          rel="noreferrer"
        >
          {i ? "Second" : "First"} table {layout.toUpperCase()}
          <span>{weekLabel(start)}</span>
        </a>
      {/each}
    </div>
  </section>
  <section>
    <h2>Yesterday’s handover</h2>
    <p>Ask the developer to build the example they left open yesterday. This task is in English.</p>
    <div class="links">
      <a
        href="/?passage=handover&open=true&reading=narration&mood=dark&palette=Izumi&motion=false&height=7rem#project"
        target="_blank"
        rel="noreferrer"
      >
        Open developer task
      </a>
    </div>
  </section>
  <footer>
    Local rehearsal. Take notes separately with permission. These tasks don’t record answers.
  </footer>
</main>

<style>
  main {
    width: min(90%, 1000px);
    margin: 0 auto 32px;
  }
  header,
  .opening-task,
  .links {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  header {
    padding: 16px 0;
    border-bottom: 1px solid var(--line);
  }
  header span,
  footer,
  p {
    color: var(--secondary);
  }
  header span,
  footer {
    font-size: 0.875rem;
  }
  .opening-task {
    padding: 24px 0;
  }
  h1 {
    font-size: clamp(2.25rem, 5vw, 3.75rem);
    line-height: 1.1;
    letter-spacing: -0.065em;
    margin: 0 0 12px;
  }
  em {
    color: var(--pink);
  }
  .coastline {
    flex: 0 0 38%;
    height: 136px;
    border-radius: 16px;
    overflow: hidden;
  }
  .coastline :global(svg) {
    width: 100%;
    height: 100%;
  }
  .options {
    background: var(--panel);
    border-radius: 16px;
    padding: 16px;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 16px;
  }
  label {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    font-size: 0.875rem;
    font-weight: 650;
  }
  select,
  a {
    min-height: 44px;
    border-radius: 8px;
    padding: 8px 12px;
  }
  select {
    background: var(--canvas);
    border: 1px solid var(--edge-color);
    font-weight: 450;
  }
  section {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px 40px;
    margin-top: 24px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--line);
  }
  h2 {
    font-size: 1.25rem;
    letter-spacing: -0.035em;
  }
  p {
    max-width: 60ch;
  }
  .links {
    grid-column: 2;
    grid-row: 1 / 3;
    gap: 12px;
  }
  a {
    display: grid;
    place-items: center;
    font-size: 0.875rem;
    font-weight: 650;
    min-width: 140px;
    border: 1px solid var(--edge-color);
  }
  a:focus-visible {
    outline-color: var(--pink);
  }
  a span {
    font-weight: 450;
    color: var(--secondary);
  }
  footer {
    padding-top: 20px;
  }
  @media (max-width: 1010px) {
    .options {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 850px) {
    section {
      grid-template-columns: 1fr;
    }
    .links {
      grid-area: auto;
      justify-content: start;
      flex-wrap: wrap;
      margin-top: 8px;
    }
    a {
      min-width: 0;
      flex: 1 1 auto;
    }
  }
  @media (max-width: 520px) {
    .options {
      grid-template-columns: 1fr;
    }
    .coastline {
      display: none;
    }
    header {
      gap: 8px;
    }
    header span {
      text-align: right;
    }
  }
</style>
