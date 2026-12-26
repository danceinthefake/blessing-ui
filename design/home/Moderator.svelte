<script lang="ts">
  import logo from "../../apps/docs/public/logo.svg";
  import Coast from "./Coast.svelte";
  import { choice, updateView } from "./view";
  import { expressions } from "./settings";

  const limits = [260, 360, 560];
  let lang = $state(choice("lang", ["en", "id"], "en"));
  let expression = $state(choice("expression", expressions, "continuity"));
  let limit = $state(choice("limit", limits, 360));
  let first = $state(choice("first", ["a", "b"], "b"));
  $effect(() => updateView({ lang, expression, limit, first }));
</script>

<main>
  <header>
    <div class="brand"><img src={logo} width="32" height="32" alt="" /> Blessing UI</div>
    <span>Moderator only</span>
  </header>
  <div class="intro">
    <div>
      <h1>Let them <em>lead.</em></h1>
      <p>
        Open one task in a new tab. Show only that tab. Give the person time to act before you ask
        what happened.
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
        <option value="b">B · Under each shift</option><option value="a">A · Automatic</option>
      </select>
    </label>
  </div>
  <section>
    <h2>01 <span>A missing receipt</span></h2>
    <p>
      Pause after the first check. Ask “What would the next button do?” Confirmation of the writer’s
      reply arrives late. Payroll needs a fresh send.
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
    <h2>02 <span>Rina’s week</span></h2>
    <p>
      Ask what changed and what still needs a decision. Record the first answer before showing the
      other table. Alternate the order between people.
    </p>
    <div class="links">
      {#each [first, first === "a" ? "b" : "a"] as layout, i}
        <a
          href="?task=review&lang={lang}&layout={layout}&limit={limit}"
          target="_blank"
          rel="noreferrer"
        >
          Open {i ? "second" : "first"} table · {layout.toUpperCase()}
        </a>
      {/each}
    </div>
  </section>
  <section>
    <h2>03 <span>Yesterday’s handover</span></h2>
    <p>
      Ask the developer to build the example they left open yesterday. The project and its
      instructions are in English.
    </p>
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
  .intro,
  section,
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
  .intro {
    padding: 32px 0;
  }
  h1 {
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 1.1;
    letter-spacing: -0.065em;
    margin-bottom: 12px;
  }
  em,
  h2 {
    color: var(--pink);
  }
  .coastline {
    flex: 0 0 38%;
    height: 164px;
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
    padding: 20px;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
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
    gap: 6px 40px;
    padding: 24px 0;
    border-bottom: 1px solid var(--line);
  }
  h2 {
    font-size: 1.25rem;
    letter-spacing: -0.035em;
  }
  h2 span {
    margin-left: 8px;
    color: var(--ink);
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
    color: var(--canvas);
    background: var(--ink);
  }
  a:focus-visible {
    outline-color: var(--pink);
  }
  a + a {
    color: var(--ink);
    background: var(--canvas);
    border: 1px solid var(--edge-color);
  }
  footer {
    padding-top: 20px;
  }
  @media (max-width: 850px) {
    .options {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    section {
      grid-template-columns: 1fr;
    }
    .links {
      grid-area: auto;
      justify-content: start;
      flex-wrap: wrap;
      margin-top: 8px;
    }
  }
  @media (max-width: 520px) {
    .options {
      grid-template-columns: 1fr;
    }
    .intro {
      display: grid;
    }
    .coastline {
      height: 110px;
    }
    header {
      gap: 8px;
    }
    header span {
      text-align: right;
    }
  }
</style>
