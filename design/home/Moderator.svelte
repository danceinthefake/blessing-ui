<script lang="ts">
  import logo from "../../apps/docs/public/logo.svg";
  import Coast from "./Coast.svelte";
  import { choice, updateView } from "./view";
  import { cases, outcomes, resultFor, stories } from "./delivery";
  import { expressions } from "./settings";
  import { weeks, weekLabel } from "./weeks";

  const limits = [260, 360, 560];
  let lang = $state(choice("lang", ["en", "id"], "en"));
  let expression = $state(choice("expression", expressions, "continuity"));
  let start = $state(choice("start", stories, "writer"));
  const results = $state({ writer: resultFor("writer"), payroll: resultFor("payroll") });
  const order = $derived(start === "writer" ? stories : (["payroll", "writer"] as const));
  let limit = $state(choice("limit", limits, 360));
  let first = $state(choice("first", ["a", "b"], "b"));
  let week = $state(choice("week", weeks, 16));
  const pair = $derived([
    { layout: first, start: week },
    { layout: first === "a" ? "b" : "a", start: week === 16 ? 23 : 16 },
  ] as const);
  $effect(() => updateView({ lang, expression, start, ...results, limit, first, week }));
</script>

<main>
  <header>
    <div class="brand"><img src={logo} width="32" height="32" alt="" /> Blessing UI</div>
    <label>
      Task language<select bind:value={lang}>
        <option value="en">English</option><option value="id">Bahasa Indonesia</option>
      </select>
    </label>
  </header>
  <div class="opening-task">
    <div>
      <h1>Session <em>setup</em></h1>
      <p>
        Keep this page with the moderator. Share only the task tab. Let the person act before asking
        what happened.
      </p>
    </div>
    <div class="coastline"><Coast /></div>
  </div>
  <section>
    <div>
      <h2>A missing receipt</h2>
      <p>
        The first check finds no receipt. Choose what the second check reveals. Ask “What would
        pressing this do now?” before and after that check.
      </p>
    </div>
    <div class="options">
      <label>
        Delivery Expression<select bind:value={expression}>
          {#each expressions as name}<option value={name}>
              {name[0].toUpperCase() + name.slice(1)}
            </option>{/each}
        </select>
      </label>
      <label>
        First task<select bind:value={start}>
          <option value="writer">Writer</option><option value="payroll">Payroll</option>
        </select>
      </label>
      {#each order as story}
        <div class="assignment">
          <label>
            {story === "writer" ? "Writer" : "Payroll"} outcome
            <select bind:value={results[story]}>
              {#each cases as code}
                <option value={code}>{outcomes[code].label}</option>
              {/each}
            </select>
          </label>
          <a
            href="?task={story}&lang={lang}&expression={expression}&case={results[story]}"
            target="_blank"
            rel="noreferrer"
          >
            Open {story} task
          </a>
        </div>
      {/each}
    </div>
  </section>
  <section>
    <div>
      <h2>Rina’s hours</h2>
      <p>Ask what changed and who decides next. Record the answer before opening the other week.</p>
    </div>
    <div class="table-options">
      <div class="options">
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
    </div>
  </section>
  <section>
    <div>
      <h2>Yesterday’s handover</h2>
      <p>
        Ask the developer to build the example they left open yesterday. This task is in English.
      </p>
    </div>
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
  footer,
  p {
    color: var(--secondary);
  }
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
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
  .table-options .options {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .assignment,
  .table-options {
    display: grid;
    gap: 12px;
  }
  header select {
    width: 10.5rem;
  }
  header label {
    width: min(100%, 18rem);
    justify-content: space-between;
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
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
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: start;
    gap: 16px 40px;
    padding-top: 24px;
    margin-bottom: 24px;
    border-top: 1px solid var(--line);
  }
  h2 {
    font-size: 1.25rem;
    letter-spacing: -0.035em;
  }
  p {
    max-width: 60ch;
  }
  h2 + p {
    margin-top: 8px;
  }
  .links {
    gap: 16px;
  }
  a {
    display: grid;
    place-items: center;
    font-size: 0.875rem;
    font-weight: 650;
    flex: 1;
    background: var(--panel);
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
  @media (max-width: 940px) {
    section {
      grid-template-columns: 1fr;
    }
  }
  @media (max-width: 600px) {
    .table-options .options {
      grid-template-columns: 1fr;
    }
    header {
      flex-wrap: wrap;
      gap: 12px;
    }
    .coastline {
      display: none;
    }
  }
  @media (max-width: 440px) {
    .options {
      grid-template-columns: 1fr;
    }
    .links {
      gap: 8px;
    }
  }
</style>
