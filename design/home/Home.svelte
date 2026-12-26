<script lang="ts">
  import { moods, type Mood } from "./moods";
  import { palettes, readExample, writeExample } from "./settings";
  import { leaveView } from "./view";
  import ButtonReference from "./ButtonReference.svelte";
  import Chapter from "./Chapter.svelte";
  import Reconcile from "./Reconcile.svelte";
  import Surfaces from "./Surfaces.svelte";
  import Timesheet from "./Timesheet.svelte";
  import MotionStudy from "./MotionStudy.svelte";
  import Project from "./Project.svelte";
  import Playground from "./Playground.svelte";
  import ExcerptGuide from "./ExcerptGuide.svelte";
  import Catalog from "./Catalog.svelte";
  import type { Section } from "./catalog";
  import Coast from "./Coast.svelte";
  import logo from "../../apps/docs/public/logo.svg";
  import BlessButton from "../../packages/svelte/src/components/BlessButton.svelte";
  import BlessCard from "../../packages/svelte/src/components/BlessCard.svelte";
  import {
    provideExpression,
    blessExpressions,
    type BlessExpression,
  } from "../../packages/svelte/src/runes/useExpression.svelte";
  const studies = ["Opening credits", "Story panels", "Live studio"];

  const docs = "https://danceinthefake.github.io/blessing-ui/";
  const choices = ["Chapter", "Timesheet"];
  function currentDirection() {
    const index = ["#a", "#b", "#c"].indexOf(location.hash);
    return index < 0 ? 1 : index;
  }
  function currentSection():
    | Section
    | "motion"
    | "surfaces"
    | "reconcile"
    | "chapter"
    | "correction"
    | "timesheet"
    | "excerpt"
    | "playground"
    | "project"
    | undefined {
    const hash = location.hash.slice(1);
    if (
      hash === "motion" ||
      hash === "surfaces" ||
      hash === "reconcile" ||
      hash === "chapter" ||
      hash === "correction" ||
      hash === "timesheet" ||
      hash === "project" ||
      hash === "playground" ||
      hash === "excerpt" ||
      hash === "explore" ||
      hash === "components" ||
      hash === "blocks"
    )
      return hash;
  }
  let section = $state(currentSection());
  // History traversal can fire only popstate when the query and hash both change.
  let renderedHash = location.hash;
  function navigate() {
    if (location.hash === renderedHash) return;
    renderedHash = location.hash;
    leaveView();
    referenceOpen = false;
    section = currentSection();
    if (!section) direction = currentDirection();
    window.scrollTo(0, 0);
  }
  let direction = $state(currentDirection());
  const defaults = readExample(new URLSearchParams());
  const appearance = readExample(new URL(location.href).searchParams);
  const inExample = (route: typeof section) =>
    route === "motion" || route === "excerpt" || route === "playground" || route === "project";
  const initial = inExample(currentSection()) ? appearance : defaults;
  let motion = $state(initial.motion);
  let height = $state(initial.height);
  let reader = $state(initial.reader);
  let passage = $state(initial.topic);
  let expanded = $state([initial.topic === 0 && initial.open, initial.topic === 1 && initial.open]);
  let reading = $state<BlessExpression>(initial.expression);
  let mood = $state<Mood>(appearance.mood);
  let palette = $state(appearance.palette);
  const settings = $derived({
    topic: passage,
    open: expanded[passage],
    expression: reading,
    mood,
    palette,
    reader,
    motion,
    height,
  });
  const initialExpression = new URL(location.href).searchParams.get("expression");
  let expression = $state<BlessExpression>(
    blessExpressions.find((mode) => mode === initialExpression) ?? "continuity",
  );
  $effect(() => {
    const url = new URL(location.href);
    writeExample(url.searchParams, inExample(section) ? settings : { ...defaults, mood, palette });
    if (!section && topic) url.searchParams.set("demo", "timesheet");
    else url.searchParams.delete("demo");
    if (expression === "continuity") url.searchParams.delete("expression");
    else url.searchParams.set("expression", expression);
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  });
  let topic = $state(new URLSearchParams(location.search).get("demo") === "timesheet" ? 1 : 0);
  let steps = $state([0, 0]);
  let step = $derived(steps[topic]);
  let status = $derived(
    step === 0
      ? topic
        ? "Send your hours to Bayu for approval."
        : "Send revision 4 to Maya for review. Your notes stay private."
      : step === 1
        ? topic
          ? "Hours saved. Bayu didn’t receive the request."
          : "Revision 4 saved. Maya didn’t receive the request."
        : topic
          ? "Bayu received the request. Approval is pending."
          : "Maya received revision 4. Your notes are still private.",
  );
  let action = $derived(
    step === 0
      ? topic
        ? "Send for approval"
        : "Send for review"
      : step === 1
        ? "Retry delivery"
        : "Start again",
  );
  let referenceOpen = $state(false);
  let actions: HTMLDivElement;
  function advance() {
    steps[topic] = (step + 1) % 3;
  }
  let copied = $state("");
  let focusDemo: HTMLElement;
  provideExpression(() => ({ expression }));
  $effect(() => {
    document.documentElement.dataset.theme = mood;
    document.documentElement.dataset.palette = palette.toLowerCase();
  });
  function choose(i: number) {
    section = undefined;
    direction = i;
    renderedHash = "#" + "abc"[i];
    history.replaceState(null, "", renderedHash);
    window.scrollTo(0, 0);
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText("pnpm add blessing-ui");
      copied = "Copied";
    } catch {
      copied = "Select command to copy";
    }
  }
