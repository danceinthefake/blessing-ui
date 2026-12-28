<script lang="ts">
  import logo from "../../apps/docs/public/logo.svg";
  import { expressions, type Expression } from "./expression.ts";
  import { provideExpression } from "./context.ts";
  import States from "../../apps/docs/blocks/states/index.svelte";
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import Skyline from "./Skyline.svelte";
  import Records from "./Records.svelte";
  import Handoff from "./Handoff.svelte";
  import Correction from "./Correction.svelte";
  import Scene from "./Scene.svelte";
  let app = $state<Expression>("continuity");
  let section = $state<Expression>();
  let component = $state<Expression>();
  let motion = $state(true);
  let override = $state<boolean>();
  let scenario = $state("review");
  let mood = $state("light");
  let palette = $state("megumi");
  let art = $state(true);
  let calm = $state(false);
  let compact = $state(false);
  let indonesian = $state(false);
  let dialog: HTMLDialogElement;
  let reference: HTMLDialogElement;
  const palettes = ["megumi", "utaha", "izumi", "michiru", "eriri", "tomoya"];
  const icons = [
    "M2 16Q7 16 10 10T22 4M16 16a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    "M2 3H22V21H2ZM10 3L7 21M9 12H22",
    "M3 3H21V16H13L7 21V16H3ZM7 8H17M7 12H14",
    "M3 5H21M3 10H21M3 15H15M3 20H10",
  ];
  provideExpression(() => ({ expression: app, expressionMotion: motion }));
  $effect(() => {
    const root = document.documentElement;
    root.dataset.theme = mood;
    if (palette === "megumi") delete root.dataset.palette;
    else root.dataset.palette = palette;
  });

  function returnToExample(event: SubmitEvent) {
    event.preventDefault();
    reference.close();
    if (scenario === "block") {
      const projects = document.querySelector<HTMLElement>(".block-demo .states__region");
      (projects?.querySelector("button") ?? projects)?.focus();
      return;
    }
    if (scenario === "correction") {
      const form = document.querySelector(".correction");
      const target =
        form?.querySelector<HTMLElement>('[role="region"]') ??
        form?.querySelector<HTMLInputElement>('input[aria-invalid="true"]') ??
        form?.querySelector<HTMLInputElement>('input[name="hours"]');
      target?.focus();
      return;
    }
    if (scenario === "records") {
      const records = document.querySelector(".records");
      const target =
        records?.querySelector<HTMLInputElement>("tr[aria-selected=true] input") ??
        records?.querySelector<HTMLButtonElement>(
          "th:is([aria-sort=ascending], [aria-sort=descending]) button",
        ) ??
        records?.querySelector<HTMLButtonElement>("th[data-key=actual] button");
      target?.focus();
      return;
    }
    document
      .querySelector<HTMLButtonElement>(
        ".stage > :not([hidden]) :is(.reply .primary, .handoff [role=tab][aria-selected=true])",
      )
      ?.focus();
  }
</script>

<header>
  <div class="wrap bar">
    <strong><img src={logo} alt="" width="32" height="32" />Blessing UI</strong>
    <div class="switch" role="group" aria-label="Scenario">
      <button aria-pressed={scenario === "review"} onclick={() => (scenario = "review")}>
        Chapter review
      </button>
      <button aria-pressed={scenario === "payroll"} onclick={() => (scenario = "payroll")}>
        Payroll
      </button>
      <button aria-pressed={scenario === "correction"} onclick={() => (scenario = "correction")}>
        Correction
      </button>
      <button aria-pressed={scenario === "handoff"} onclick={() => (scenario = "handoff")}>
        Handoff
      </button>
      <button aria-pressed={scenario === "records"} onclick={() => (scenario = "records")}>
        Records
      </button>
      <button aria-pressed={scenario === "block"} onclick={() => (scenario = "block")}>
        Block
      </button>
    </div>
    <button class="appearance" onclick={() => dialog.showModal()} aria-haspopup="dialog">
      <i></i>Appearance
    </button>
  </div>