</script>

<svelte:window onpopstate={navigate} onhashchange={navigate} />
<div class="page" data-study={section ? undefined : direction}>
  {#if !section}
    <div class="compare" role="region" aria-label="Homepage direction">
      {#each studies as name, i}
        <button aria-pressed={direction === i} onclick={() => choose(i)}>
          {"ABC"[i]} · {name}
        </button>
      {/each}
    </div>
  {/if}
  <header>
    <a href="#b" class="brand"><img src={logo} width="36" height="36" alt="" />Blessing UI</a>
    <nav aria-label="Documentation">
      <a href={docs + "guide/"}>Guide</a>
      {#each ["explore", "components", "blocks", "playground"] as route}
        <a
          href={"#" + route}
          aria-current={section === route ||
          ((section === "motion" || section === "surfaces" || section === "reconcile") &&
            route === "playground") ||
          ((section === "correction" || section === "timesheet" || section === "chapter") &&
            route === "blocks") ||
          (section === "excerpt" && route === "components")
            ? "page"
            : undefined}
        >
          {route[0].toUpperCase() + route.slice(1)}
        </a>
      {/each}
    </nav>
    <div class="appearance">
      <label class="mood" title={moods[mood]}>
        <span aria-hidden="true">{mood === "dark" ? "☾" : mood === "golden" ? "◒" : "☀"}</span>
        <select aria-label="Mood" bind:value={mood}>
          {#each Object.entries(moods) as [value, name]}<option {value}>{name}</option>{/each}
        </select>
      </label>
      <label>
        <span class="dot"></span><select aria-label="Palette" bind:value={palette}>
          {#each palettes as p}<option>{p}</option>{/each}
        </select>
      </label>
    </div>
  </header>
  {#if section === "reconcile"}<Reconcile />{:else if section === "surfaces"}<Surfaces
    />{:else if section === "motion"}<MotionStudy
      topic={passage}
      bind:motion
    />{:else if section === "chapter"}<Chapter
      bind:application={expression}
    />{:else if section === "correction"}<Timesheet
      startWithRina
      bind:application={expression}
    />{:else if section === "timesheet"}<Timesheet
      bind:application={expression}
    />{:else if section === "excerpt"}<ExcerptGuide
      {motion}
      {height}
      {reader}
      bind:topic={passage}
      bind:expanded
      bind:expression={reading}
    />{:else if section === "playground"}<Playground
      bind:motion
      bind:height
      bind:reader
      bind:topic={passage}
      bind:expanded
      bind:expression={reading}
      bind:mood
      bind:palette
    />{:else if section === "project"}<Project {settings} />{:else if section}{#key section}<Catalog
        {mood}
        {section}
        {docs}
      />{/key}{/if}
  <main hidden={!!section}>
    <div class="opening">
      <div class="art"><Coast /></div>
      <section class="intro" aria-label="Introduction">
        <div class="eyebrow"><i></i>Svelte 5 component library</div>
        <h1>Told like<br />a <em>Story<span>.</span></em></h1>
        <h2>For Everyone</h2>
        <p>Build interfaces that show people what changed and what they can do next.</p>
        <div class="actions">
          <a class="primary" href="#components">
            Get started <span aria-hidden="true">→</span>
          </a>
          <button onclick={() => focusDemo.focus()}>
            Try a component <span aria-hidden="true">↓</span>
          </button>
        </div>
      </section>
      <section class="demo" tabindex="-1" bind:this={focusDemo} aria-label="Try a component">
        <div class="settings">
          <div class="eyebrow"><i></i>Live example</div>
          <h2>What happens <br />after Send?</h2>
          <label>
            Expression<select bind:value={expression}>
              {#each blessExpressions as option}<option value={option}>{option}</option>{/each}
            </select>
          </label>
          <small>Nothing leaves this preview.</small>
        </div>
        <BlessCard class="example">
          <div class="inside">
            <div class="tabs">
              {#each choices as choice, i}<button
                  aria-pressed={topic === i}
                  onclick={() => (topic = i)}
                >
                  {choice}
                </button>{/each}
            </div>
            <h3>{topic ? "23 hours for the week of 16 May" : "Chapter 4, The last train"}</h3>
            <p aria-live="polite">
              {status}
            </p>
            <div class="demo-actions" bind:this={actions}>
              <BlessButton variant="outline" color="accent" onclick={advance}>{action}</BlessButton>
              <button class="inspect" aria-haspopup="dialog" onclick={() => (referenceOpen = true)}>
                <span aria-hidden="true">&lt;/&gt;</span> Inspect Button
              </button>
            </div>
          </div>
        </BlessCard>
      </section>
    </div>
    <section class="install">
      <div>
        <h2>Start with one button.</h2>
        <a href={docs + "components/button"}>Read the Button guide ↗</a>
      </div>
      <div class="command">
        <code>pnpm add blessing-ui</code><button onclick={copy}>{copied || "Copy"}</button>
      </div>
    </section>
  </main>
  <ButtonReference
    bind:open={referenceOpen}
    {step}
    {action}
    {status}
    {expression}
    resume={() => actions.querySelector<HTMLButtonElement>(".bless-button")?.focus()}
  />
</div>