</header>
<main class="wrap" data-motion={calm ? "calm" : undefined} class:compact>
  <div class="intro">
    <h1>Told like a Story<span>.</span></h1>
    <p>For Everyone</p>
  </div>
  <div class="choices" role="group" aria-label="Application Expression">
    {#each expressions as name, i}
      <button data-choice={name} aria-pressed={app === name} onclick={() => (app = name)}>
        <svg viewBox="0 0 24 24" width="23" height="23" aria-hidden="true">
          <path d={icons[i]} />
        </svg>{name}
      </button>
    {/each}
  </div>
  <div class="workspace">
    <div class="stage">
      {#each [false, true] as business}
        <div hidden={scenario !== (business ? "payroll" : "review")}>
          <Scene payroll={business} {section} {component} {override} {art} {indonesian} />
        </div>
      {/each}
      <div hidden={scenario !== "correction"}>
        <Correction {section} {component} {override} {indonesian} {art} />
      </div>
      <div hidden={scenario !== "block"}>
        <BlessCard
          as="article"
          class="block-demo"
          expression={component}
          expressionMotion={override}
        >
          {#snippet media()}
            <div class="cover" lang={indonesian ? "id" : "en"}>
              {#if art}<Skyline payroll={false} />{/if}
              <div>
                <p class="kicker">{indonesian ? "Simulasi" : "Simulation"}</p>
                <h2>{indonesian ? "Proyek tim" : "Team projects"}</h2>
              </div>
            </div>
          {/snippet}
          <States expression={section} locale={indonesian ? "id" : "en"} />
        </BlessCard>
      </div>
      <div hidden={scenario !== "records"}>
        <Records {section} {component} {override} {art} {indonesian} />
      </div>
      <div hidden={scenario !== "handoff"}>
        <Handoff {section} {component} {override} {art} {indonesian} />
      </div>
    </div>
    <aside>
      <h2>Expression</h2>
      <label>
        Section<select id="section" bind:value={section}>
          <option value={undefined}>Inherit</option>
          {#each expressions as name}<option value={name}>{name}</option>{/each}
        </select>
      </label>
      <label>
        {scenario === "block"
          ? "Outer card"
          : scenario === "records"
            ? "Chart"
            : scenario === "handoff"
              ? "Preview dialog"
              : scenario === "correction"
                ? "Hours input"
                : "Reply control"}<select id="component" bind:value={component}>
          <option value={undefined}>Inherit</option>
          {#each expressions as name}<option value={name}>{name}</option>{/each}
        </select>
      </label>
      <hr />
      <h2>Animation</h2>
      <label>Application motion<input type="checkbox" role="switch" bind:checked={motion} /></label>
      <label>
        Motion override<select id="override" bind:value={override}>
          <option value={undefined}>Inherit</option><option value={true}>On</option><option
            value={false}
          >
            Off
          </option>
        </select>
      </label>
      <p class="reduced">System reduced motion is active.</p>
      <p class="tip">
        {#if scenario === "block"}Reload the projects. Then choose Error and reload again. Switch to
          Empty before the list returns. Which preview stays on screen?
        {:else if scenario === "records"}Sort by logged hours. Compare each shift with its plan,
          then select all three dates. Which day still needs a check?
        {:else if scenario === "handoff"}Open the editor menu with the arrow keys. Press Escape to
          return. Try a different Expression for the preview dialog.
        {:else if scenario === "correction"}Try previewing 25 hours. Change the Expression while the
          error is visible. Then enter 9 and review the private preview.
        {:else}Choose Late receipt in Simulation. Check delivery, switch Expressions and check
          again. How many times did you send?{/if}
      </p>
      <button class="reference" aria-haspopup="dialog" onclick={() => reference.showModal()}>
        Pilot API reference
      </button>
    </aside>
  </div>
</main>
<dialog bind:this={dialog} aria-labelledby="appearance">
  <form method="dialog">
    <h2 id="appearance">Appearance</h2>
    <label>
      Palette<select id="palette" bind:value={palette}>
        {#each palettes as name}<option value={name}>{name}</option>{/each}
      </select>
    </label>
    <label>
      Mood<select id="mood" bind:value={mood}>
        <option value="light">Daylight</option><option value="golden">Golden hour</option><option
          value="dark"
        >
          Night
        </option>
      </select>
    </label>
    <label>
      Scene language<select bind:value={indonesian}>
        <option value={false}>English</option><option value={true}>Indonesia</option>
      </select>
    </label>
    <label>Artwork<input type="checkbox" bind:checked={art} /></label>
    <label>Calm motion<input type="checkbox" bind:checked={calm} /></label>
    <label>Flat, square panels<input type="checkbox" bind:checked={compact} /></label>
    <button class="done">Done</button>
  </form>
</dialog>
<dialog bind:this={reference} aria-labelledby="reference">
  <form method="dialog" onsubmit={returnToExample}>
    <h2 id="reference">Pilot API reference</h2>
    <p>
      {#if scenario === "block"}The block owns the loading state. Changing the outer card leaves the
        request alone.
      {:else if scenario === "records"}Which day changed? Sort the table while keeping the chart in
        date order.
      {:else if scenario === "handoff"}
        Where does focus go? Escape returns to the trigger. After delivery, focus moves to the
        receipt.
      {:else if scenario === "correction"}
        What happens to an invalid entry? The field keeps its value and error across Expression
        changes.
      {:else}
        What happens if a receipt is missing? Check delivery reads the original attempt. Only
        confirmed failure unlocks a retry.
      {/if}
    </p>
    <dl>
      <dt>expression</dt>
      <dd>
        Choose Continuity, Composition, Dialogue, or Narration. Omit the value to inherit. The pilot
        starts with Continuity.
      </dd>
      <dt>expressionMotion</dt>
      <dd>Set true or false, or omit to inherit. System reduced motion always wins.</dd>
      {#if scenario === "block"}
        <dt>States</dt>
        <dd>
          The copied block provides its section choice to its descendants. The card override affects
          only its own frame.
        </dd>
      {:else if scenario === "records"}
        <dt>BlessDataTable</dt>
        <dd>
          Use a stable <code>rowKey</code> for selection. The chart reads the original rows and formats
          the same unit for its accessible table.
        </dd>
      {:else if scenario === "handoff"}
        <dt>BlessModal</dt>
        <dd>
          Use <code>bind:open</code> for visibility. A local Expression changes the panel. Its footer
          button still inherits the section choice.
        </dd>
      {:else if scenario === "correction"}
        <dt>BlessField</dt>
        <dd>
          Use <code>label</code> and <code>error</code> to connect the input to its instructions.
        </dd>
      {:else}
        <dt>BlessButton</dt>
        <dd>
          The pilot passes <code>loading</code> while it waits. <code>onclick</code> retries only a failed
          delivery. Use Tab to focus the button and Enter or Space to activate it.
        </dd>
      {/if}
    </dl>
    <p>The studio uses the development build. Version 0.16.0 has no Expression props.</p>
    <button class="done">Back to example</button>
  </form>
</dialog>
